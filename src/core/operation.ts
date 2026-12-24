export type Role =
  | 'self-built'
  | 'customized'
  | 'third-party'
  | 'suite'
  | 'provider'
  | 'bot'
  | 'hardware'
  | 'device'
  | 'downstream'
  | 'contacts'
  | 'webhook'
  | 'sheet'
export type TokenKind = 'corp' | 'suite' | 'provider' | 'bot' | 'model' | 'device' | 'downstream'
export type Fields = Record<string, Field>
export type Field =
  | 'integer'
  | 'number'
  | 'string'
  | 'boolean'
  | 'object'
  | 'json'
  | 'null'
  | { enum: (string | number)[] }
  | { union: Field[] }
  | { items: Field; minItems?: number; maxItems?: number }
  | { fields: Fields }
  | {
      type: 'integer' | 'number' | 'string'
      minLength?: number
      maxLength?: number
      pattern?: string
      minimum?: number
      maximum?: number
      exclusiveMinimum?: number
    }
export interface Operation {
  id: string
  name: string
  legacyName?: string
  method: 'POST' | 'GET'
  path: string
  roles: Role[]
  credential: TokenKind | null
  tokenKey?: string
  token?: boolean
  signed?: boolean
  binary?: boolean
  upload?: boolean
  retry?: boolean
  query: Fields
  body: Fields
  result: Fields
  any_of?: string[]
  one_of?: string[]
  content_key?: string
  downloads?: string[]
  page?: string
}
/** 单次调用的选项。未提供的选项沿用客户端配置。 */
export interface RequestOptions {
  /** 每次调用的总超时，单位为毫秒。默认 10000，含取令牌、重试和读取响应的时间。 */
  timeout?: number
  /** 取消请求或停止后续翻页。 */
  signal?: AbortSignal
  /** 瞬时故障时的额外尝试次数，默认 0。仅对明确支持重试的只读 GET 生效。 */
  maxRetries?: number
}
/** 可在请求体和响应中传递的 JSON 值。 */
export type JSONValue =
  string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue }
/** 企业微信响应的公共字段。未声明的扩展字段保留为 unknown。 */
export interface StatusResponse {
  /** 服务端可能省略或以字符串返回。非零值会抛出 APIError。 */
  errcode?: number | string
  /** 服务端返回的状态说明。 */
  errmsg?: string
  [key: string]: unknown
}
