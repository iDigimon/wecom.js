import { test } from 'node:test'
import assert from 'node:assert/strict'
import { setTimeout as sleep } from 'node:timers/promises'
import WeCom, {
  APIError,
  AbortError,
  ConfigurationError,
  HTTPError,
  MemoryTokenStore,
  RequestValidationError,
  ResponseValidationError,
  ThirdPartyClient,
  TimeoutError,
  WebhookClient,
  ProviderClient,
  type Transport,
  type TransportRequest,
} from '../../src/index.js'

const auth = { corpId: 'corp', corpSecret: 'sample-secret' }
const member = { userid: 'demo' }
const token = (value = 'cached', expires_in = 7200) =>
  Response.json({ access_token: value, expires_in })
function app(send: Transport['send']) {
  return new WeCom({ ...auth, transport: { send } })
}
test('defaults, env pair and explicit credential isolation', () => {
  const previous = [process.env.WECOM_CORP_ID, process.env.WECOM_CORP_SECRET]
  try {
    delete process.env.WECOM_CORP_ID
    delete process.env.WECOM_CORP_SECRET
    assert.throws(() => new WeCom(), ConfigurationError)
    process.env.WECOM_CORP_ID = 'example'
    process.env.WECOM_CORP_SECRET = 'demo'
    assert.ok(new WeCom().users.get)
    assert.throws(() => new WeCom({ corpId: 'other' } as never), ConfigurationError)
    assert.throws(() => new WeCom({ ...auth, timeout: 0 }), ConfigurationError)
    assert.throws(() => new WebhookClient({ key: '' }), ConfigurationError)
    assert.equal(JSON.stringify(new WeCom(auth)).includes(auth.corpSecret), false)
  } finally {
    for (const [i, k] of ['WECOM_CORP_ID', 'WECOM_CORP_SECRET'].entries()) {
      if (previous[i] === undefined) delete process.env[k]
      else process.env[k] = previous[i]
    }
  }
})
test('invalid input, missing credentials and abort cause zero I/O', async () => {
  let requests = 0
  const send = async () => {
    requests++
    return token()
  }
  const c = app(send)
  for (const p of [
    { agentid: 1, msgtype: 'text', text: { content: 'x' } },
    { agentid: 1, touser: 'user', msgtype: 'image', text: { content: 'x' } },
    { agentid: 1, touser: 'user', msgtype: 'text', text: { content: '字'.repeat(700) } },
    {
      agentid: 1,
      touser: 'user',
      msgtype: 'text',
      text: { content: 'x' },
      file: { media_id: 'x' },
    },
  ])
    await assert.rejects(c.messages.send(p as never), RequestValidationError)
  await assert.rejects(
    c.users.get({ userid: 'x', access_token: 'leak' } as never),
    RequestValidationError,
  )
  await assert.rejects(c.users.get({ userid: '字'.repeat(22) }), RequestValidationError)
  await assert.rejects(c.users.get(member, { signal: AbortSignal.abort('private') }), AbortError)
  const directory = WeCom.forContactSync({ ...auth, transport: { send } })
  await assert.rejects(
    directory.user.create({ name: 'U', userid: 'u' } as never),
    RequestValidationError,
  )
  await assert.rejects(
    c.meetings.rooms.call({ meetingid: 'x', meeting_room_id: 'a', mra_address: 'b' } as never),
    RequestValidationError,
  )
  await assert.rejects(
    c.media.upload({ type: 'file', media: { filename: 'bad\r\nheader', data: Buffer.from('x') } }),
    RequestValidationError,
  )
  const provider = new ProviderClient({ corpId: 'sp', providerSecret: 'key', transport: { send } })
  await assert.rejects(provider.payTool.getOrderDetail({ order_id: '1' }), ConfigurationError)
  assert.equal(requests, 0)
})
test('login, approval, product and order constraints are checked before token acquisition', async () => {
  let calls = 0
  const send = async () => {
    calls++
    return token()
  }
  const c = app(send)
  await assert.rejects(
    c.miniPrograms.jsCodeToSession({ js_code: 'x' } as never),
    RequestValidationError,
  )
  await assert.rejects(
    c.externalContacts.updateProductAlbum({ product_id: 'p', price: 100 } as never),
    RequestValidationError,
  )
  const approval = {
    creator_userid: 'u',
    template_id: 't',
    apply_data: { contents: [] },
    summary_list: [],
  }
  await assert.rejects(c.oa.applyEvent(approval as never), RequestValidationError)
  await assert.rejects(
    c.oa.applyEvent({ ...approval, use_template_approver: 0 } as never),
    RequestValidationError,
  )
  const provider = new ProviderClient({
    corpId: 'p',
    providerSecret: 's',
    payKey: 'k',
    transport: { send },
  })
  const product_list = {
    customized_app: {
      order_type: 0,
      buy_info_list: [{ suiteid: 's', total_price: 100, user_count: 1, duration_days: 30 }],
    },
  }
  for (const input of [
    { business_type: 1, pay_type: 0, product_list },
    { business_type: 2, pay_type: 0, product_list },
    { business_type: 2, pay_type: 1, custom_corpid: 'c', product_list },
    {
      business_type: 1,
      pay_type: 0,
      product_list: {
        third_app: { order_type: 2, buy_info_list: [{ suiteid: 's', edition_id: 'basic' }] },
      },
    },
    { business_type: 3, pay_type: 0, product_list: {} },
    {
      business_type: 1,
      pay_type: 0,
      product_list: { third_app: { order_type: 0, buy_info_list: [] } },
    },
  ])
    await assert.rejects(provider.payTool.openOrder(input as never), RequestValidationError)
  assert.equal(calls, 0)
})

