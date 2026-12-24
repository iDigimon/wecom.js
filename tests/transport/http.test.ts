import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer, type RequestListener } from 'node:http'
import { once } from 'node:events'
import { Readable } from 'node:stream'
import WeCom, {
  APIError,
  HTTPError,
  ResponseValidationError,
  TimeoutError,
  AbortError,
  WebhookClient,
} from '../../src/index.js'
import { RequestsTransport } from '../../src/transport/requests.js'

async function local(
  handler: RequestListener,
  exercise: (transport: RequestsTransport) => Promise<void>,
) {
  const server = createServer(handler).listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = server.address()
  assert.ok(address && typeof address === 'object')
  try {
    await exercise(new RequestsTransport('http://127.0.0.1:' + address.port))
  } finally {
    server.closeAllConnections()
    server.close()
    await once(server, 'close')
  }
}
const auth = { corpId: 'test', corpSecret: 'hidden+&/?' }
test('custom requests encode the query once, preserve JSON and refuse redirects', async () => {
  const calls: { url: URL; body: string }[] = []
  await local(
    async (req, res) => {
      const url = new URL(req.url!, 'http://127.0.0.1')
      let body = ''
      for await (const chunk of req.setEncoding('utf8')) body += chunk
      calls.push({ url, body })
      if (url.pathname === '/cgi-bin/gettoken')
        return res.end('{"access_token":"a+b/&","expires_in":7200}')
      if (url.pathname === '/cgi-bin/example/redirect') {
        res.writeHead(302, { location: '/never' })
        return res.end()
      }
      res.end('{"ok":true}')
    },
    async (transport) => {
      const client = new WeCom({ ...auth, transport })
      const result = await client.request<{ ok: boolean }>({
        method: 'POST',
        path: '/cgi-bin/example/send',
        query: { cursor: '中文+&%20', enabled: false },
        body: { cursor: [0, null, '中文'] },
      })
      assert.equal(result.ok, true)
      await assert.rejects(
        client.request({ method: 'GET', path: '/cgi-bin/example/redirect' }),
        HTTPError,
      )
    },
  )
  assert.equal(calls.length, 3)
  assert.equal(calls[1]!.url.pathname, '/cgi-bin/example/send')
  assert.deepEqual(
    [...calls[1]!.url.searchParams],
    [
      ['cursor', '中文+&%20'],
      ['enabled', 'false'],
      ['access_token', 'a+b/&'],
    ],
  )
  assert.deepEqual(JSON.parse(calls[1]!.body), { cursor: [0, null, '中文'] })
  assert.equal(calls[2]!.body, '')
})

