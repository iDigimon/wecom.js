import { parseJSON } from '../core/json.js'
import type { ResponseInfo } from '../core/api-promise.js'
import { APIError, HTTPError, ResponseValidationError } from '../core/errors.js'
import type { Operation } from '../core/operation.js'
import { contentRange, type ByteRange } from '../files/media.js'
import { validateResult } from '../resources/validate.js'

export function metadata(res: Response): ResponseInfo {
  const headers = new Headers()
  for (const k of [
    'content-range',
    'content-type',
    'content-length',
    'accept-ranges',
    'retry-after',
    'date',
  ]) {
    const v = res.headers.get(k)
    if (v !== null) headers.set(k, v)
  }
  return { status: res.status, headers }
}

async function read(res: Response, id: string, max: number) {
  const parts: Buffer[] = []
  let length = 0
  if (Number(res.headers.get('content-length')) > max) {
    await res.body?.cancel().catch(() => {})
    throw new ResponseValidationError(id, ['size'])
  }
  if (res.body) {
    const reader = res.body.getReader()
    try {
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        length += value.byteLength
        if (length > max) {
          await reader.cancel().catch(() => {})
          throw new ResponseValidationError(id, ['size'])
        }
        parts.push(Buffer.from(value.buffer, value.byteOffset, value.byteLength))
      }
    } finally {
      reader.releaseLock()
    }
  }
  return Buffer.concat(parts, length)
}

export function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function checkLinks(op: Operation, data: Record<string, unknown>) {
  const check = (v: unknown) => {
    if (v === undefined || v === null || v === '') return
    const url = typeof v === 'string' && URL.canParse(v) ? new URL(v) : null
    if (
      !url ||
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.port ||
      !['weixin.qq.com', 'weiyun.com', 'qpic.cn', 'meeting.tencent.com', 'meeting.qq.com'].some(
        (h) => url.hostname === h || url.hostname.endsWith('.' + h),
      )
    )
      throw new ResponseValidationError(op.id, ['download URL'])
  }
  if (!op.downloads && op.id !== 'ai_bot.topic.get_chat_record') return
  const queue: unknown[] = [data]
  while (queue.length) {
    const obj = queue.pop()
    if (!obj || typeof obj !== 'object') continue
    for (const [name, v] of Object.entries(obj)) {
      if (op.downloads?.includes(name)) check(v)
      if (op.id === 'ai_bot.topic.get_chat_record' && name === 'msg_item' && Array.isArray(v)) {
        for (const msg of v)
          if (['file', 'image', 'video'].includes(msg?.msgtype)) check(msg[msg.msgtype]?.url)
      }
      if (v && typeof v === 'object') queue.push(v)
    }
  }
}

export async function decode(op: Operation, res: Response, range?: ByteRange, thirdParty = false) {
  if (res.status >= 300 && res.status < 400) {
    await res.body?.cancel().catch(() => {})
    throw new HTTPError(op.id, res.status)
  }
  const bytes = await read(res, op.id, op.binary && res.ok ? 32 * 1024 * 1024 : 16 * 1024 * 1024)
  const file = op.binary && res.ok
  if (file && bytes.length === 0) throw new ResponseValidationError(op.id, ['empty file'])
  if (file && res.status === 206) {
    if (!range) throw new ResponseValidationError(op.id, ['unexpected range'])
    contentRange(res.headers, range, bytes.length)
    return bytes
  }
  const attachment = /^attachment\b/i.test(res.headers.get('content-disposition') ?? '')
  let data: unknown
  if (!file || (!attachment && bytes.length < 512 * 1024)) {
    try {
      data = parseJSON(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
    } catch {
      if (!file && res.ok) throw new ResponseValidationError(op.id, ['JSON'])
    }
  }
  if (isRecord(data) && data.errcode !== undefined) {
    const code =
      typeof data.errcode === 'string' && /^-?\d+$/.test(data.errcode)
        ? Number(data.errcode)
        : data.errcode
    if (typeof code !== 'number' || !Number.isSafeInteger(code))
      throw new ResponseValidationError(op.id, ['errcode'])
    if (code !== 0) throw new APIError(op.id, res.status, code, data.errmsg)
  }
  if (!res.ok) throw new HTTPError(op.id, res.status)
  if (file) {
    if (range) throw new ResponseValidationError(op.id, ['ignored range'])
    if (!isRecord(data) || !('errcode' in data || 'qrcode' in data)) return bytes
    if (op.id !== 'service.get_app_qr_code')
      throw new ResponseValidationError(op.id, ['expected attachment'])
  }
  if (!isRecord(data)) throw new ResponseValidationError(op.id)
  checkLinks(op, data)
  return validateResult(op, data, thirdParty)
}
