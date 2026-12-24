import { CallbackError } from '../core/errors.js'
import {
  MemoryTicketStore,
  validTicket,
  type Awaitable,
  type TicketStore,
  type TicketUpdate,
} from '../auth/store.js'
import { Envelope, type VerificationQuery, type CallbackQuery } from './envelope.js'
import {
  decodeEvent,
  type CallbackRole,
  type CallbackEvent,
  type EventFor,
  type CallbackId,
  type Endpoint,
} from './events.js'
import { parse, xml } from './codec.js'
import { renderReply, type Reply } from './replies.js'
import type {
  CallbackIdsByEndpoint,
  CardCallbackId,
  MessageCallbackId,
} from '../generated/callback-fields.js'
export { CallbackError, MemoryTicketStore }
export type {
  CallbackEvent,
  CallbackId,
  EventFor,
  Reply,
  TicketStore,
  CallbackQuery,
  VerificationQuery,
}
export type { UnknownEvent } from './events.js'
export type { CallbackFields } from '../generated/callback-fields.js'

/** 回调地址的公共配置。票据缓存可与发起请求的客户端共用。 */
export interface CallbackOptions {
  /** 在回调地址配置页填写的 Token。 */
  token: string
  /** 回调地址对应的 43 位 EncodingAESKey。 */
  encodingAESKey: string
  /** 仅在验证地址的接收方 ID 与日常推送不同时传入。 */
  verifyId?: string
  /** 个人主体第三方应用设为 true，此时不可传 verifyId。 */
  personal?: boolean
  /** 用于保存套件或硬件型号的票据，默认使用进程内存。 */
  ticketStore?: TicketStore
}
type CorpRole = keyof CallbackIdsByEndpoint['corp']
type SuiteRole = keyof CallbackIdsByEndpoint['suite']
type PersonalOptions = { personal: boolean; verifyId?: never }
/** 企业消息与事件。默认使用自建应用身份。 */
export type CorpCallbackOptions<R extends CorpRole = CorpRole> = CallbackOptions & {
  corpId: string
  role?: R
} & ({ personal?: false } | ({ role: 'third-party' } & PersonalOptions))
/** 套件指令回调。默认使用第三方套件身份。 */
export type SuiteCallbackOptions<R extends SuiteRole = SuiteRole> = CallbackOptions & {
  suiteId: string
  role?: R
} & ({ personal?: false } | ({ role?: 'third-party' } & PersonalOptions))
/** 硬件型号票据推送。 */
export type ModelCallbackOptions = CallbackOptions & {
  modelId: string
  personal?: false
  /** 成功写入票据时返回的原始字节，默认返回空正文。 */
  modelAck?: Uint8Array
}
/** POST 推送的查询参数和原始请求体。 */
export interface CallbackInput {
  query: CallbackQuery
  /** 未经框架解析或重新序列化的 XML 或 JSON。 */
  body: string | Uint8Array
}
/** 可直接写入 HTTP 响应的状态、响应头和正文。 */
export interface CallbackResponse {
  status: number
  headers: Record<string, string>
  body: Buffer
  /** 仅在处理票据推送时返回，标明已保存、重复推送或旧票据。 */
  ticketUpdate?: TicketUpdate
}
type CardReply = Extract<Reply, { MsgType: 'update_button' | 'update_template_card' }>
/** 事件允许的被动回复。不能回复的事件对应 never。 */
export type ReplyFor<K extends CallbackId> = K extends MessageCallbackId
  ? Exclude<Reply, CardReply>
  : K extends CardCallbackId
    ? CardReply
    : never
type Received<E extends Endpoint, R extends CallbackRole> = E extends Endpoint
  ? CallbackIdsByEndpoint[E][R & keyof CallbackIdsByEndpoint[E]]
  : never
type Handled<E extends Endpoint, R extends CallbackRole> = Exclude<
  Received<E, R>,
  'suite.suite_ticket' | 'model.model_ticket'
>
type HandlerEvent<K extends CallbackId | '*', IDs extends CallbackId> = K extends '*'
  ? CallbackEvent<IDs>
  : EventFor<Extract<K, CallbackId>>
type Handler<T, R = Reply> = (event: T) => Awaitable<R | void>
function response(body: Buffer, type = 'text/plain'): CallbackResponse {
  return { status: 200, headers: { 'content-type': type + '; charset=utf-8' }, body }
}

