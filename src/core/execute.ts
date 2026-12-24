import { setTimeout as sleep } from 'node:timers/promises'
import { credentials, tokenRoutes, tokenScope, type Identity } from '../auth/identity.js'
import { TokenManager, MemoryTokenStore, type Lease, type TokenStore } from '../auth/store.js'
import { multipart, rangeHeader, type Upload, type ByteRange } from '../files/media.js'
import { validateInput } from '../resources/validate.js'
import { RequestsTransport, type Transport, type TransportRequest } from '../transport/requests.js'
import { decode, metadata, isRecord } from '../transport/decode.js'
import { APIPromise, PagePromise, type WithResponse } from './api-promise.js'
import { prepareRequest, type CustomRequest } from './custom-request.js'
import { Deadline } from './deadline.js'
import {
  AbortError,
  APIError,
  ConfigurationError,
  ConnectionError,
  HTTPError,
  PermissionError,
  RequestValidationError,
  ResponseValidationError,
  WeComError,
} from './errors.js'
import type { Operation, RequestOptions, TokenKind } from './operation.js'
import operations from '../generated/routes.js'

export { operations }
const byId = new Map(operations.map((o) => [o.id, o]))
type Values = Record<string, unknown>
/** 每次 HTTP 尝试的结果，不包含查询参数和请求体。 */
export interface RequestDetails {
  /** SDK 操作标识，如 user.get。未收录的自定义接口统一为 request。 */
  operation: string
  /** 本次尝试的序号，从 1 开始。 */
  attempt: number
  /** HTTP 状态码，未收到响应时省略。 */
  status?: number
  /** 本次尝试的耗时，单位为毫秒。 */
  durationMs: number
}
/** 所有客户端共享的网络设置、令牌缓存与请求观测选项。 */
export interface ClientOptions extends Omit<RequestOptions, 'signal'> {
  /** 按身份隔离的令牌缓存。默认使用进程内存。 */
  tokenStore?: TokenStore
  /** 自定义 HTTP 传输层能读取完整凭据，只能注入可信实现。 */
  transport?: Transport
  /** 每次 HTTP 尝试结束时调用，包括取令牌和重试。 */
  onRequest?: (details: RequestDetails) => void
}
function limits(o: RequestOptions, defaults: { timeout: number; maxRetries: number }) {
  const { timeout = defaults.timeout, maxRetries = defaults.maxRetries } = o
  if (
    !Number.isSafeInteger(timeout) ||
    timeout < 1 ||
    timeout > 2147483647 ||
    !Number.isSafeInteger(maxRetries) ||
    maxRetries < 0
  )
    throw new ConfigurationError('options', 'Invalid timeout or maxRetries')
  return { timeout, maxRetries }
}

