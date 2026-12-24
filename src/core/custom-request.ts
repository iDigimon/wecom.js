import { z } from 'zod'
import { finiteNumber, json, plainRecord } from './zod.js'
import operations from '../generated/routes.js'
import { validPath } from '../transport/requests.js'
import { RequestValidationError } from './errors.js'
import type { JSONValue, Operation, Role } from './operation.js'

const reserved = [
  'access_token',
  'suite_access_token',
  'provider_access_token',
  'model_access_token',
  'device_access_token',
  'key',
] as const

type Params<T> = Record<string, T> & { [K in (typeof reserved)[number]]?: never }

/** 自定义企业微信 JSON 请求。凭据由当前客户端注入。 */
export type CustomRequest = {
  /** 以 /cgi-bin/ 开头的相对路径，不含查询串或片段。 */
  path: `/cgi-bin/${string}`
  /** 未编码的查询参数。GET 和 POST 均可使用。 */
  query?: Params<string | number | boolean>
} & (
  | { method: 'GET'; body?: never }
  | {
      method: 'POST'
      /** JSON 对象，省略时发送空对象。 */
      body?: Params<JSONValue>
    }
)

const corp = { credential: 'corp', tokenKey: 'access_token' } as const
const defaults: Record<Role, Pick<Operation, 'credential' | 'tokenKey'>> = {
  'self-built': corp,
  customized: corp,
  contacts: corp,
  'third-party': corp,
  downstream: corp,
  suite: { credential: 'suite', tokenKey: 'suite_access_token' },
  provider: { credential: 'provider', tokenKey: 'provider_access_token' },
  bot: { credential: 'bot', tokenKey: 'access_token' },
  hardware: { credential: 'model', tokenKey: 'model_access_token' },
  device: { credential: 'device', tokenKey: 'device_access_token' },
  webhook: { credential: null, tokenKey: 'key' },
  sheet: { credential: null, tokenKey: 'key' },
}

const byPath = new Map<string, Partial<Record<Operation['method'], Operation>>>()
for (const op of operations) {
  const methods = byPath.get(op.path) ?? {}
  methods[op.method] = op
  byPath.set(op.path, methods)
}
function validKeys(params: Record<string, unknown>) {
  return Object.keys(params).every(
    (name) => name.length > 0 && !reserved.some((k) => k === name.toLowerCase()),
  )
}
const schema = z.strictObject({
  method: z.enum(['GET', 'POST']),
  path: z.string().refine(validPath),
  query: plainRecord(z.union([z.string(), finiteNumber, z.boolean()]))
    .refine(validKeys)
    .optional(),
  body: plainRecord(json).refine(validKeys).optional(),
})

function parse(input: unknown) {
  try {
    const result = schema.safeParse(input)
    if (result.success) return result.data
    const field = result.error.issues[0]?.path[0]
    throw new RequestValidationError('request', [typeof field === 'string' ? field : 'params'])
  } catch (error) {
    if (error instanceof RequestValidationError) throw error
    throw new RequestValidationError('request', ['params'])
  }
}

export function prepareRequest(role: Role, input: unknown) {
  const { method, path, query = {}, body } = parse(input)
  if (method === 'GET' && body !== undefined) throw new RequestValidationError('request', ['body'])

  const methods = byPath.get(path)
  if (methods) {
    const known = methods[method]
    if (!known) throw new RequestValidationError('request', ['method'])
    if (known.token || known.upload || known.binary)
      throw new RequestValidationError('request', ['path'])
    const inQuery = (name: string) =>
      Object.hasOwn(known.query, name) || Object.hasOwn(known.query, name + '?')
    if (Object.keys(query).some((k) => !inQuery(k)))
      throw new RequestValidationError('request', ['query'])
    if (body && Object.keys(body).some(inQuery))
      throw new RequestValidationError('request', ['body'])
    return { op: known, params: { ...query, ...body }, query: undefined }
  }

  // 未收录的路径不能成为日志标识，也没有可据以自动重试的只读契约。
  const op: Operation = {
    id: 'request',
    name: 'request',
    roles: [role],
    method,
    path,
    ...defaults[role],
    query: {},
    body: {},
    result: {},
  }
  return {
    op,
    params: body ?? {},
    query: Object.fromEntries(Object.entries(query).map(([k, v]) => [k, String(v)])),
  }
}
