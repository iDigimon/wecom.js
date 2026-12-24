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
export interface RequestOptions {
  /** Total time budget per call, including credential lookup and reading the body. Default 10000 ms. */
  timeout?: number
  signal?: AbortSignal
  /** Additional attempts for explicitly replayable reads only. Default 0. */
  maxRetries?: number
}
export type JSONValue =
  string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue }
export interface StatusResponse {
  errcode?: number | string
  errmsg?: string
  [key: string]: unknown
}
