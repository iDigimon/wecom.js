import { z } from 'zod'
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
  fields?: Record<string, string>
}
const contracts = new Map<string, Contract>(table.map((row) => [row.id, row]))
const groups = new Set(
  [...contracts.keys()]
    .filter((id) => id.split('.').length === 3)
    .map((id) => id.slice(0, id.lastIndexOf('.'))),
)
const text = z.string().min(1)
const ticket = text.refine((v) => Buffer.byteLength(v) <= 512)
const int = z
  .string()
  .regex(/^-?\d+$/)
  .transform(Number)
  .pipe(z.int())
const stamp = z.string().regex(/^\d+$/).transform(Number).pipe(z.int().nonnegative())
const node = z.record(z.string(), z.unknown())
const school = z.looseObject({ TimeStamp: stamp, ChangeType: text, Id: text })
const types = {
  Nonempty: text,
  str: z.string(),
  TicketValue: ticket,
  Node: node,
  int,
  float: z
    .string()
    .regex(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i)
    .transform(Number)
    .pipe(z.number()),
  'Union[Nonempty, list[Nonempty]]': z.union([text, z.array(text)]),
  'Union[str, list[str]]': z.union([z.string(), z.array(z.string())]),
  'Union[str, Node]': z.union([z.string(), node]),
  'Union[Node, list[Node]]': z.union([node, z.array(node)]),
  'Union[SchoolChange, list[SchoolChange]]': z.union([school, z.array(school)]),
  BatchJob: z.looseObject({
    JobId: text,
    JobType: z.string(),
    ErrCode: int.optional(),
    ErrMsg: z.string().optional(),
  }),
  OpenApproval: z.looseObject({ ThirdNo: text, OpenSpStatus: int }),
  Approval: z.looseObject({ SpStatus: int, ApplyTime: int.optional() }),
}
// Derive the public types from the parsed values, including nested numeric conversions.
export type CallbackValues = { [K in keyof typeof types]: z.output<(typeof types)[K]> }
const fieldSchemas: Record<string, z.ZodType> = types
const modelSchema = z.looseObject({
  msg_type: z.literal('event'),
  base_info: z.looseObject({
    model_id: text,
    createtime: z.int().nonnegative(),
    service_corpid: text,
    req_id: text,
  }),
  event: z.looseObject({ event_type: z.literal('model_ticket'), model_ticket: ticket }),
})
const schemas = new Map<string, z.ZodType<Fields>>()
function schema(row: Contract) {
  if (row.id === 'model.model_ticket') return modelSchema
  let schema = schemas.get(row.id)
  if (!schema) {
    const message = row.id.startsWith('message.')
    const shape: Record<string, z.ZodType> = row.id.startsWith('suite.')
      ? {
          SuiteId: text,
          TimeStamp: stamp,
          InfoType: text,
          AuthCorpId: row.auth_corp ? text : text.optional(),
        }
      : {
          ToUserName: text,
          CreateTime: stamp,
          MsgType: text,
          AgentID: message ? int : int.optional(),
          FromUserName: message ? text : z.string().optional(),
          ...(message ? { MsgId: text } : { Event: text }),
        }
    if (row.id.split('.').length === 3) shape.ChangeType = text
    for (const [key, v] of Object.entries(row.fields ?? {})) {
      const kind = fieldSchemas[v.replace(/\?$/, '')]
      if (!kind) throw new CallbackError('config')
      shape[key] = v.endsWith('?') ? kind.optional() : kind
    }
    schema = z.looseObject(shape)
    schemas.set(row.id, schema)
  }
  return schema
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
    if (!stamp.safeParse(endpoint === 'suite' ? p.TimeStamp : p.CreateTime).success) invalid()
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
  const result = schema(row).safeParse(p)
  if (!result.success) return invalid()
  return { type: id, data: result.data } as CallbackEvent
}

export function replyPermission(id: string) {
  return contracts.get(id)?.reply ?? 'none'
}
