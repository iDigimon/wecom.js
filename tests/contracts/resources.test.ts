import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { readFileSync, readdirSync } from 'node:fs'
import { createHash, createHmac } from 'node:crypto'
import WeCom, {
  APIError,
  BotClient,
  CustomizedClient,
  HardwareClient,
  ProviderClient,
  ThirdPartyClient,
  SheetWebhookClient,
  WebhookClient,
  RequestValidationError,
  PermissionError,
  ConnectionError,
  type Transport,
  type TransportRequest,
} from '../../src/index.js'
import { operations } from '../../src/core/execute.js'
import type { Role } from '../../src/core/operation.js'

function rows<T>(path: string) {
  return readFileSync(new URL(path, import.meta.url), 'utf8')
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s) as T)
}
function fixture<T extends { id: string }>(name: string) {
  return new Map(rows<T>('../fixtures/' + name + '.jsonl').map((r) => [r.id, r]))
}
type Obj = Record<string, unknown>
// 从源契约读取必填项，防止生成的校验函数漏掉字段时反例也被跳过。
const required = new Map<string, string[]>()
for (const file of readdirSync(new URL('../../spec/', import.meta.url))) {
  if (!/^B\d+\.jsonl$/.test(file)) continue
  for (const { id, query, body } of rows<{ id: string; query: Obj; body: Obj }>(
    '../../spec/' + file,
  ))
    required.set(
      id,
      Object.keys({ ...query, ...body }).filter((key) => !key.endsWith('?')),
    )
}
const expected = fixture<{
  id: string
  method: 'GET' | 'POST'
  path: `/cgi-bin/${string}`
  unsupported: Role[]
  roles?: Role[]
  retry: boolean
}>('contracts')
const cases = fixture<{ id: string; input: Obj; query: Obj; body: Obj | null; reply: Obj | null }>(
  'routes',
)
const tokens = new Map(
  operations.filter((o) => o.token).map((o) => [o.path, cases.get(o.id)!.reply]),
)
function client(role: Role, transport: Transport) {
  const opt = { transport, maxRetries: 1 }
  const app = () => new WeCom({ ...opt, corpId: 'corp', corpSecret: 'appsecret' })
  const hw = () =>
    new HardwareClient({ ...opt, modelId: 'model', modelSecret: 'secret', modelTicket: 'ticket' })
  const suite = () =>
    new ThirdPartyClient({
      ...opt,
      suiteId: 'suite-id',
      suiteSecret: 'suite-key',
      suiteTicket: 'ticket',
    })
  switch (role) {
    case 'self-built':
      return app()
    case 'contacts':
      return WeCom.forContactSync({ ...opt, corpId: 'corp', corpSecret: 'appsecret' })
    case 'customized':
      return new CustomizedClient({ ...opt, corpId: 'corp', permanentCode: 'secret' })
    case 'third-party':
      return suite().forCorp({ authCorpId: 'enterprise', permanentCode: 'permanent' })
    case 'suite':
      return suite()
    case 'bot':
      return new BotClient({ ...opt, botId: 'bot', botSecret: 'secret' })
    case 'provider':
      return new ProviderClient({
        ...opt,
        corpId: 'sp',
        providerSecret: 'secret',
        payKey: 'pay-key',
      })
    case 'hardware':
      return hw()
    case 'device':
      return hw().forDevice({ deviceSn: 'sn', deviceSecret: 'secret' })
    case 'downstream':
      return app().forDownstream({ corpId: 'target', agentId: 1 })
    case 'webhook':
      return new WebhookClient({ ...opt, key: 'value' })
    case 'sheet':
      return new SheetWebhookClient({ ...opt, key: 'value' })
  }
}
function resolve(root: unknown, name: string) {
  return name.split('.').reduce<unknown>((node, k) => (node as Obj | undefined)?.[k], root) as
    ((params?: unknown) => Promise<unknown>) | undefined
}
test('all fixture and operation IDs match', () => {
  const ids = operations.map((o) => o.id).sort()
  assert.deepEqual([...expected.keys()].sort(), ids)
  assert.deepEqual([...cases.keys()].sort(), ids)
})
test('resource paths and compatibility aliases respect the same identity limits', async () => {
  let calls = 0
  const transport: Transport = {
    async send() {
      calls++
      assert.fail('unexpected I/O')
    },
  }
  const instances = new Map(
    [...new Set(operations.flatMap((op) => op.roles))].map((r) => [r, client(r, transport)]),
  )
  for (const op of operations) {
    const { roles, method, path } = expected.get(op.id)!
    for (const [role, instance] of instances) {
      const name = op.id + ' ' + role
      const fn = resolve(instance, op.name)
      if ((roles ?? op.roles).includes(role)) {
        assert.equal(typeof fn, 'function', name)
        if (op.legacyName) assert.equal(resolve(instance, op.legacyName), fn, name)
      } else {
        assert.equal(fn, undefined, name)
        if (!roles) continue
        if (op.legacyName) assert.equal(resolve(instance, op.legacyName), undefined, name)
        await assert.rejects(instance.request({ method, path }), PermissionError, name)
      }
    }
  }
  assert.equal(calls, 0)
})

