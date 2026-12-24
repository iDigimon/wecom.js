import { create } from '@tiyee/requests'
import { ConfigurationError } from '../core/errors.js'

/** 传给自定义传输层的请求。查询参数和正文可能包含敏感凭据，请勿记录。 */
export interface TransportRequest {
  readonly method: 'GET' | 'POST'
  /** 以 /cgi-bin/ 开头，不含查询字符串。 */
  readonly path: string
  /** 未编码的查询参数，发送时只编码一次。 */
  readonly query: Record<string, string>
  readonly headers: Record<string, string>
  /** 超时或取消时触发。 */
  readonly signal: AbortSignal
  /** 普通 POST 请求的 JSON 正文。 */
  readonly json?: Record<string, unknown>
  /** 已封装的 multipart 上传正文。 */
  readonly data?: Blob | ReadableStream<Uint8Array>
}
/** 可信 HTTP 传输层，由 SDK 负责业务错误处理和响应解码。 */
export interface Transport {
  /** 发送一次请求，返回未读取正文的原始响应。 */
  send(request: TransportRequest): Promise<Response>
}

export function validPath(path: string) {
  return /^\/cgi-bin\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(path)
}

export class RequestsTransport implements Transport {
  readonly #http
  // Only the internal adapter tests can select a loopback origin.
  constructor(origin = 'https://qyapi.weixin.qq.com') {
    if (origin !== 'https://qyapi.weixin.qq.com' && !/^http:\/\/127\.0\.0\.1:\d+$/.test(origin))
      throw new ConfigurationError('transport', 'Invalid origin')
    this.#http = create({
      prefix: origin,
      redirect: 'manual',
      responseType: 'response',
      timeout: 0,
      throwHttpErrors: false,
    })
  }
  send({ method, path, query, headers, signal, json, data }: TransportRequest): Promise<Response> {
    if (!validPath(path)) throw new ConfigurationError('transport', 'Invalid route')
    return this.#http.request(method, path, {
      params: query,
      headers,
      signal,
      ...(json === undefined ? {} : { json }),
      ...(data === undefined ? {} : { data }),
    })
  }
}