test('typed result fields reject malformed data and preserve permission gaps and extensions', async () => {
  let calls = 0
  const replies = [
    { userid: 'u' },
    { userid: 'u', extattr: { attrs: [{ text: { value: 'label', extra: 42 } }] } },
    { userid: 'u', extattr: { attrs: [{ text: { value: 42 } }] } },
    { created_department_list: [9] },
    { invaliduser: 'u' },
  ]
  const transport: Transport = {
    async send(r) {
      calls++
      return r.path.endsWith('gettoken') ? token() : Response.json(replies.shift())
    },
  }
  const c = new WeCom({ ...auth, transport })
  const directory = WeCom.forContactSync({ ...auth, transport })
  assert.equal((await c.users.get(member)).extattr, undefined)
  const result = await c.users.get(member)
  assert.equal(result.extattr?.attrs?.[0]?.text?.extra, 42)
  await assert.rejects(c.users.get(member), ResponseValidationError)
  await assert.rejects(
    directory.user.create({ userid: 'u', name: 'U', email: 'u@example.org' }),
    ResponseValidationError,
  )
  await assert.rejects(
    c.messages.updateTemplateCard({
      agentid: 1,
      response_code: 'code',
      button: { replace_name: 'OK' },
    }),
    ResponseValidationError,
  )
  assert.equal(calls, 7)
})

