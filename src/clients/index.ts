import { type Identity, type WithTicket, validateIdentity } from '../auth/identity.js'
import { Executor, operations, type ClientOptions } from '../core/execute.js'
import { ConfigurationError } from '../core/errors.js'
import type { Operation, RequestOptions, Role } from '../core/operation.js'
import { chunks, type DownloadOptions } from '../files/media.js'
import type { APIPromise } from '../core/api-promise.js'
import type * as API from '../generated/api.js'

type Node = { children: Map<string, Node>; methods: Map<string, Operation> }
const node = (): Node => ({ children: new Map(), methods: new Map() })
const trees = new Map<Role, Node>()
function resources(role: Role) {
  const existing = trees.get(role)
  if (existing) return existing
  const root = node()
  for (const op of operations) {
    if (!op.roles.includes(role)) continue
    let at = root
    const path = op.name.split('.')
    for (const part of path.slice(0, -1)) {
      let next = at.children.get(part)
      if (!next) {
        next = node()
        at.children.set(part, next)
      }
      at = next
    }
    at.methods.set(path.at(-1)!, op)
  }
  trees.set(role, root)
  return root
}
function bind(target: object, tree: Node, i: Identity, exec: Executor) {
  for (const [name, child] of tree.children) {
    let instance: object | undefined
    Object.defineProperty(target, name, {
      enumerable: true,
      get() {
        return (instance ??= bind({}, child, i, exec))
      },
    })
  }
  for (const [method, op] of tree.methods) {
    const noArgs = !op.upload && !Object.keys(op.body).length && !Object.keys(op.query).length
    const call = noArgs
      ? (options?: RequestOptions) => exec.call(i, op, {}, options)
      : (params: unknown, options?: RequestOptions) => exec.call(i, op, params, options)
    Object.defineProperty(target, method, { enumerable: true, value: call })
    if (op.id === 'media.get')
      Object.defineProperty(target, 'downloadChunks', {
        value: (p: DownloadOptions, opts?: RequestOptions) =>
          chunks((data, options) => exec.call(i, op, data, options) as APIPromise<Buffer>, p, opts),
      })
  }
  return target
}