test('real HTTP adapter handles token, member, message, file transfer and webhook in six requests', async () => {
  const calls: { url: URL; body: Buffer; type?: string | undefined }[] = []
  const bytes = Buffer.from([0, 255, 128, 10, 32, 45])
  await local(
    async (req, res) => {
      const parts: Buffer[] = []
      for await (const data of req) parts.push(data)
      const body = Buffer.concat(parts)
      const url = new URL(req.url!, 'http://127.0.0.1')
      calls.push({ url, body, type: req.headers['content-type'] })
      switch (url.pathname) {
        case '/cgi-bin/gettoken':
          res.end(JSON.stringify({ access_token: 'token', expires_in: 3600 }))
          break
        case '/cgi-bin/user/get':
          res.end(JSON.stringify({ userid: url.searchParams.get('userid') }))
          break
        case '/cgi-bin/media/upload':
          res.end('{"media_id":"file"}')
          break
        case '/cgi-bin/media/get':
          res.end(bytes)
          break
        default:
          res.end('{"errcode":0}')
      }
    },
    async (transport) => {
      const c = new WeCom({ ...auth, transport })
      const m = await c.users.get({ userid: 'a+b' })
      assert.equal(m.userid, 'a+b')
      await c.messages.send({
        agentid: 3,
        touser: m.userid,
        msgtype: 'text',
        text: { content: '你好' },
      })
      const r = await c.media.upload({ type: 'file', media: { filename: '数据.dat', data: bytes } })
      assert.deepEqual(await c.media.get({ media_id: r.media_id }), bytes)
      await new WebhookClient({ key: 'hook', transport }).send({
        msgtype: 'text',
        text: { content: 'ready' },
      })
    },
  )
  assert.equal(calls.length, 6)
  assert.deepEqual(Object.fromEntries(calls[0]!.url.searchParams), {
    corpid: 'test',
    corpsecret: auth.corpSecret,
  })
  assert.deepEqual(JSON.parse(calls[2]!.body.toString()), {
    agentid: 3,
    touser: 'a+b',
    msgtype: 'text',
    text: { content: '你好' },
  })
  const file = calls[3]!
  const boundary = file.type?.split('boundary=')[1]
  assert.ok(boundary)
  assert.deepEqual(
    file.body,
    Buffer.concat([
      Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="media"; filename="数据.dat"; filelength=6\r\nContent-Type: application/octet-stream\r\n\r\n`,
      ),
      bytes,
      Buffer.from(`\r\n--${boundary}--\r\n`),
    ]),
  )
  assert.deepEqual(Object.fromEntries(calls[5]!.url.searchParams), { key: 'hook' })
})
test('readable uploads and range downloads preserve bytes and headers', async () => {
  const bytes = Buffer.from('abcdefg')
  const uploads: Buffer[] = []
  await local(
    async (req, res) => {
      if (req.url!.startsWith('/cgi-bin/gettoken'))
        return res.end('{"access_token":"t","expires_in":100}')
      if (req.method === 'POST') {
        const parts = []
        for await (const part of req) parts.push(part)
        uploads.push(Buffer.concat(parts))
        return res.end('{"media_id":"id"}')
      }
      const [start, end] = req.headers.range!.slice(6).split('-').map(Number) as [number, number]
      res.writeHead(206, { 'content-range': `bytes ${start}-${end}/7` })
      res.end(bytes.subarray(start, end + 1))
    },
    async (transport) => {
      const c = new WeCom({ ...auth, transport })
      await c.media.upload({
        type: 'file',
        media: {
          filename: 'test.dat',
          data: Readable.from([bytes.subarray(0, 3), bytes.subarray(3)]),
          size: 7,
        },
      })
      const chunks = []
      for await (const part of c.media.downloadChunks({ media_id: 'id', chunkSize: 3 }))
        chunks.push(part)
      assert.equal(chunks.length, 3)
      assert.deepEqual(Buffer.concat(chunks), bytes)
      const block = await c.media
        .get({ media_id: 'id', range: { start: 1, end: 3 } })
        .withResponse()
      assert.equal(block.response.headers.get('content-range'), 'bytes 1-3/7')
    },
  )
  assert.ok(uploads[0]?.includes(bytes))
})
test('HTTP, business error, redirect and body cancellation with real requests', async () => {
  let redirects = 0
  await local(
    (req, res) => {
      const input = new URL(req.url!, 'http://127.0.0.1').searchParams
      if (req.url!.startsWith('/cgi-bin/gettoken'))
        return res.end('{"access_token":"t","expires_in":100}')
      switch (input.get('userid')) {
        case 'redirect':
          res.writeHead(302, { location: '/never' })
          return res.end()
        case 'denied':
          res.writeHead(403)
          return res.end('{"errcode":48002,"errmsg":"denied"}')
        case 'slow':
          res.writeHead(200)
          res.write('{"userid":')
          return
        case 'headers':
          return
        default:
          redirects++
          res.end()
      }
    },
    async (transport) => {
      const c = new WeCom({ ...auth, transport })
      await assert.rejects(c.users.get({ userid: 'redirect' }), HTTPError)
      assert.equal(redirects, 0)
      await assert.rejects(c.users.get({ userid: 'denied' }), APIError)
      await assert.rejects(c.users.get({ userid: 'slow' }, { timeout: 80 }), TimeoutError)
      await assert.rejects(c.users.get({ userid: 'headers' }, { timeout: 80 }), TimeoutError)
      const a = new AbortController()
      const request = c.users.get({ userid: 'slow' }, { signal: a.signal })
      setTimeout(() => a.abort(), 30)
      await assert.rejects(request, AbortError)
    },
  )
})
test('JSON attachments, error packets and ignored range', async () => {
  const c = new WeCom({
    ...auth,
    transport: {
      async send(r) {
        if (r.path.endsWith('gettoken'))
          return Response.json({ access_token: 't', expires_in: 100 })
        return Response.json(
          { errcode: 40007 },
          {
            headers:
              r.query.media_id === 'attachment'
                ? { 'content-disposition': 'attachment; filename="data.json"' }
                : {},
          },
        )
      },
    },
  })
  assert.equal((await c.media.get({ media_id: 'attachment' })).toString(), '{"errcode":40007}')
  await assert.rejects(c.media.get({ media_id: 'bad' }), APIError)
  await assert.rejects(
    c.media.get({ media_id: 'attachment', range: { start: 0, end: 2 } }),
    ResponseValidationError,
  )
})
