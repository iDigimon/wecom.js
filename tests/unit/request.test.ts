import assert from 'node:assert/strict'
import { test } from 'node:test'
import WeCom, {
  AbortError,
  APIError,
  APIPromise,
  BotClient,
  CustomizedClient,
  HardwareClient,
  HTTPError,
  PermissionError,
  ProviderClient,
  RequestValidationError,
  ResponseValidationError,
  SheetWebhookClient,
  ThirdPartyClient,
  TimeoutError,
  WebhookClient,
  type RequestClient,
  type RequestDetails,
  type Transport,
  type TransportRequest,
} from '../../src/index.js'

const auth = { corpId: 'corp', corpSecret: 'secret' }
const get = { method: 'GET', path: '/cgi-bin/example/get' } as const
const post = { method: 'POST', path: '/cgi-bin/example/update' } as const
const token = (access_token: string) => Response.json({ access_token, expires_in: 7200 })

test('custom JSON requests share the token and expose one sanitized response', async () => {
  const calls: TransportRequest[] = []
  const events: RequestDetails[] = []
  const client = new WeCom({
    ...auth,
    onRequest: (event) => events.push(event),
    transport: {
      async send(req) {
        calls.push(req)
        if (req.path === '/cgi-bin/gettoken') return token('private-token')
        return new Response('{"errcode":"0","result":true,"extra":9007199254740993}', {
          headers: { 'content-type': 'application/json', 'x-secret': 'private' },
        })
      },
    },
  })
  const query = { id: 'a+b', page: 0, active: false }
  const body = { id: 42, range: [null, 1], media: { values: [true, '字'] } }
  const call = client.request<{ result: boolean }>({ ...post, query, body })
  assert.ok(call instanceof APIPromise)
  const [data, meta, cached] = await Promise.all([
    call,
    call.withResponse(),
    client.auth.getAccessToken(),
  ])
  assert.equal(cached, 'private-token')
  assert.equal(data, meta.data)
  assert.deepEqual(data, { errcode: '0', result: true, extra: '9007199254740993' })
  assert.equal(meta.response.status, 200)
  assert.equal(meta.response.headers.get('content-type'), 'application/json')
  assert.equal(meta.response.headers.has('x-secret'), false)
  await client.request({ ...get, query })
  await client.request(post)
  assert.deepEqual(
    calls.map((r) => [r.method, r.path]),
    [
      ['GET', '/cgi-bin/gettoken'],
      ['POST', post.path],
      ['GET', get.path],
      ['POST', post.path],
    ],
  )
  for (const req of calls.slice(1, 3)) {
    assert.deepEqual(req.query, {
      id: 'a+b',
      page: '0',
      active: 'false',
      access_token: 'private-token',
    })
  }
  assert.deepEqual(calls[1]!.json, body)
  assert.equal(calls[2]!.json, undefined)
  assert.deepEqual(calls[3]!.json, {})
  assert.deepEqual(
    events.map((e) => e.operation),
    ['cgi_bin.get_token', 'request', 'request', 'request'],
  )
  assert.doesNotMatch(JSON.stringify(events), /private|example|a\+b/)
})

test('custom requests reject invalid routes, credentials and payloads before any I/O', async () => {
  let calls = 0
  const client = new WeCom({
    ...auth,
    transport: {
      async send() {
        calls++
        return token('t')
      },
    },
  })
  const cyclic: Record<string, unknown> = {}
  cyclic.self = cyclic
  for (const path of [
    'https://example.org/cgi-bin/test',
    '//example.org/cgi-bin/test',
    '/outside',
    '/cgi-bin/',
    '/cgi-bin/../test',
    '/cgi-bin/%2e%2e/test',
    '/cgi-bin/foo//test',
    '/cgi-bin/foo\\test',
    '/cgi-bin/foo#fragment',
    '/cgi-bin/foo?access_token=private',
    '/cgi-bin/foo\n',
  ])
    await assert.rejects(client.request({ ...get, path } as never), RequestValidationError)

  for (const input of [
    null,
    {},
    { ...post, method: 'DELETE' },
    { ...post, headers: {} },
    { ...get, retry: true },
    { ...get, body: {} },
    { ...get, query: { limit: NaN } },
    { ...get, query: { id: [1] } },
    { ...get, query: new Uint8Array([1]) },
    { ...post, body: [] },
    { ...post, body: new Uint8Array([1]) },
    { ...post, body: null },
    { ...post, body: { nested: [1n] } },
    { ...post, body: { value: Infinity } },
    { ...post, body: cyclic },
    { ...post, body: { fn: () => {} } },
    { ...post, query: { key: 'private' } },
    { ...post, body: { suite_access_token: 'private' } },
    { ...get, query: { ACCESS_TOKEN: 'private' } },
    { ...post, credential: 'suite' },
    { ...get, path: '/cgi-bin/gettoken' },
    { ...post, path: '/cgi-bin/media/upload' },
    { ...get, path: '/cgi-bin/media/get' },
    { ...post, path: '/cgi-bin/user/get' },
    { ...get, path: '/cgi-bin/user/get' },
    { ...post, path: '/cgi-bin/message/send', body: { debug: 1 } },
    { ...post, path: '/cgi-bin/message/send', query: { agentid: 1 } },
  ])
    await assert.rejects(client.request(input as never), RequestValidationError)
  await assert.rejects(client.request(get, { signal: AbortSignal.abort() }), AbortError)
  await assert.rejects(client.request(get, { retry: true } as never), RequestValidationError)
  await assert.rejects(client.request({ ...post, path: '/cgi-bin/user/list_id' }), PermissionError)
  assert.equal(calls, 0)
})

