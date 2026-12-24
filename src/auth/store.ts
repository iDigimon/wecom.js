import { createHash, randomUUID } from 'node:crypto'
import { ConfigurationError, WeComError } from '../core/errors.js'
import type { TokenKind } from '../core/operation.js'
import { Deadline } from '../core/deadline.js'
export type Awaitable<T> = T | Promise<T>
export interface TokenRecord {
  readonly token: string
  readonly version: string
  /** Unix time in milliseconds. */
  readonly refreshAt: number
  readonly expiresAt: number
}
export interface TokenStore {
  get(key: string): Awaitable<TokenRecord | undefined>
  set(key: string, value: TokenRecord): Awaitable<void>
  /** External implementations must compare and delete atomically. */
  deleteIfVersion(key: string, version: string): Awaitable<void>
}
export class MemoryTokenStore implements TokenStore {
  #records = new Map<string, TokenRecord>()
  get(key: string) {
    return this.#records.get(key)
  }
  set(key: string, v: TokenRecord) {
    this.#records.set(key, v)
    if (this.#records.size % 256 === 0)
      for (const [k, r] of this.#records) if (r.expiresAt <= Date.now()) this.#records.delete(k)
  }
  deleteIfVersion(key: string, version: string) {
    if (this.#records.get(key)?.version === version) this.#records.delete(key)
  }
}
export interface Lease {
  key: string
  kind: TokenKind
  record: TokenRecord
}
export function digest(data: unknown) {
  return createHash('sha256').update(JSON.stringify(data)).digest('hex')
}
export class TokenManager {
  readonly #inflight = new Map<string, Promise<Lease>>()
  constructor(
    private store: TokenStore,
    private timeout: number,
  ) {}
  get(
    kind: TokenKind,
    id: string,
    issue: (deadline: Deadline) => Promise<{ token: string; ttl: number }>,
  ): Promise<Lease> {
    const key = `wecom.js:v1:${kind}:${id}`
    const existing = this.#inflight.get(key)
    if (existing) return existing
    const clock = new Deadline('auth.' + kind, this.timeout)
    const run = async () => {
      const cached = await this.store.get(key)
      clock.signal.throwIfAborted()
      if (
        cached?.token &&
        cached.version &&
        cached.refreshAt > Date.now() &&
        cached.expiresAt > Date.now()
      )
        return { key, kind, record: cached }
      const start = Date.now()
      const { token, ttl } = await issue(clock)
      clock.signal.throwIfAborted()
      const expiresAt = start + ttl * 1000
      const record = Object.freeze({
        token,
        version: randomUUID(),
        expiresAt,
        refreshAt: expiresAt - Math.min(60000, ttl * 100),
      })
      if (!token || !Number.isSafeInteger(expiresAt) || expiresAt <= Date.now())
        throw new ConfigurationError('auth', 'Invalid token lifetime')
      await this.store.set(key, record)
      return { key, kind, record }
    }
    const request = clock
      .wait(Promise.resolve().then(run))
      .catch((e) => {
        if (e instanceof WeComError) throw e
        throw new ConfigurationError('auth', 'Credential store unavailable')
      })
      .finally(() => {
        clock.close()
        this.#inflight.delete(key)
      })
    this.#inflight.set(key, request)
    return request
  }
  async reject(lease: Lease, code: number) {
    const extra: Partial<Record<TokenKind, number[]>> = {
      suite: [40082, 42009],
      model: [710400, 710401],
      device: [40106, 42021],
    }
    if ([40001, 40014, 42001].includes(code) || extra[lease.kind]?.includes(code)) {
      try {
        await this.store.deleteIfVersion(lease.key, lease.record.version)
      } catch {
        throw new ConfigurationError('auth', 'Failed to invalidate credential')
      }
    }
  }
}

export type TicketKind = 'suite' | 'model'
export interface TicketRecord {
  readonly ticket: string
  readonly issuedAt: number
}
export type TicketUpdate = 'saved' | 'duplicate' | 'stale'
export interface TicketStore {
  get(kind: TicketKind, receiver: string): Awaitable<TicketRecord | undefined>
  /** Compare issuedAt in Unix seconds in the same transaction as the write. */
  put(kind: TicketKind, receiver: string, value: TicketRecord): Awaitable<TicketUpdate>
}
export function validTicket(v: TicketRecord | undefined): v is TicketRecord {
  return (
    !!v &&
    typeof v.ticket === 'string' &&
    !!v.ticket &&
    Number.isSafeInteger(v.issuedAt) &&
    v.issuedAt <= Date.now() / 1000 + 300 &&
    v.issuedAt + 1800 > Date.now() / 1000
  )
}
export class MemoryTicketStore implements TicketStore {
  #entries = new Map<string, TicketRecord>()
  get(kind: TicketKind, id: string) {
    const key = kind + ':' + id
    const v = this.#entries.get(key)
    if (validTicket(v)) return v
    this.#entries.delete(key)
    return undefined
  }
  put(kind: TicketKind, id: string, value: TicketRecord): TicketUpdate {
    if (!validTicket(value)) throw new ConfigurationError('ticket', 'Missing or expired ticket')
    const prev = this.get(kind, id)
    if (prev && prev.issuedAt > value.issuedAt) return 'stale'
    if (prev && prev.issuedAt === value.issuedAt) {
      if (prev.ticket !== value.ticket)
        throw new ConfigurationError('ticket', 'Conflicting tickets')
      return 'duplicate'
    }
    this.#entries.set(kind + ':' + id, Object.freeze({ ...value }))
    return 'saved'
  }
}