const state = new WeakMap<object, { i: Identity; exec: Executor }>()
function attach<T extends object>(
  target: T,
  identity: Identity,
  options: ClientOptions | Executor,
) {
  const i = validateIdentity(identity)
  const exec = options instanceof Executor ? options : new Executor(options)
  state.set(target, { i, exec })
  bind(target, resources(i.role), i, exec)
  return target
}
export interface DownstreamOptions {
  corpId: string
  agentId: number
  businessType?: 0 | 1
}
export interface DownstreamClient extends API.DownstreamClientResources {}
class Upstream {
  /** Bind a downstream enterprise and application without changing the original client. */
  forDownstream({ corpId, agentId, businessType = 0 }: DownstreamOptions): DownstreamClient {
    if (
      typeof corpId !== 'string' ||
      !corpId.trim() ||
      !Number.isSafeInteger(agentId) ||
      agentId <= 0 ||
      ![0, 1].includes(businessType)
    )
      throw new ConfigurationError('downstream', 'Invalid binding')
    const { i, exec } = state.get(this)!
    return attach(
      {} as DownstreamClient,
      {
        role: 'downstream',
        upstream: i,
        target: { corpid: corpId, agentid: agentId, business_type: businessType },
      },
      exec,
    )
  }
}
type AppCredentials = { corpId: string; corpSecret: string }
export type WeComOptions = ClientOptions & (AppCredentials | { corpId?: never; corpSecret?: never })
export interface ContactSyncClient extends API.ContactSyncClientResources {}
export interface WeCom extends API.WeComResources {}
/** 企业自建应用。未显式配置时，构造器读取 WECOM_CORP_ID 和 WECOM_CORP_SECRET。 */
export class WeCom extends Upstream {
  constructor(options: WeComOptions = {}) {
    super()
    const explicit = 'corpId' in options || 'corpSecret' in options
    attach(
      this,
      {
        role: 'self-built',
        corpId: (explicit ? options.corpId : process.env.WECOM_CORP_ID) ?? '',
        corpSecret: (explicit ? options.corpSecret : process.env.WECOM_CORP_SECRET) ?? '',
      },
      options,
    )
  }
  /** 使用独立的通讯录同步密钥查询企业成员 ID。 */
  static forContactSync(options: ClientOptions & AppCredentials): ContactSyncClient {
    return attach(
      {} as ContactSyncClient,
      { role: 'contacts', corpId: options.corpId, corpSecret: options.corpSecret },
      options,
    )
  }
}
export interface CustomizedClient extends API.CustomizedClientResources {}
export class CustomizedClient extends Upstream {
  constructor(options: ClientOptions & { corpId: string; permanentCode: string }) {
    super()
    attach(
      this,
      { role: 'customized', corpId: options.corpId, permanentCode: options.permanentCode },
      options,
    )
  }
}
export interface AuthorizedClient extends API.AuthorizedClientResources {}
export interface ThirdPartyClient extends API.ThirdPartyClientResources {}
export type ThirdPartyOptions = ClientOptions & {
  suiteId: string
  suiteSecret: string
} & WithTicket<'suiteTicket'>
export class ThirdPartyClient {
  constructor(options: ThirdPartyOptions) {
    const { suiteId, suiteSecret } = options
    attach(
      this,
      {
        role: 'suite',
        suiteId,
        suiteSecret,
        ...('ticketStore' in options
          ? { ticketStore: options.ticketStore }
          : { suiteTicket: options.suiteTicket }),
      },
      options,
    )
  }
  /** 使用当前套件绑定一个授权企业，复用套件令牌。 */
  forCorp({
    authCorpId,
    permanentCode,
  }: {
    authCorpId: string
    permanentCode: string
  }): AuthorizedClient {
    const { i, exec } = state.get(this)!
    return attach(
      {} as AuthorizedClient,
      { ...i, role: 'third-party', authCorpId, permanentCode },
      exec,
    )
  }
}
export interface ProviderClient extends API.ProviderClientResources {}
export class ProviderClient {
  constructor(
    options: ClientOptions & { corpId: string; providerSecret: string; payKey?: string },
  ) {
    const { corpId, providerSecret, payKey } = options
    attach(
      this,
      { role: 'provider', corpId, providerSecret, ...(payKey ? { payKey } : {}) },
      options,
    )
  }
}
export interface BotClient extends API.BotClientResources {}
export class BotClient {
  constructor(options: ClientOptions & { botId: string; botSecret: string }) {
    const { botId, botSecret } = options
    attach(this, { role: 'bot', botId, botSecret }, options)
  }
}
export interface DeviceClient extends API.DeviceClientResources {}
export interface HardwareClient extends API.HardwareClientResources {}
export type HardwareOptions = ClientOptions & {
  modelId: string
  modelSecret: string
} & WithTicket<'modelTicket'>
export class HardwareClient {
  constructor(options: HardwareOptions) {
    const { modelId, modelSecret } = options
    attach(
      this,
      {
        role: 'hardware',
        modelId,
        modelSecret,
        ...('ticketStore' in options
          ? { ticketStore: options.ticketStore }
          : { modelTicket: options.modelTicket }),
      },
      options,
    )
  }
  forDevice({ deviceSn, deviceSecret }: { deviceSn: string; deviceSecret: string }): DeviceClient {
    const { i, exec } = state.get(this)!
    return attach({} as DeviceClient, { ...i, role: 'device', deviceSn, deviceSecret }, exec)
  }
}
export interface WebhookClient extends API.WebhookClientResources {}
/** 只需群机器人的 key。 */
export class WebhookClient {
  constructor(options: ClientOptions & { key: string }) {
    attach(this, { role: 'webhook', key: options.key }, options)
  }
}
export interface SheetWebhookClient extends API.SheetWebhookClientResources {}
export class SheetWebhookClient {
  constructor(options: ClientOptions & { key: string }) {
    attach(this, { role: 'sheet', key: options.key }, options)
  }
}
