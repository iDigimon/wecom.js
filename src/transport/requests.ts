import { create } from '@tiyee/requests'
import { ConfigurationError } from '../core/errors.js'

/** Trusted transport integration. Query parameters may contain secrets. */
export interface TransportRequest {
  readonly method: 'GET' | 'POST'
  readonly path: string
  readonly query: Record<string, string>
  readonly headers: Record<string, string>
  readonly signal: AbortSignal
  readonly json?: Record<string, unknown>
  readonly data?: Blob | ReadableStream<Uint8Array>
}
export interface Transport {
  send(request: TransportRequest): Promise<Response>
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
    if (!/^\/cgi-bin\/[A-Za-z0-9_/-]+$/.test(path) || path.includes('//'))
      throw new ConfigurationError('transport', 'Invalid route')
    return this.#http.request(method, path, {
      params: query,
      headers,
      signal,
      ...(json === undefined ? {} : { json }),
      ...(data === undefined ? {} : { data }),
    })
  }
}
