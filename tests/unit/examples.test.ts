import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { notifyMember } from '../../examples/application.js'
import { uploadAndRead } from '../../examples/media.js'
import { createExampleResource } from '../../examples/request.js'
import { customerOverview } from '../../examples/resources.js'
import { notifyGroup } from '../../examples/webhook.js'
import { handler } from '../../examples/callback.js'
import WeCom, { WebhookClient, type Transport } from '../../src/index.js'

test('customer resources use separate routes and reuse the application token', async () => {
  const paths: string[] = []
  const app = new WeCom({
    corpId: 'c',
    corpSecret: 's',
    transport: {
      async send(request) {
        paths.push(request.path)
        if (request.path === '/cgi-bin/gettoken')
          return Response.json({ access_token: 'corp', expires_in: 7200 })
        assert.equal(request.query.access_token, 'corp')
        if (request.path === '/cgi-bin/externalcontact/get_product_album_list') {
          assert.equal(request.method, 'POST')
          assert.deepEqual(request.json, { limit: 20, cursor: 'start' })
          return Response.json({ product_list: [{ product_id: 'p' }], next_cursor: 'next' })
        }
        assert.equal(request.method, 'GET')
        return Response.json({ balance: 0 })
      },
    },
  })
  assert.deepEqual(await customerOverview(app, 'start'), {
    products: [{ product_id: 'p' }],
    nextCursor: 'next',
    balance: 0,
  })
  assert.deepEqual(paths, [
    '/cgi-bin/gettoken',
    '/cgi-bin/externalcontact/get_product_album_list',
    '/cgi-bin/externalcontact/customer_acquisition_quota',
  ])
})

test('example modules run with a local transport', async () => {
  const data = Buffer.from('hello world')
  const paths: string[] = []
  const transport: Transport = {
    async send(r) {
      paths.push(r.path)
      if (r.path.endsWith('gettoken')) return Response.json({ access_token: 'a', expires_in: 3600 })
      if (r.path.endsWith('user/get')) return Response.json({ userid: 'alice' })
      if (r.path.endsWith('media/upload')) return Response.json({ media_id: 'id' })
      if (r.path.endsWith('media/get')) return new Response(data)
      if (r.path.endsWith('example/get')) return Response.json({ id: r.query.id })
      return Response.json({ errcode: 0 })
    },
  }
  const client = new WeCom({ corpId: 'c', corpSecret: 's', transport })
  assert.equal((await notifyMember('alice', 1, 'hello', client)).errcode, 0)
  assert.deepEqual((await uploadAndRead(client, 'example.txt', data)).data, data)
  const example = createExampleResource(client)
  const { data: item } = await example.get({ id: '1' }, { timeout: 1000 }).withResponse()
  assert.equal(item.id, '1')
  assert.equal((await example.update({ id: item.id, name: 'demo' })).errcode, 0)
  assert.equal(
    (await notifyGroup(new WebhookClient({ key: 'demo', transport }), 'done')).errcode,
    0,
  )
  assert.deepEqual(paths, [
    '/cgi-bin/gettoken',
    '/cgi-bin/user/get',
    '/cgi-bin/message/send',
    '/cgi-bin/media/upload',
    '/cgi-bin/media/get',
    '/cgi-bin/example/get',
    '/cgi-bin/example/update',
    '/cgi-bin/webhook/send',
  ])
})
test('example callback verifies a challenge and refuses duplicate query keys', async () => {
  const [vector] = JSON.parse(
    readFileSync(new URL('../fixtures/callback-vectors.json', import.meta.url), 'utf8'),
  )
  const key = Buffer.from(Array.from({ length: 32 }, (_, i) => i))
    .toString('base64')
    .slice(0, -1)
  const cb = handler('corp', 'demo-token', key)
  const query = new URLSearchParams({
    msg_signature: vector.msg_signature,
    echostr: vector.encoded,
    timestamp: '1700000000',
    nonce: 'demo',
  })
  const url = 'https://example.org/?' + query
  assert.equal(await (await cb(new Request(url))).text(), vector.plain)
  assert.equal((await cb(new Request(url + '&nonce=duplicate'))).status, 400)
})
