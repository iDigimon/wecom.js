import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inspect } from 'node:util'
import WeCom, {
  APIError,
  HardwareClient,
  ThirdPartyClient,
  ConnectionError,
  ResponseValidationError,
  RequestValidationError,
  type TransportRequest,
} from '../../src/index.js'

const credentials = { corpId: 'issuer', corpSecret: 'private-key' }
const access = (token: string) => Response.json({ access_token: token, expires_in: 7200 })
test('service.auth keeps both authorization API versions and shares the suite token', async () => {
  const calls: TransportRequest[] = []
  const suite = new ThirdPartyClient({
    suiteId: 'id',
    suiteSecret: 'secret',
    suiteTicket: 'ticket',
    transport: {
      async send(request) {
        calls.push(request)
        if (request.path === '/cgi-bin/service/get_suite_token')
          return Response.json({ suite_access_token: 'suite', expires_in: 7200 })
        return Response.json({ errcode: 0 })
      },
    },
  })
  const tenant = suite.forCorp({ authCorpId: 'corp', permanentCode: 'code' })
  assert.equal(suite.service.auth.getPermanentCodeV2, suite.service.v2.getPermanentCode)
  assert.equal(tenant.service.auth.getAuthInfoV2, tenant.service.v2.getAuthInfo)
  assert(!Object.keys(suite.service).includes('v2'))
  await suite.service.auth.getPermanentCode({ auth_code: 'first' })
  await suite.service.auth.getPermanentCodeV2({ auth_code: 'second' })
  await tenant.service.auth.getAuthInfo()
  await tenant.service.auth.getAuthInfoV2()
  assert.deepEqual(
    calls.map((r) => r.path),
    [
      '/cgi-bin/service/get_suite_token',
      '/cgi-bin/service/get_permanent_code',
      '/cgi-bin/service/v2/get_permanent_code',
      '/cgi-bin/service/get_auth_info',
      '/cgi-bin/service/v2/get_auth_info',
    ],
  )
  for (const request of calls.slice(1))
    assert.deepEqual(request.query, { suite_access_token: 'suite' })
  for (const request of calls.slice(3))
    assert.deepEqual(request.json, { auth_corpid: 'corp', permanent_code: 'code' })
})

test('downstream tokens are scoped per enterprise, app and business type', async () => {
  const calls: TransportRequest[] = []
  const app = new WeCom({
    ...credentials,
    transport: {
      async send(req) {
        calls.push(req)
        if (req.path === '/cgi-bin/gettoken') return access('upstream')
        if (req.path === '/cgi-bin/corpgroup/corp/gettoken') {
          const { corpid, agentid, business_type } = req.json!
          return access([corpid, agentid, business_type].join('-'))
        }
        return Response.json({ userid: req.query.access_token })
      },
    },
  })
  const targets = [
    { corpId: 'A', agentId: 1 },
    { corpId: 'A', agentId: 2 },
    { corpId: 'A', agentId: 1, businessType: 1 as const },
    { corpId: 'B', agentId: 1 },
    { corpId: 'A', agentId: 1 },
  ]
  const members = await Promise.all(
    targets.map((x) => app.forDownstream(x).users.get({ userid: 'x' })),
  )
  assert.deepEqual(
    members.map((m) => m.userid),
    ['A-1-0', 'A-2-0', 'A-1-1', 'B-1-0', 'A-1-0'],
  )
  assert.equal(await app.auth.getDownstreamAccessToken({ corpid: 'A', agentid: 1 }), 'A-1-0')
  const issued = calls.filter((c) => c.path.includes('corpgroup'))
  assert.equal(issued.length, 4)
  assert(issued.every((r) => r.query.access_token === 'upstream'))
  assert.equal(calls.length, 10)
})
test('devices share the model token and only the rejected device is refreshed', async () => {
  const issues: string[] = []
  let denied = true
  const hardware = new HardwareClient({
    modelId: 'model',
    modelSecret: 'secret',
    modelTicket: 'ticket',
    transport: {
      async send(r) {
        if (r.path.endsWith('get_model_token')) {
          issues.push('model')
          return Response.json({ model_access_token: 'model', expires_in: 7200 })
        }
        if (r.path.endsWith('get_device_token')) {
          issues.push(r.query.model_access_token + '-' + r.json?.device_sn)
          return Response.json({ device_access_token: r.json?.device_sn, expires_in: 7200 })
        }
        if (r.query.device_access_token === 'a' && denied) {
          denied = false
          return Response.json({ errcode: 42021 })
        }
        return Response.json({ errcode: 0 })
      },
    },
  })
  const a = hardware.forDevice({ deviceSn: 'a', deviceSecret: 'a-key' })
  const b = hardware.forDevice({ deviceSn: 'b', deviceSecret: 'b-key' })
  const report = (dev: typeof a) => dev.hardware.device.reportPrinterStatus({ status: 2 })
  await assert.rejects(report(a), APIError)
  await report(b)
  await report(a)
  await report(b)
  assert.deepEqual(issues, ['model', 'model-a', 'model-b', 'model-a'])
})
test('typed response fields reject unsafe integers, unknown fields preserve decimal text', async () => {
  const app = new WeCom({
    ...credentials,
    transport: {
      async send(r) {
        if (r.path.endsWith('gettoken')) return access('test')
        if (r.path.endsWith('user/get'))
          return new Response('{"userid":"x","extra":{"seq":9007199254740993}}')
        return new Response('{"department":{"id":9007199254740993}}')
      },
    },
  })
  const user = await app.users.get({ userid: 'x' })
  assert.deepEqual(user.extra, { seq: '9007199254740993' })
  await assert.rejects(app.departments.get({ id: 3 }), ResponseValidationError)
})
test('diagnostic hooks and serialized exceptions do not echo transport causes', async () => {
  const logs: unknown[] = []
  const app = new WeCom({
    ...credentials,
    onRequest(event) {
      logs.push(event)
      throw Error('logging failure')
    },
    transport: {
      async send(r) {
        if (r.path.endsWith('gettoken')) return access('hidden-token')
        throw Error('https://example.org/?access_token=hidden-token', {
          cause: new Error(credentials.corpSecret),
        })
      },
    },
  })
  await assert.rejects(app.users.get({ userid: 'private-user' }), (error) => {
    assert(error instanceof ConnectionError)
    assert.doesNotMatch(
      [String(error), inspect(error), JSON.stringify({ error, logs })].join(' '),
      /private-user|private-key|hidden-token|example.org/,
    )
    return true
  })
  assert.equal(logs.length, 2)
})
test('condition checks happen before credential lookup, 503 safe reads retry once', async () => {
  let calls = 0
  const app = new WeCom({
    ...credentials,
    maxRetries: 1,
    transport: {
      async send(req) {
        calls++
        if (req.path.endsWith('gettoken')) return access('t')
        if (calls === 2) return new Response('temporarily unavailable', { status: 503 })
        return Response.json({ userid: 'test' })
      },
    },
  })
  await assert.rejects(
    app.drive.fileUpload({ file_name: 'x', file_base64_content: 'WA==' } as never),
    RequestValidationError,
  )
  await assert.rejects(
    app.docs.getFormStatistic({ repeated_id: 'x', req_type: 2 } as never),
    RequestValidationError,
  )
  await assert.rejects(
    app.users.get({ userid: 'test' }, { timeout: 200, extra: true } as never),
    RequestValidationError,
  )
  assert.equal(calls, 0)
  await app.users.get({ userid: 'test' })
  assert.equal(calls, 3)
})