test('drive file sizes retain all digits beyond the safe integer range', async () => {
  let calls = 0
  const c = app(async (r) => {
    calls++
    return r.path.endsWith('gettoken')
      ? token()
      : new Response('{"file_list":{"item":[{"file_size":9007199254740993}]}}')
  })
  const files = await c.drive.fileList({
    spaceid: 's',
    fatherid: 'f',
    sort_type: 1,
    start: 0,
    limit: 1,
  })
  assert(!Array.isArray(files.file_list))
  assert.equal(files.file_list?.item?.[0]?.file_size, '9007199254740993')
  assert.equal(calls, 2)
})
test('meeting settings accept either documented mute representation', async () => {
  let calls = 0
  const variants = [true, 0, 1, 2, 'false']
  const c = app(async (r) => {
    calls++
    return r.path.endsWith('gettoken')
      ? token()
      : Response.json({ settings: { enable_enter_mute: variants.shift() } })
  })
  const query = () => c.meetings.getInfo({ meetingid: 'meeting' })
  for (const expected of [true, 0, 1, 2])
    assert.equal((await query()).settings?.enable_enter_mute, expected)
  await assert.rejects(query(), ResponseValidationError)
  assert.equal(calls, 6)
})
test('100 requests coalesce token issuance, cancelling a waiter is independent', async () => {
  let calls = 0,
    reads = 0
  const gate = Promise.withResolvers<void>()
  const c = app(async (r) => {
    if (r.path.endsWith('gettoken')) {
      calls++
      await gate.promise
      return token()
    }
    reads++
    return Response.json(member)
  })
  const stop = new AbortController()
  const pending = c.users.get(member, { signal: stop.signal })
  const others = Array.from({ length: 100 }, () => c.users.get(member))
  await sleep(5)
  stop.abort()
  await assert.rejects(pending, AbortError)
  gate.resolve()
  await Promise.all(others)
  assert.equal(calls, 1)
  assert.equal(reads, 100)
})
test('TTL early refresh, failed refresh recovery, separate app keys', async (t) => {
  let count = 0
  const store = new MemoryTokenStore()
  let time = 1_700_000_000_000
  t.mock.method(Date, 'now', () => time)
  function instance(secret: string) {
    return new WeCom({
      corpId: 'corp',
      corpSecret: secret,
      tokenStore: store,
      transport: {
        async send() {
          count++
          if (count === 3) throw Error('offline')
          return token(String(count), 10)
        },
      },
    })
  }
  const a = instance('a'),
    b = instance('b')
  assert.equal(await a.auth.getAccessToken(), '1')
  assert.equal(await b.auth.getAccessToken(), '2')
  time += 8999
  assert.equal(await instance('a').auth.getAccessToken(), '1')
  time++
  await assert.rejects(a.auth.getAccessToken())
  assert.equal(await a.auth.getAccessToken(), '4')
})
test('late 42001 cannot evict a refreshed credential, failed request never replayed', async () => {
  const held = Promise.withResolvers<Response>()
  const started = Promise.withResolvers<void>()
  let issues = 0,
    visits = 0
  const denied = () => Response.json({ errcode: 42001, errmsg: 'token is expired' })
  const c = app(async (r) => {
    if (r.path.endsWith('gettoken')) return token(String(++issues))
    visits++
    if (visits === 1) {
      started.resolve()
      return held.promise
    }
    return visits === 2 ? denied() : Response.json(member)
  })
  const late = c.users.get(member)
  await started.promise
  await assert.rejects(c.users.get(member, { maxRetries: 2 }), APIError)
  assert.equal(visits, 2)
  await c.users.get(member)
  held.resolve(denied())
  await assert.rejects(late, APIError)
  await c.users.get(member)
  assert.equal(issues, 2)
  assert.equal(visits, 4)
})
test('cross-tenant token chains keep suite credentials shared', async () => {
  const seen: TransportRequest[] = []
  const suite = new ThirdPartyClient({
    suiteId: 'id',
    suiteSecret: 'secret',
    suiteTicket: () => 'recent',
    transport: {
      async send(r) {
        seen.push(r)
        if (r.path.endsWith('get_suite_token'))
          return Response.json({ suite_access_token: 'suite', expires_in: 7200 })
        if (r.path.endsWith('get_corp_token')) return token(String(r.json?.auth_corpid))
        if (r.path.endsWith('list_id'))
          return Response.json({ dept_user: [{ open_userid: 'open', department: 1 }] })
        return Response.json(member)
      },
    },
  })
  const a = suite.forCorp({ authCorpId: 'first', permanentCode: 'secret1' })
  const b = suite.forCorp({ authCorpId: 'second', permanentCode: 'secret2' })
  await Promise.all([a.users.get(member), b.users.get(member)])
  assert.equal(seen.filter((r) => r.path.endsWith('get_suite_token')).length, 1)
  assert.deepEqual(
    seen
      .filter((r) => r.path.endsWith('user/get'))
      .map((r) => r.query.access_token)
      .sort(),
    ['first', 'second'],
  )
  const page = await a.users.listIds()
  assert.equal(page.dept_user[0]?.open_userid, 'open')
})
test('pagination stops on break, handles empty pages and rejects cycles', async () => {
  const cursors: unknown[] = []
  const directory = WeCom.forContactSync({
    ...auth,
    transport: {
      async send(r) {
        if (r.path.endsWith('gettoken')) return token()
        const cursor = r.json?.cursor
        cursors.push(cursor)
        return Response.json({
          dept_user: cursor
            ? []
            : [
                { ...member, department: 1 },
                { ...member, department: 2 },
              ],
          next_cursor: 'next',
        })
      },
    },
  })
  const call = directory.users.listIds({ limit: 2 })
  assert.equal((await call).dept_user.length, 2)
  for await (const item of call) {
    assert.equal(item.department, 1)
    break
  }
  assert.deepEqual(cursors, [undefined])
  const all: number[] = []
  await assert.rejects(async () => {
    for await (const item of directory.users.listIds()) all.push(item.department)
  }, ResponseValidationError)
  assert.deepEqual(all, [1, 2])
  assert.deepEqual(cursors, [undefined, undefined, 'next'])
})
test('withResponse shares execution, retains partial success, sanitizes headers and error details', async () => {
  const requests: TransportRequest[] = []
  const c = app(async (r) => {
    requests.push(r)
    if (r.path.endsWith('gettoken')) return token('sensitive')
    if (r.path.endsWith('user/get'))
      return Response.json(
        { errcode: '40014', errmsg: 'invalid access_token: sensitive' },
        { status: 403 },
      )
    return Response.json(
      { errcode: 0, invaliduser: 'one', future: true },
      { headers: { 'x-secret': 'sensitive' } },
    )
  })
  const call = c.messages.send({
    agentid: 1,
    msgtype: 'text',
    text: { content: 'test' },
    touser: 'one|two',
    debug: 0,
    safe: 0,
  })
  const meta = await call.withResponse()
  assert.equal(await call, meta.data)
  assert.equal(meta.data.future, true)
  assert.equal(meta.data.invaliduser, 'one')
  assert.equal(meta.response.headers.has('x-secret'), false)
  assert.equal(requests.length, 2)
  assert.deepEqual(requests[1]!.query, { access_token: 'sensitive', debug: '0' })
  assert.equal(requests[1]!.json?.safe, 0)
  assert.equal(requests[1]!.json?.debug, undefined)
  await assert.rejects(
    c.users.get(member).withResponse(),
    (e) => e instanceof APIError && e.status === 403 && !JSON.stringify(e).includes('sensitive'),
  )
})
test('deadline includes credential wait, failures are classified, untrusted URLs blocked', async () => {
  await assert.rejects(
    app(async () => {
      await sleep(30)
      return token()
    }).users.get(member, { timeout: 3 }),
    TimeoutError,
  )
  for (const res of [
    new Response('bad'),
    Response.json({ errcode: 0 }),
    Response.json({ userid: 1 }),
  ]) {
    const c = app(async (r) => (r.path.endsWith('gettoken') ? token() : res))
    await assert.rejects(c.users.get(member), ResponseValidationError)
  }
  const c = app(async (r) =>
    r.path.endsWith('gettoken')
      ? token()
      : Response.json({ download_url: 'https://weixin.qq.com.bad.invalid/x' }),
  )
  await assert.rejects(c.drive.fileDownload({ fileid: 'test' }), ResponseValidationError)
  await assert.rejects(
    app(async () => new Response('error', { status: 503 })).users.get(member),
    HTTPError,
  )
})
