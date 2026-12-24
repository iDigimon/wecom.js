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

interface Config {
  token: string
  encodingAESKey: string
  verifyId?: string
  personal?: boolean
  ticketStore?: TicketStore
}
export interface CallbackInput {
  query: CallbackQuery
  body: string | Uint8Array
}
export interface CallbackResponse {
  status: number
  headers: Record<string, string>
  body: Buffer
  ticketUpdate?: TicketUpdate
}
type Handler<T> = (event: T) => Awaitable<Reply | void>
function response(body: Buffer, type = 'text/plain'): CallbackResponse {
  return { status: 200, headers: { 'content-type': type + '; charset=utf-8' }, body }
}

export class Callback {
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
    opts: Config,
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
  static forCorp(
    opts: Config & { corpId: string; role?: 'self-built' | 'customized' | 'third-party' },
  ) {
    return new Callback('corp', opts.role ?? 'self-built', opts.corpId, opts)
  }
  static forSuite(opts: Config & { suiteId: string; role?: 'third-party' | 'customized' }) {
    return new Callback('suite', opts.role ?? 'third-party', opts.suiteId, opts)
  }
  static forModel(opts: Config & { modelId: string; modelAck?: Uint8Array }) {
    return new Callback('model', 'hardware', opts.modelId, opts, opts.modelAck)
  }
  /** Verify URL challenge and write these bytes directly to the HTTP response. */
  verifyUrl(query: VerificationQuery) {
    return this.#box.open(query, query.echostr, this.#verifyId)
  }
  /** Verify, decrypt and validate both the envelope and the inner receiver. */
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
  on<K extends CallbackId>(id: K, handler: Handler<EventFor<K>>): this
  on(id: '*', handler: Handler<CallbackEvent>): this
  on(id: string, handler: Handler<never>) {
    this.#handlers.set(id, handler as Handler<CallbackEvent>)
    return this
  }
  async dispatch(input: CallbackInput): Promise<CallbackResponse> {
    const event = this.unwrap(input)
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
