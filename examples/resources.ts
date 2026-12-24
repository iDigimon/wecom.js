import type WeCom from 'wecom.js'

/** 查询一页商品图册和剩余获客额度。续页时传入上次的 next_cursor。 */
export async function customerOverview(client: WeCom, cursor?: string) {
  const { product, customerAcquisition } = client.externalContact
  const page = await product.getProductAlbumList({ limit: 20, ...(cursor ? { cursor } : {}) })
  const quota = await customerAcquisition.getQuota()
  return { products: page.product_list ?? [], nextCursor: page.next_cursor, balance: quota.balance }
}
