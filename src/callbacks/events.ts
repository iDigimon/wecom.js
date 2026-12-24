import * as v from '../core/validation.js'
import { fields, modelTicket, stamp } from './fields.js'
import table from '../generated/events.js'
import type { CallbackFields } from '../generated/callback-fields.js'
import { CallbackError } from '../core/errors.js'
import type { Fields } from './codec.js'

/** SDK 已识别的回调标识，如 `message.text`。 */
export type CallbackId = keyof CallbackFields
type KnownEvents = { [K in CallbackId]: { type: K; data: CallbackFields[K] } }
/** 按标识取得事件。传入多个标识时，可用 `event.type` 缩小 `event.data` 的类型。 */
export type EventFor<T extends CallbackId> = KnownEvents[T]
/** 已通过接收方校验、但尚未收录的事件。请自行检查业务字段的类型。 */
export type UnknownEvent = { type: 'unknown'; originalType: string; data: Fields }
/** 解包后的事件，包含未知事件分支。 */
export type CallbackEvent<K extends CallbackId = CallbackId> = EventFor<K> | UnknownEvent
export type CallbackRole = 'self-built' | 'customized' | 'third-party' | 'hardware'
export type Endpoint = 'corp' | 'suite' | 'model'
export interface Contract {
  id: CallbackId
  roles: CallbackRole[]
  reply: 'none' | 'message' | 'card'
  auth_corp?: boolean
  fields?: v.Shape
}
const contracts = new Map<string, Contract>(table.map((row) => [row.id, row]))
const groups = new Set(
  [...contracts.keys()]
    .filter((id) => id.split('.').length === 3)
    .map((id) => id.slice(0, id.lastIndexOf('.'))),
)
function parseEvent(row: Contract, input: Fields) {
  if (row.id === 'model.model_ticket') return modelTicket(input)
  const text = fields.Nonempty
  return v.object(
    input,
    (req, opt) => {
      if (row.id.startsWith('suite.')) {
        req('SuiteId', text)
        req('TimeStamp', stamp)
        req('InfoType', text)
        if (row.auth_corp) req('AuthCorpId', text)
        else opt('AuthCorpId', text)
      } else {
        req('ToUserName', text)
        req('CreateTime', stamp)
        req('MsgType', text)
        if (row.id.startsWith('message.')) {
          req('AgentID', fields.int)
          req('FromUserName', text)
          req('MsgId', text)
        } else {
          opt('AgentID', fields.int)
          opt('FromUserName', v.string)
          req('Event', text)
        }
      }
      if (row.id.split('.').length === 3) req('ChangeType', text)
      row.fields?.(req, opt)
    },
    v.passthrough,
  )
}
function tag(v: unknown) {
  if (typeof v !== 'string' || !v || v.includes('.')) throw new CallbackError('format')
  return v
}
export function decodeEvent(
  endpoint: Endpoint,
  receiver: string,
  role: CallbackRole,
  p: Fields,
): CallbackEvent {
  const invalid = (): never => {
    throw new CallbackError('format')
  }
  let id: string
  if (endpoint === 'model') {
    if ((p.base_info as Fields | undefined)?.model_id !== receiver)
      throw new CallbackError('identity')
    id = 'model.model_ticket'
  } else if (endpoint === 'suite') {
    if (p.SuiteId !== receiver) throw new CallbackError('identity')
    id = 'suite.' + tag(p.InfoType)
    if ('MsgType' in p || 'Event' in p || ('SuiteTicket' in p && id !== 'suite.suite_ticket'))
      invalid()
  } else {
    if (p.ToUserName !== receiver) throw new CallbackError('identity')
    if ('InfoType' in p || 'SuiteTicket' in p || 'SuiteId' in p) invalid()
    id = p.MsgType === 'event' ? 'event.' + tag(p.Event) : 'message.' + tag(p.MsgType)
    if (p.MsgType !== 'event' && ('Event' in p || !p.FromUserName)) invalid()
  }
  if (groups.has(id)) id += '.' + tag(p.ChangeType)
  const row = contracts.get(id)
  if (!row) {
    try {
      stamp(endpoint === 'suite' ? p.TimeStamp : p.CreateTime)
    } catch {
      invalid()
    }
    return { type: 'unknown', originalType: id, data: p }
  }
  if (!row.roles.includes(role)) throw new CallbackError('identity')
  if (id === 'event.meeting_change.meeting_room_response' && !p.MeetingRoomId && !p.MraAddress)
    invalid()
  if (
    id === 'suite.change_external_contact.add_external_contact' &&
    !p.LinkId &&
    (!p.UserID || !p.ExternalUserID)
  )
    invalid()
  if (id.startsWith('suite.change_contact.') && id.endsWith('_user') && !p.UserID && !p.OpenUserID)
    invalid()
  try {
    return { type: id, data: parseEvent(row, p) } as CallbackEvent
  } catch {
    return invalid()
  }
}

export function replyPermission(id: string) {
  return contracts.get(id)?.reply ?? 'none'
}
