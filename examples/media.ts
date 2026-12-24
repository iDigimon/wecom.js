import type WeCom from 'wecom.js'

export async function uploadAndRead(client: WeCom, filename: string, data: Buffer) {
  const { media_id } = await client.media.upload({ type: 'file', media: { filename, data } })
  return client.media.get({ media_id }).withResponse()
}