for (const op of operations) {
  test(op.id, async () => {
    const c = expected.get(op.id)!,
      f = cases.get(op.id)!
    const calls: TransportRequest[] = []
    let phase = 'ok'
    const transport: Transport = {
      async send(request) {
        calls.push(request)
        if (request.path !== c.path) return Response.json(tokens.get(request.path))
        if (phase === 'error')
          return Response.json({ errcode: '48002', errmsg: 'denied' }, { status: 403 })
        if (phase === 'offline') throw new Error('disconnected')
        return f.reply === null ? new Response('audio') : Response.json(f.reply)
      },
    }
    const role = op.id === 'user.list_id' ? 'contacts' : op.roles[0]!
    const call = () => resolve(client(role, transport), op.name)!
    for (const denied of c.unsupported)
      assert.equal(resolve(client(denied, transport), op.name), undefined)
    const input = { ...f.input }
    if (op.upload)
      input.media = { filename: 'proof.png', contentType: 'image/png', data: Buffer.from('abcdef') }
    for (const key of required.get(op.id)!) {
      const missing = { ...input }
      delete missing[key]
      await assert.rejects(call()(missing), RequestValidationError)
      await assert.rejects(call()({ ...input, [key]: null }), RequestValidationError)
    }
    assert.equal(calls.length, 0)
    const result = await call()(input)
    const request = calls.at(-1)!
    assert.equal(request.path, c.path)
    assert.equal(request.method, c.method)
    assert.deepEqual(request.query, f.query)
    assert.equal(calls.filter((r) => r.path === c.path).length, 1)
    if (!op.credential) assert.equal(calls.length, 1)
    if (op.upload) {
      const content = await new Response(request.data).text()
      assert.match(content, /filename="proof.png"; filelength=6/)
      assert.ok(content.includes('\r\n\r\nabcdef\r\n'))
    } else if (op.id === 'ai_bot.get_token') {
      const { nonce, time } = request.json!
      const signature = createHash('sha256').update(`secretbot${time}${nonce}`).digest('hex')
      assert.deepEqual(request.json, { time, nonce, bot_id: 'bot', signature })
    } else if (op.id === 'pay_tool.open_order') {
      // This fixture supplies a fixed timestamp and nonce, including a nested product list.
      assert.deepEqual(request.json, f.body)
    } else if (op.signed) {
      const { sig, ts, nonce_str, ...values } = request.json!
      const { sig: _s, ts: _t, nonce_str: _n, ...body } = f.body!
      assert.deepEqual(values, body)
      const source = Object.entries({ ...values, ts, nonce_str })
        .map(([k, v]) => k + '=' + String(v))
        .sort()
        .join('&')
      assert.equal(sig, createHmac('sha256', 'pay-key').update(source).digest('base64'))
    } else assert.deepEqual(request.json ?? null, f.body)
    if (op.token)
      assert.equal(
        result,
        Object.values(f.reply!).find((v) => typeof v === 'string'),
      )
    else assert.deepEqual(result, f.reply ?? Buffer.from('audio'))
    for (phase of ['error', 'offline']) {
      calls.length = 0
      await assert.rejects(
        call()(input),
        phase === 'error'
          ? (e: unknown) => e instanceof APIError && e.errcode === 48002 && e.status === 403
          : ConnectionError,
      )
      assert.equal(
        calls.filter((r) => r.path === c.path).length,
        phase === 'offline' && c.retry ? 2 : 1,
      )
    }
  })
}
