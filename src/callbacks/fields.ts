import * as v from '../core/validation.js'

const text = v.refine(v.string, (s) => s.length > 0)
const ticket = v.refine(text, (s) => Buffer.byteLength(s) <= 512)
const node = (value: unknown) => v.record(value, v.passthrough)
const numeric = (pattern: RegExp, read: v.Reader<number>) => (value: unknown) =>
  typeof value === 'string' && pattern.test(value) ? read(Number(value)) : v.fail()
const int = numeric(/^-?\d+$/, v.integer)
export const stamp = numeric(/^\d+$/, v.integer)
const school = v.struct({ TimeStamp: stamp, ChangeType: text, Id: text }, true)
const multiple =
  <T>(read: v.Reader<T>) =>
  (value: unknown) =>
    Array.isArray(value) ? v.list(value, read) : read(value)

export const fields = {
  Nonempty: text,
  str: v.string,
  TicketValue: ticket,
  Node: node,
  int,
  float: numeric(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i, v.number),
  'Union[Nonempty, list[Nonempty]]': multiple(text),
  'Union[str, list[str]]': multiple(v.string),
  'Union[str, Node]': (x: unknown) => (typeof x === 'string' ? x : node(x)),
  'Union[Node, list[Node]]': multiple(node),
  'Union[SchoolChange, list[SchoolChange]]': multiple(school),
  BatchJob: v.struct(
    {
      JobId: text,
      JobType: v.string,
      'ErrCode?': int,
      'ErrMsg?': v.string,
    },
    true,
  ),
  OpenApproval: v.struct({ ThirdNo: text, OpenSpStatus: int }, true),
  Approval: v.struct({ SpStatus: int, 'ApplyTime?': int }, true),
}

export type CallbackValues = { [K in keyof typeof fields]: ReturnType<(typeof fields)[K]> }

export const modelTicket = v.struct(
  {
    msg_type: v.literal('event'),
    base_info: v.struct(
      {
        model_id: text,
        createtime: v.refine(v.integer, (x) => x >= 0),
        service_corpid: text,
        req_id: text,
      },
      true,
    ),
    event: v.struct({ event_type: v.literal('model_ticket'), model_ticket: ticket }, true),
  },
  true,
)