export class Executor {
  readonly #defaults
  readonly #manager
  readonly #transport
  readonly #observe
  constructor(options: ClientOptions) {
    this.#defaults = limits(options, { timeout: 10000, maxRetries: 0 })
    this.#manager = new TokenManager(
      options.tokenStore ?? new MemoryTokenStore(),
      this.#defaults.timeout,
    )
    this.#transport = options.transport ?? new RequestsTransport()
    this.#observe = options.onRequest
  }
  #token(i: Identity, kind: TokenKind): Promise<Lease> {
    const scope = tokenScope(i, kind)
    return this.#manager.get(kind, scope.id, async (d) => {
      const op = byId.get(scope.op)!
      const issuing = kind === 'downstream' ? i.upstream! : i
      const params = kind === 'downstream' ? i.target! : {}
      const { data } = await this.#send(issuing, op, params, d, 0)
      if (!isRecord(data) || typeof data[scope.key] !== 'string')
        throw new ResponseValidationError(scope.op)
      return {
        token: data[scope.key] as string,
        ttl: Number(data.expires_in ?? (kind === 'bot' ? 86400 : NaN)),
      }
    })
  }
  async #send(
    i: Identity,
    op: Operation,
    p: Values,
    d: Deadline,
    retries: number,
    query: Record<string, string> = {},
  ): Promise<WithResponse<unknown>> {
    d.signal.throwIfAborted()
    const { range, media, ...rest } = p
    const upload = op.upload ? multipart(op.id, media as Upload, rest.type) : undefined
    const headers: Record<string, string> = upload?.headers ?? {}
    const byteRange = op.id === 'media.get' ? (range as ByteRange | undefined) : undefined
    if (byteRange) headers.Range = rangeHeader(byteRange)
    if (!op.upload && p.media !== undefined) rest.media = p.media
    if (op.id !== 'media.get' && p.range !== undefined) rest.range = p.range
    const payload: Values = await credentials(op, i, rest)
    d.signal.throwIfAborted()
    for (const key of Object.keys(payload)) {
      if (
        op.method === 'GET' ||
        Object.hasOwn(op.query, key) ||
        Object.hasOwn(op.query, key + '?')
      ) {
        query[key] = String(payload[key])
        delete payload[key]
      }
    }
    if (i.key) query.key = i.key
    let lease: Lease | undefined
    if (op.credential) {
      const kind =
        op.credential === 'corp' && i.role === 'downstream' ? 'downstream' : op.credential
      lease = await d.wait(this.#token(i, kind))
      query[op.tokenKey!] = lease.record.token
    }
    const request: TransportRequest = {
      method: op.method,
      path: op.path,
      query,
      headers,
      signal: d.signal,
      ...(upload ? { data: upload.body() } : op.method === 'POST' ? { json: payload } : {}),
    }
    for (let attempt = 0; ; attempt++) {
      d.signal.throwIfAborted()
      const start = performance.now()
      let status: number | undefined
      try {
        const res = await this.#transport.send(request)
        status = res.status
        const data = await decode(op, res, byteRange, i.role === 'third-party')
        return { data, response: metadata(res) }
      } catch (cause) {
        d.signal.throwIfAborted()
        const error =
          cause instanceof WeComError ? cause : new ConnectionError(op.id, 'Network request failed')
        if (lease && error instanceof APIError) await this.#manager.reject(lease, error.errcode)
        const temporary =
          error instanceof ConnectionError ||
          (error instanceof HTTPError && [502, 503, 504].includes(error.status))
        if (!(temporary && op.retry && op.method === 'GET' && attempt < retries)) throw error
      } finally {
        try {
          this.#observe?.({
            operation: op.id,
            attempt: attempt + 1,
            durationMs: performance.now() - start,
            ...(status === undefined ? {} : { status }),
          })
        } catch {
          /* Observability must never replay or fail a business call. */
        }
      }
      await sleep(Math.random() * Math.min(5000, 200 * 2 ** attempt), undefined, {
        signal: d.signal,
      })
    }
  }
  async #run(
    i: Identity,
    operation: Operation | undefined,
    input: unknown,
    options: RequestOptions,
  ) {
    const { op, params, query } = operation
      ? { op: operation, params: input, query: undefined }
      : prepareRequest(i.role, input)
    if (!op.roles.includes(i.role)) throw new PermissionError(op.id, 'Unsupported identity')
    if (
      !isRecord(options) ||
      Object.keys(options).some((k) => !['timeout', 'signal', 'maxRetries'].includes(k)) ||
      (options.signal !== undefined && !(options.signal instanceof AbortSignal))
    )
      throw new RequestValidationError(op.id, ['options'])
    const { timeout, maxRetries } = limits(options, this.#defaults)
    const d = new Deadline(op.id, timeout, options.signal)
    try {
      d.signal.throwIfAborted()
      // 未收录的请求已经分别校验了查询和正文，保留两处同名字段。
      if (query) return await d.wait(this.#send(i, op, params, d, 0, query))
      const p = validateInput(op, params, i.role)
      if (op.token) {
        let source = i
        if (op.id === 'corp_group.corp.get_token') {
          source = {
            role: 'downstream',
            upstream: i,
            target: {
              corpid: p.corpid as string,
              agentid: p.agentid as number,
              business_type: (p.business_type ?? 0) as 0 | 1,
            },
          }
        }
        const lease = await d.wait(
          this.#token(source, tokenRoutes[op.id as keyof typeof tokenRoutes]),
        )
        return { data: lease.record.token, response: undefined }
      }
      return await d.wait(this.#send(i, op, p, d, maxRetries))
    } catch (e) {
      d.signal.throwIfAborted()
      if (e instanceof WeComError) throw e
      throw new ConfigurationError(op.id, 'Request setup failed')
    } finally {
      d.close()
    }
  }
  request<T>(i: Identity, params: CustomRequest, options: RequestOptions = {}): APIPromise<T> {
    return new APIPromise(this.#run(i, undefined, params, options) as Promise<WithResponse<T>>)
  }
  call(i: Identity, op: Operation, params: unknown = {}, options: RequestOptions = {}) {
    const first = this.#run(i, op, params, options)
    if (op.token) return first.then((x) => x.data)
    const page = first as Promise<WithResponse<unknown>>
    if (!op.page) return new APIPromise(page)
    const run = this.#run.bind(this)
    const initial = { ...(params as Values) }
    const field = op.page
    return new PagePromise(page, async function* (firstPage) {
      const seen = new Set([initial.cursor])
      let current = firstPage
      while (isRecord(current)) {
        const items = current[field] ?? []
        if (!Array.isArray(items)) throw new ResponseValidationError(op.id, [field])
        for (const v of items) {
          if (options.signal?.aborted) throw new AbortError(op.id)
          yield v
        }
        const cursor = current.next_cursor
        if (!cursor) return
        if (seen.has(cursor)) throw new ResponseValidationError(op.id, ['next_cursor'])
        seen.add(cursor)
        current = (await run(i, op, { ...initial, cursor }, options)).data
      }
    })
  }
}
