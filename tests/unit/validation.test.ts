import assert from 'node:assert/strict'
import { test } from 'node:test'
import WeCom, {
  RequestValidationError,
  ResponseValidationError,
  type TransportRequest,
} from '../../src/index.js'
import { CallbackError, type Reply } from '../../src/callbacks/index.js'
import { decodeEvent } from '../../src/callbacks/events.js'
import { renderReply } from '../../src/callbacks/replies.js'

function client(...replies: unknown[]) {
  const calls: TransportRequest[] = []
  const transport = {
    async send(req: TransportRequest) {
      calls.push(req)
      if (req.path === '/cgi-bin/gettoken')
        return Response.json({ access_token: 'token', expires_in: 7200 })
      return Response.json(replies.shift())
    },
  }
  const auth = { corpId: 'corp', corpSecret: 'secret', transport }
  return { app: new WeCom(auth), directory: WeCom.forContactSync(auth), calls }
}

test('input validation limits error paths and runs before authentication', async () => {
  const { app, directory, calls } = client()
  await assert.rejects(
    directory.user.batchDelete({ useridlist: Array(12).fill(false) }),
    (error) => {
      assert.ok(error instanceof RequestValidationError)
      assert.deepEqual(
        error.fields,
        Array.from({ length: 10 }, (_, i) => 'useridlist.' + i),
      )
      return true
    },
  )
  for (const useridlist of [[], Array(201).fill('x')])
    await assert.rejects(directory.user.batchDelete({ useridlist }), RequestValidationError)
  for (const limit of [0, 10001, 1.5, Infinity])
    await assert.rejects(directory.user.listId({ limit }), RequestValidationError)
  for (const bill_date of ['2025-02-29', '2024-02-30', '2024-13-01', '2024-1-01'])
    await assert.rejects(
      app.miniAppPay.getBill({ bill_date, mchid: 'id' }),
      (error) => error instanceof RequestValidationError && error.fields[0] === 'bill_date',
    )
  await assert.rejects(
    app.user.get({ userid: 'x', sensitive: 'private' } as never),
    (error) => error instanceof RequestValidationError && !/sensitive|private/.test(String(error)),
  )
  assert.equal(calls.length, 0)
})

test('nested JSON is checked and copied before awaiting the token', async () => {
  const { app, calls } = client({ response_data: null, extra: { ok: true } })
  const ids = { program_id: 'id', ability_id: 'id' }
  const cycle: Record<string, unknown> = {}
  cycle.self = cycle
  for (const request_data of [
    null,
    [undefined],
    { x: NaN },
    1n,
    new Date(),
    { data: new Uint8Array([1]) },
    cycle,
  ])
    await assert.rejects(
      app.chatData.syncCallProgram({ ...ids, request_data } as never),
      RequestValidationError,
    )
  assert.equal(calls.length, 0)
  const nested = { value: 1 }
  const pending = app.chatData.syncCallProgram({ ...ids, request_data: [nested, nested] })
  nested.value = 2
  assert.deepEqual(await pending, { response_data: null, extra: { ok: true } })
  assert.deepEqual(calls[1]?.json, { ...ids, request_data: [{ value: 1 }, { value: 1 }] })
  assert.equal(calls.length, 2)
})

test('response validation checks nested fields and preserves extensions', async () => {
  const { app, calls } = client(
    { download_url: null, extra: true },
    { userid: 'member', extattr: { attrs: [{ text: { value: false } }] } },
  )
  assert.deepEqual(await app.miniAppPay.getBill({ bill_date: '2024-02-29', mchid: 'id' }), {
    download_url: null,
    extra: true,
  })
  await assert.rejects(
    app.user.get({ userid: 'member' }),
    (error) =>
      error instanceof ResponseValidationError && error.fields[0] === 'extattr.attrs.0.text.value',
  )
  assert.equal(calls.length, 3)
})

const event = {
  ToUserName: 'corp',
  FromUserName: 'member',
  CreateTime: '1700000000',
  MsgType: 'event',
}
const decode = (data: Record<string, unknown>) =>
  decodeEvent('corp', 'corp', 'self-built', { ...event, ...data })

test('callbacks convert XML numbers and reject malformed or unsafe values', () => {
  const location = { Event: 'LOCATION', Latitude: '-1.5e1', Longitude: '+.5', Precision: '1' }
  const { data } = decode({ ...location, Extra: 'kept' })
  assert.equal(data.Latitude, -15)
  assert.equal(data.Longitude, 0.5)
  assert.equal(data.CreateTime, 1700000000)
  assert.equal(data.Extra, 'kept')
  const job = { Event: 'batch_job_result', BatchJob: { JobId: 'id', JobType: '', ErrCode: '-1' } }
  assert.deepEqual(decode(job).data.BatchJob, { ...job.BatchJob, ErrCode: -1 })
  for (const invalid of [
    { ...location, Latitude: '1e500' },
    { ...location, Latitude: '' },
    { ...location, AgentID: '1.1' },
    { ...job, BatchJob: { ...job.BatchJob, ErrCode: '9007199254740992' } },
    { Event: 'future', CreateTime: '-1' },
  ])
    assert.throws(
      () => decode(invalid),
      (error) => error instanceof CallbackError && error.code === 'format',
    )
})

test('reply validation preserves byte limits, strict fields and card constraints', () => {
  const message = decode({ MsgType: 'text', Content: 'hello', MsgId: '1', AgentID: '1' })
  const card = decode({
    Event: 'template_card_event',
    AgentID: '1',
    EventKey: 'key',
    TaskId: 'task',
    CardType: 'button_interaction',
    ResponseCode: 'code',
  })
  const notice = { CardType: 'text_notice', MainTitle: { Title: 'ok' }, CardAction: {} }
  const action = { Key: 'duplicate', Text: 'text' }
  for (const input of [
    { MsgType: 'text', Content: '字'.repeat(683) },
    { MsgType: 'text', Content: 'ok', ToUserName: 'override' },
    { MsgType: 'update_template_card', TemplateCard: { ...notice, CardAction: { Type: 1 } } },
    { MsgType: 'update_template_card', TemplateCard: { ...notice, Source: { DescColor: 4 } } },
    { MsgType: 'update_template_card', TemplateCard: { ...notice, QuoteArea: { Type: Infinity } } },
    {
      MsgType: 'update_template_card',
      TemplateCard: { ...notice, ActionMenu: { ActionList: [action, action] } },
    },
    { MsgType: 'update_template_card', TemplateCard: { ...notice, MainTitle: {} } },
  ])
    assert.throws(
      () => renderReply(input.MsgType === 'text' ? message : card, input as Reply),
      (error) => error instanceof CallbackError && error.code === 'reply',
    )
})
