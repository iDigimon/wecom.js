import { createHash, createHmac, randomBytes } from 'node:crypto'
import { ConfigurationError, PermissionError } from '../core/errors.js'
import type { Operation, Role, TokenKind } from '../core/operation.js'
import { digest, validTicket, type Awaitable, type TicketStore } from './store.js'

/** 当前票据，或在取令牌时读取最新票据的同步或异步函数。 */
export type TicketSource = string | (() => Awaitable<string>)
export type WithTicket<K extends string> =
  | ({ [P in K]: TicketSource } & { ticketStore?: never })
  | ({ [P in K]?: never } & { ticketStore: TicketStore })
export interface Identity {
  role: Role
  corpId?: string
  corpSecret?: string
  authCorpId?: string
  permanentCode?: string
  suiteId?: string
  suiteSecret?: string
  suiteTicket?: TicketSource
  providerSecret?: string
  payKey?: string
  botId?: string
  botSecret?: string
  modelId?: string
  modelSecret?: string
  modelTicket?: TicketSource
  deviceSn?: string
  deviceSecret?: string
  ticketStore?: TicketStore
  key?: string
  target?: { corpid: string; agentid: number; business_type: 0 | 1 }
  upstream?: Identity
}
export function required(v: unknown, key: string): string {
  if (typeof v !== 'string' || !v.trim())
    throw new ConfigurationError('client', 'Missing or invalid ' + key)
  return v
}
export function validateIdentity(i: Identity) {
  const names: Record<Role, (keyof Identity)[]> = {
    'self-built': ['corpId', 'corpSecret'],
    contacts: ['corpId', 'corpSecret'],
    customized: ['corpId', 'permanentCode'],
    'third-party': ['suiteId', 'suiteSecret', 'authCorpId', 'permanentCode'],
    suite: ['suiteId', 'suiteSecret'],
    bot: ['botId', 'botSecret'],
    provider: ['corpId', 'providerSecret'],
    hardware: ['modelId', 'modelSecret'],
    device: ['modelId', 'modelSecret', 'deviceSn', 'deviceSecret'],
    webhook: ['key'],
    sheet: ['key'],
    downstream: [],
  }
  for (const k of names[i.role]) required(i[k], k)
  if (i.suiteId || i.modelId) {
    const value = i.suiteId ? i.suiteTicket : i.modelTicket
    if (!i.ticketStore && typeof value !== 'function') required(value, 'ticket')
    if (i.ticketStore && value !== undefined)
      throw new ConfigurationError('ticket', 'Specify one ticket source')
  }
  return Object.freeze(i)
}
async function ticket(i: Identity, kind: 'suite' | 'model') {
  const src = kind === 'suite' ? i.suiteTicket : i.modelTicket
  try {
    if (i.ticketStore) {
      const v = await i.ticketStore.get(
        kind,
        required(kind === 'suite' ? i.suiteId : i.modelId, 'receiver'),
      )
      if (validTicket(v)) return v.ticket
    } else return required(typeof src === 'function' ? await src() : src, 'ticket')
  } catch {
    /* Store errors can contain secrets. */
  }
  throw new ConfigurationError('ticket', 'Missing or expired ticket')
}

export const tokenRoutes = {
  'cgi_bin.get_token': 'corp',
  'service.get_corp_token': 'corp',
  'service.get_suite_token': 'suite',
  'service.get_provider_token': 'provider',
  'ai_bot.get_token': 'bot',
  'corp_group.corp.get_token': 'downstream',
  'open_hw.get_model_token': 'model',
  'open_hw.get_device_token': 'device',
} as const
export function tokenScope(i: Identity, kind: TokenKind): { id: string; op: string; key: string } {
  const route = (op: string, key: string, ...scope: unknown[]) => ({ id: digest(scope), op, key })
  switch (kind) {
    case 'corp':
      if (i.role === 'third-party')
        return route(
          'service.get_corp_token',
          'access_token',
          i.role,
          i.suiteId,
          i.suiteSecret,
          i.authCorpId,
          i.permanentCode,
        )
      if (i.role === 'self-built' || i.role === 'customized' || i.role === 'contacts')
        return route(
          'cgi_bin.get_token',
          'access_token',
          i.role,
          i.corpId,
          i.corpSecret ?? i.permanentCode,
        )
      break
    case 'suite':
      if (i.suiteId)
        return route('service.get_suite_token', 'suite_access_token', i.suiteId, i.suiteSecret)
      break
    case 'model':
      if (i.modelId)
        return route('open_hw.get_model_token', 'model_access_token', i.modelId, i.modelSecret)
      break
    case 'device':
      if (i.deviceSn)
        return route(
          'open_hw.get_device_token',
          'device_access_token',
          i.modelId,
          i.modelSecret,
          i.deviceSn,
          i.deviceSecret,
        )
      break
    case 'bot':
      if (i.botId) return route('ai_bot.get_token', 'access_token', i.botId, i.botSecret)
      break
    case 'provider':
      if (i.providerSecret)
        return route(
          'service.get_provider_token',
          'provider_access_token',
          i.corpId,
          i.providerSecret,
        )
      break
    case 'downstream':
      if (i.target && i.upstream)
        return route(
          'corp_group.corp.get_token',
          'access_token',
          tokenScope(i.upstream, 'corp').id,
          i.target.corpid,
          i.target.agentid,
          i.target.business_type,
        )
  }
  throw new PermissionError('auth', 'Missing identity for ' + kind)
}

const nonce = () => randomBytes(16).toString('hex')
const seconds = () => Math.floor(Date.now() / 1000)
function signOrder(data: Record<string, unknown>, key: string) {
  const pairs: string[] = []
  function add(k: string, v: unknown) {
    if (v === null || v === undefined || v === '') return
    if (Array.isArray(v)) for (const item of v) add(k, item)
    else if (typeof v === 'object') for (const [sub, item] of Object.entries(v)) add(sub, item)
    else pairs.push(k + '=' + String(v))
  }
  data.ts ??= seconds()
  data.nonce_str ??= nonce()
  add('', data)
  data.sig = createHmac('sha256', key).update(pairs.sort().join('&')).digest('base64')
}

export async function credentials(op: Operation, i: Identity, params: Record<string, unknown>) {
  const body = { ...params }
  if (op.signed) signOrder(body, required(i.payKey, 'payKey'))
  switch (op.id) {
    case 'cgi_bin.get_token':
      return { corpid: i.corpId, corpsecret: i.corpSecret ?? i.permanentCode }
    case 'service.get_suite_token':
      return {
        suite_id: i.suiteId,
        suite_secret: i.suiteSecret,
        suite_ticket: await ticket(i, 'suite'),
      }
    case 'service.get_provider_token':
      return { corpid: i.corpId, provider_secret: i.providerSecret }
    case 'service.get_corp_token':
    case 'service.get_auth_info':
    case 'service.v2.get_auth_info':
      return { auth_corpid: i.authCorpId, permanent_code: i.permanentCode }
    case 'service.get_app_qr_code':
      return { ...body, suite_id: i.suiteId }
    case 'open_hw.get_model_token':
      return {
        model_id: i.modelId,
        model_secret: i.modelSecret,
        model_ticket: await ticket(i, 'model'),
      }
    case 'open_hw.get_device_token':
      return { device_sn: i.deviceSn, device_secret: i.deviceSecret }
    case 'ai_bot.get_token': {
      const time = seconds(),
        salt = nonce()
      const signature = createHash('sha256')
        .update(`${i.botSecret}${i.botId}${time}${salt}`)
        .digest('hex')
      return { bot_id: i.botId, time, nonce: salt, signature }
    }
  }
  return body
}