/** 使用 forCorp、forSuite 或 forModel 为每个回调地址创建独立的处理器。 */
export class Callback<E extends Endpoint = Endpoint, R extends CallbackRole = CallbackRole> {
  readonly #receiver: string
  readonly #receiveId: string
  readonly #verifyId: string
  readonly #role: CallbackRole
  readonly #endpoint: Endpoint
  readonly #box: Envelope
  readonly #handlers = new Map<string, Handler<CallbackEvent>>()
  readonly #modelAck: Buffer
  readonly ticketStore: TicketStore
  private constructor(
    endpoint: Endpoint,
    role: CallbackRole,
    receiver: string,
    opts: CallbackOptions,
    ack?: Uint8Array,
  ) {
    if (
      typeof receiver !== 'string' ||
      !receiver.trim() ||
      (opts.verifyId !== undefined &&
        (typeof opts.verifyId !== 'string' || !opts.verifyId.trim())) ||
      (opts.personal !== undefined && typeof opts.personal !== 'boolean') ||
      (opts.personal && (role !== 'third-party' || opts.verifyId !== undefined)) ||
      !{
        corp: ['self-built', 'customized', 'third-party'],
        suite: ['customized', 'third-party'],
        model: ['hardware'],
      }[endpoint].includes(role)
    )
      throw new CallbackError('config')
    this.#endpoint = endpoint
    this.#role = role
    this.#receiver = receiver
    this.#receiveId = opts.personal ? '' : receiver
    this.#verifyId = opts.verifyId ?? this.#receiveId
    this.#box = new Envelope(opts.token, opts.encodingAESKey)
    this.ticketStore = opts.ticketStore ?? new MemoryTicketStore()
    this.#modelAck = ack ? Buffer.from(ack) : Buffer.alloc(0)
  }
  /** 接收企业消息与事件。role 决定 on 和 unwrap 中可见的事件。 */
  static forCorp<R extends CorpRole = 'self-built'>(
    opts: CorpCallbackOptions<R>,
  ): Callback<'corp', R> {
    return new Callback('corp', opts.role ?? 'self-built', opts.corpId, opts)
  }
  /** 接收套件指令。dispatch 会自动保存 suite_ticket。 */
  static forSuite<R extends SuiteRole = 'third-party'>(
    opts: SuiteCallbackOptions<R>,
  ): Callback<'suite', R> {
    return new Callback('suite', opts.role ?? 'third-party', opts.suiteId, opts)
  }
  /** 接收硬件型号票据，调用 dispatch 时自动写入 ticketStore。 */
  static forModel(opts: ModelCallbackOptions): Callback<'model', 'hardware'> {
    return new Callback('model', 'hardware', opts.modelId, opts, opts.modelAck)
  }
  /** 验证回调地址，将返回的字节直接写入 GET 响应正文。 */
  verifyUrl(query: VerificationQuery) {
    return this.#box.open(query, query.echostr, this.#verifyId)
  }
  /** 验签、解密并校验接收方。仅解析事件，不分发也不保存票据。 */
  unwrap(input: CallbackInput): CallbackEvent<Received<E, R>>
  unwrap({ query, body }: CallbackInput): CallbackEvent {
    const model = this.#endpoint === 'model'
    const outer = parse(body, model)
    const receiver = outer[model ? 'tousername' : 'ToUserName']
    if (receiver !== undefined && receiver !== this.#receiver) throw new CallbackError('identity')
    const encrypted = outer[model ? 'encrypt' : 'Encrypt']
    if (typeof encrypted !== 'string') throw new CallbackError('format')
    const plain = this.#box.open(query, encrypted, this.#receiveId)
    return decodeEvent(this.#endpoint, this.#receiver, this.#role, parse(plain, model))
  }
  /** 注册事件处理器。同一标识再次注册会替换原处理器。票据由 dispatch 自动处理。
   * @param id 回调标识。用 `*` 处理未单独注册的事件和未知事件。
   * @param handler 可按事件类型返回被动回复，无需回复时不返回值。
   */
  on<K extends Handled<E, R> | '*'>(
    id: K,
    handler: Handler<HandlerEvent<K, Handled<E, R>>, ReplyFor<K extends '*' ? Handled<E, R> : K>>,
  ): this
  on(id: string, handler: Handler<never>) {
    this.#handlers.set(id, handler as Handler<CallbackEvent>)
    return this
  }
  /** 验证并分发 POST 推送，自动处理票据和被动回复的加密。 */
  async dispatch(input: CallbackInput): Promise<CallbackResponse> {
    const event: CallbackEvent = this.unwrap(input)
    if (event.type === 'suite.suite_ticket' || event.type === 'model.model_ticket') {
      const suite = event.type === 'suite.suite_ticket'
      const record = suite
        ? { ticket: event.data.SuiteTicket, issuedAt: event.data.TimeStamp }
        : { ticket: event.data.event.model_ticket, issuedAt: event.data.base_info.createtime }
      if (!validTicket(record)) throw new CallbackError('ticket')
      try {
        const ticketUpdate = await this.ticketStore.put(
          suite ? 'suite' : 'model',
          this.#receiver,
          record,
        )
        return {
          ...response(suite ? Buffer.from('success') : Buffer.from(this.#modelAck)),
          ticketUpdate,
        }
      } catch {
        throw new CallbackError('ticket')
      }
    }
    const handler = this.#handlers.get(event.type) ?? this.#handlers.get('*')
    // A handler may manipulate the event for business logic. Reply authorization
    // and recipient selection always use the original authenticated values.
    const original = {
      type: event.type,
      data: {
        FromUserName: event.data.FromUserName,
        ToUserName: event.data.ToUserName,
        CardType: event.data.CardType,
      },
    } as CallbackEvent
    const reply = await handler?.(event)
    if (reply === undefined)
      return response(Buffer.from(this.#endpoint === 'suite' ? 'success' : ''))
    const plain = renderReply(original, reply)
    return response(xml(this.#box.seal(plain, this.#receiveId)), 'application/xml')
  }
}
