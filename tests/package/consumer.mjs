import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
const start = performance.now()
const rss = process.memoryUsage().rss
const esm = await import('wecom.js')
console.log(
  process.version,
  'ESM root import',
  Math.round(performance.now() - start),
  'ms, RSS delta',
  Math.round((process.memoryUsage().rss - rss) / 1024),
  'KiB',
)
const WeCom = esm.default
const callbacks = await import('wecom.js/callbacks')
const require = createRequire(import.meta.url)
assert.equal(WeCom, esm.WeCom)
for (const [pkg, cb] of [
  [esm, callbacks],
  [require('wecom.js'), require('wecom.js/callbacks')],
]) {
  assert.equal(pkg.CallbackError, cb.CallbackError)
  assert.equal(new pkg.RequestValidationError('request', ['body']).name, 'RequestValidationError')
  assert.equal(new cb.CallbackError('reply').name, 'CallbackError')
  assert.equal(typeof cb.Callback.forCorp, 'function')
  const [challenge, message] = JSON.parse(readFileSync('callback-vectors.json', 'utf8'))
  const endpoint = cb.Callback.forCorp({
    corpId: 'corp',
    token: 'demo-token',
    encodingAESKey: Buffer.from(Array.from({ length: 32 }, (_, i) => i))
      .toString('base64')
      .slice(0, -1),
  })
  const query = { timestamp: '1700000000', nonce: 'demo' }
  assert.equal(
    endpoint
      .verifyUrl({ ...query, msg_signature: challenge.msg_signature, echostr: challenge.encoded })
      .toString(),
    challenge.plain,
  )
  const event = endpoint.unwrap({
    query: { ...query, msg_signature: message.msg_signature },
    body: '<xml><Encrypt>' + message.encoded + '</Encrypt></xml>',
  })
  assert.equal(event.type, 'message.text')
  assert.equal(event.data.MsgId, '1234567890987654321')
  assert.equal(pkg.default, pkg.WeCom)
  const calls = []
  const transport = {
    async send(req) {
      calls.push(req.path)
      switch (req.path) {
        case '/cgi-bin/gettoken':
          return Response.json({ access_token: 'test', expires_in: 7200 })
        case '/cgi-bin/user/get':
          if (req.query.userid === 'expired') return Response.json({ errcode: 42001 })
          if (req.query.userid === 'slow')
            return new Response(
              new ReadableStream({
                start(controller) {
                  req.signal.addEventListener('abort', () => controller.error(req.signal.reason), {
                    once: true,
                  })
                },
              }),
            )
          return new Response('{"userid":"usr","extended_id":9223372036854775807}')
        case '/cgi-bin/media/upload':
          return Response.json({ media_id: 'abc' })
        case '/cgi-bin/media/get':
          return new Response('example')
        default:
          return Response.json({ errcode: 0 })
      }
    },
  }
  const client = new pkg.WeCom({ corpId: 'demo', corpSecret: 'sample', transport })
  const { userid, extended_id } = await client.user.get({ userid: 'usr' })
  assert.equal(extended_id, '9223372036854775807')
  const text = {
    agentid: 1,
    msgtype: 'text',
    touser: userid,
    text: { content: 'example' },
  }
  const result = await client.message.send(text)
  assert.equal(result.errcode, 0)
  const { media_id } = await client.media.upload({
    type: 'file',
    media: { filename: 'test', data: Buffer.from('example') },
  })
  assert.equal((await client.media.get({ media_id })).toString(), 'example')
  await new pkg.WebhookClient({ key: 'demo', transport }).send({
    msgtype: 'text',
    text: { content: 'example' },
  })
  assert.deepEqual(calls, [
    '/cgi-bin/gettoken',
    '/cgi-bin/user/get',
    '/cgi-bin/message/send',
    '/cgi-bin/media/upload',
    '/cgi-bin/media/get',
    '/cgi-bin/webhook/send',
  ])
  await assert.rejects(
    client.message.send({ agentid: 1, msgtype: 'text', text: { content: 'test' } }),
    pkg.RequestValidationError,
  )
  for (const overrides of [{ agentid: Number.MAX_SAFE_INTEGER + 1 }, { debug: 2 }])
    await assert.rejects(client.message.send({ ...text, ...overrides }), pkg.RequestValidationError)
  await assert.rejects(
    client.request({ method: 'GET', path: '/cgi-bin/example/get', query: { n: Infinity } }),
    pkg.RequestValidationError,
  )
  await assert.rejects(
    client.request({
      method: 'POST',
      path: '/cgi-bin/example/set',
      body: { data: new Uint8Array([1]) },
    }),
    pkg.RequestValidationError,
  )
  assert.equal(calls.length, 6)
  await assert.rejects(client.user.get({ userid: 'expired' }, { maxRetries: 2 }), pkg.APIError)
  assert.equal(calls.length, 7)
  await assert.rejects(client.user.get({ userid: 'slow' }, { timeout: 100 }), pkg.TimeoutError)
  assert.deepEqual(calls.slice(6), ['/cgi-bin/user/get', '/cgi-bin/gettoken', '/cgi-bin/user/get'])
  const custom = client.request({ method: 'GET', path: '/cgi-bin/example/get' })
  assert(custom instanceof pkg.APIPromise)
  assert.equal((await custom.withResponse()).data.errcode, 0)
  assert.deepEqual(calls.slice(9), ['/cgi-bin/example/get'])
}
console.log(process.version, 'ESM and CommonJS installed consumer OK')
