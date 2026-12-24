import { randomBytes } from 'node:crypto'
import { Readable } from 'node:stream'
import { RequestValidationError, ResponseValidationError } from '../core/errors.js'
import type { RequestOptions } from '../core/operation.js'
import type { APIPromise } from '../core/api-promise.js'

/** 上传素材。Buffer、Uint8Array 和 Blob 可自动计算长度，流必须同时提供 size。 */
export type Upload = {
  /** 文件名（含扩展名），不含目录路径。 */
  filename: string
  /** MIME 类型，默认使用 Blob 的类型或 application/octet-stream。 */
  contentType?: string
} & (
  | { data: Uint8Array | Blob }
  | {
      data: ReadableStream<Uint8Array> | Readable
      /** 流的准确字节数，不含 multipart 边界和请求头。 */
      size: number
    }
)
/** 下载的字节区间，含首尾两个字节，最大 20 MiB。 */
export interface ByteRange {
  /** 起始偏移，从 0 开始。 */
  start: number
  /** 结束偏移，须大于或等于 start。 */
  end: number
}
/** 分块下载临时素材。 */
export interface DownloadOptions {
  /** 临时素材 ID。 */
  media_id: string
  /** 每块字节数，默认和上限均为 20 MiB。 */
  chunkSize?: number
}

export function multipart(id: string, media: Upload, type?: unknown) {
  const bad = () => new RequestValidationError(id, ['media'])
  if (!media || typeof media !== 'object') throw bad()
  const { filename, data } = media
  const mime =
    media.contentType ?? ((data instanceof Blob && data.type) || 'application/octet-stream')
  if (
    typeof filename !== 'string' ||
    !filename.trim() ||
    /[\u0000-\u001f\u007f/\\:]/.test(filename) ||
    typeof mime !== 'string' ||
    !/^[\w.+-]+\/[\w.+-]+$/.test(mime)
  )
    throw bad()
  if (id === 'mini_app_pay.upload_image' && !/\.(png|jpe?g|bmp)$/i.test(filename)) throw bad()
  const boundary = 'wecom-' + randomBytes(18).toString('hex')
  const bytes = data instanceof Uint8Array || data instanceof Blob
  if (
    !bytes &&
    (!(data instanceof Readable || data instanceof ReadableStream) || !('size' in media))
  )
    throw bad()
  const size =
    data instanceof Uint8Array
      ? data.byteLength
      : data instanceof Blob
        ? data.size
        : 'size' in media
          ? media.size
          : NaN
  if (!Number.isSafeInteger(size) || size <= 0 || size > Number.MAX_SAFE_INTEGER - 4096) throw bad()
  const mib = 1024 * 1024
  if (id === 'media.upload' || id === 'webhook.upload_media') {
    const limit = type === 'voice' ? 2 : type === 'file' ? 20 : 10
    if (size <= 5 || size > limit * mib) throw bad()
  }
  if (id === 'media.upload_attachment' && (size <= 5 || size > 10 * mib)) throw bad()
  if (id === 'media.upload_img' && (size < 5 || size > 2 * mib)) throw bad()
  const prefix = Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="media"; filename="${filename.replaceAll('"', '%22')}"; filelength=${size}\r\nContent-Type: ${mime}\r\n\r\n`,
  )
  const suffix = Buffer.from(`\r\n--${boundary}--\r\n`)
  const headers = {
    'Content-Type': 'multipart/form-data; boundary=' + boundary,
    'Content-Length': String(size + prefix.length + suffix.length),
  }
  if (data instanceof Uint8Array || data instanceof Blob) {
    return {
      headers,
      body: () => new Blob([prefix, data instanceof Uint8Array ? Buffer.from(data) : data, suffix]),
    }
  }
  async function* encode(stream: Readable | ReadableStream<Uint8Array>) {
    let sent = 0
    yield prefix
    for await (const chunk of stream) {
      if (!(chunk instanceof Uint8Array) || (sent += chunk.byteLength) > size) throw bad()
      yield chunk
    }
    if (sent !== size) throw bad()
    yield suffix
  }
  return {
    headers,
    body: () =>
      Readable.toWeb(
        Readable.from(encode(data), { objectMode: false }),
      ) as ReadableStream<Uint8Array>,
  }
}

export const maxChunk = 20 * 1024 * 1024
export function rangeHeader(range: ByteRange) {
  if (
    !range ||
    !Number.isSafeInteger(range.start) ||
    !Number.isSafeInteger(range.end) ||
    range.start < 0 ||
    range.end < range.start ||
    range.end - range.start >= maxChunk
  )
    throw new RequestValidationError('media.get', ['range'])
  return `bytes=${range.start}-${range.end}`
}

export function contentRange(headers: Headers, range: ByteRange, length: number) {
  const m = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(headers.get('content-range') ?? '')
  const [start, end, total] = [Number(m?.[1]), Number(m?.[2]), Number(m?.[3])] as const
  if (
    !Number.isSafeInteger(total) ||
    start !== range.start ||
    end > range.end ||
    end >= total ||
    end - start + 1 !== length
  )
    throw new ResponseValidationError('media.get', ['Content-Range'])
  return total
}

export async function* chunks(
  get: (
    input: { media_id: string; range: ByteRange },
    options?: RequestOptions,
  ) => APIPromise<Buffer>,
  input: DownloadOptions,
  options?: RequestOptions,
) {
  const { media_id, chunkSize = maxChunk } = input
  if (!Number.isSafeInteger(chunkSize) || chunkSize < 1 || chunkSize > maxChunk)
    throw new RequestValidationError('media.get', ['chunkSize'])
  let start = 0
  let total: number | undefined
  while (total === undefined || start < total) {
    const range = { start, end: Math.min(start + chunkSize, total ?? Infinity) - 1 }
    const { data, response } = await get({ media_id, range }, options).withResponse()
    const next = contentRange(response.headers, range, data.length)
    if (total !== undefined && total !== next)
      throw new ResponseValidationError('media.get', ['Content-Range'])
    total = next
    start += data.length
    yield data
  }
}