test('built-in JSON routes keep their input, output and role checks', async () => {
  const calls: TransportRequest[] = []
  const client = new WeCom({
    ...auth,
    transport: {
      async send(req) {
        calls.push(req)
        if (req.path === '/cgi-bin/gettoken') return token('test')
        return Response.json({ errcode: 0 })
      },
    },
  })
  const path = '/cgi-bin/message/send'
  const body = { agentid: 3, touser: 'demo', msgtype: 'text', text: { content: 'test' } }
  await assert.rejects(
    client.request({ method: 'POST', path, body: { ...body, agentid: 0 } }),
    RequestValidationError,
  )
  await client.request({ method: 'POST', path, body, query: { debug: 0 } })
  assert.deepEqual(calls[1]!.query, { debug: '0', access_token: 'test' })
  assert.deepEqual(calls[1]!.json, body)
  await assert.rejects(
    client.request({ method: 'GET', path: '/cgi-bin/user/get', query: { userid: 'u' } }),
    ResponseValidationError,
  )
  assert.equal(calls.length, 3)
})

test('failed custom requests invalidate rejected tokens without replay or implicit retries', async () => {
  const calls: string[] = []
  let issued = 0
  const responses = [
    Response.json({ errcode: '42001', errmsg: 'access_token expired: private' }),
    new Response('busy', { status: 503 }),
    Response.json({ errcode: 'invalid' }),
    Response.json({ errmsg: false }),
    Response.json([]),
    new Response('invalid JSON'),
  ]
  const client = new WeCom({
    ...auth,
    maxRetries: 2,
    transport: {
      async send(req) {
        if (req.path === '/cgi-bin/gettoken') return token(String(++issued))
        calls.push(req.query.access_token!)
        return responses.shift()!
      },
    },
  })
  await assert.rejects(
    client.request(post).withResponse(),
    (e) =>
      e instanceof APIError &&
      e.errcode === 42001 &&
      e.status === 200 &&
      !JSON.stringify(e).includes('private'),
  )
  assert.equal(await client.auth.getAccessToken(), '2')
  await assert.rejects(client.request(get, { maxRetries: 2 }), HTTPError)
  for (let n = 0; n < 4; n++) await assert.rejects(client.request(get), ResponseValidationError)
  assert.equal(issued, 2)
  assert.deepEqual(calls, ['1', '2', '2', '2', '2', '2'])
})

test('custom request deadline includes waiting for a shared token', async () => {
  const pending = Promise.withResolvers<Response>()
  let calls = 0
  const client = new WeCom({
    ...auth,
    transport: {
      async send() {
        calls++
        return pending.promise
      },
    },
  })
  const waiting = client.auth.getAccessToken()
  await assert.rejects(client.request(get, { timeout: 10 }), TimeoutError)
  pending.resolve(token('t'))
  assert.equal(await waiting, 't')
  assert.equal(calls, 1)
})

test('custom routes use the credentials of each bound identity', async () => {
  const calls: TransportRequest[] = []
  const transport: Transport = {
    async send(req) {
      calls.push(req)
      const ttl = { expires_in: 7200 }
      switch (req.path) {
        case '/cgi-bin/gettoken':
          return token('corp')
        case '/cgi-bin/corpgroup/corp/gettoken':
          return token('downstream')
        case '/cgi-bin/service/get_suite_token':
          return Response.json({ ...ttl, suite_access_token: 'suite' })
        case '/cgi-bin/service/get_corp_token':
          return token('authorized')
        case '/cgi-bin/service/get_provider_token':
          return Response.json({ ...ttl, provider_access_token: 'provider' })
        case '/cgi-bin/aibot/get_token':
          return token('bot')
        case '/cgi-bin/openhw/get_model_token':
          return Response.json({ ...ttl, model_access_token: 'model' })
        case '/cgi-bin/openhw/get_device_token':
          return Response.json({ ...ttl, device_access_token: 'device' })
        default:
          return Response.json({ errcode: 0 })
      }
    },
  }
  const app = new WeCom({ ...auth, transport })
  const suite = new ThirdPartyClient({
    suiteId: 's',
    suiteSecret: 'secret',
    suiteTicket: 'ticket',
    transport,
  })
  const hardware = new HardwareClient({
    modelId: 'm',
    modelSecret: 'secret',
    modelTicket: 'ticket',
    transport,
  })
  const cases: [RequestClient, Record<string, string>][] = [
    [app, { access_token: 'corp' }],
    [WeCom.forContactSync({ ...auth, transport }), { access_token: 'corp' }],
    [
      new CustomizedClient({ corpId: 'corp', permanentCode: 'code', transport }),
      { access_token: 'corp' },
    ],
    [app.forDownstream({ corpId: 'c', agentId: 3 }), { access_token: 'downstream' }],
    [suite, { suite_access_token: 'suite' }],
    [suite.forCorp({ authCorpId: 'a', permanentCode: 'code' }), { access_token: 'authorized' }],
    [
      new ProviderClient({ corpId: 'p', providerSecret: 'secret', transport }),
      { provider_access_token: 'provider' },
    ],
    [new BotClient({ botId: 'b', botSecret: 'secret', transport }), { access_token: 'bot' }],
    [hardware, { model_access_token: 'model' }],
    [
      hardware.forDevice({ deviceSn: 'sn', deviceSecret: 'secret' }),
      { device_access_token: 'device' },
    ],
    [new WebhookClient({ key: 'group', transport }), { key: 'group' }],
    [new SheetWebhookClient({ key: 'sheet', transport }), { key: 'sheet' }],
  ]
  for (const [client, query] of cases) {
    await client.request(post)
    assert.deepEqual(calls.at(-1)!.query, query)
  }
  assert.equal(calls.filter((r) => r.path === post.path).length, 12)
  assert.equal(calls.length, 22)
})
