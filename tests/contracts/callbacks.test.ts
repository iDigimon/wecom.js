import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createCipheriv, createDecipheriv, createHash } from 'node:crypto'
import {
  Callback,
  CallbackError,
  MemoryTicketStore,
  type Reply,
} from '../../src/callbacks/index.js'
import { parse, xml, type Fields } from '../../src/callbacks/codec.js'
import { ThirdPartyClient } from '../../src/index.js'
const key = Buffer.from(Array.from({ length: 32 }, (_, i) => i))
const base = { encodingAESKey: key.toString('base64').slice(0, -1), token: 'demo-token' }
const corp = () => Callback.forCorp({ ...base, corpId: 'corp' })
function read<T>(file: string): T[] {
  return readFileSync(new URL(file, import.meta.url), 'utf8')
    .trim()
    .split('\n')
    .map((s) => JSON.parse(s))
}
const rows = read<{
  id: string
  roles: Array<'self-built' | 'third-party' | 'customized' | 'hardware'>
}>('../../spec/callback_contracts.jsonl')
const samples = new Map(
  read<{ id: string; body: Fields }>('../fixtures/callback_samples.jsonl').map((x) => [
    x.id,
    x.body,
  ]),
)
function envelope(payload: Fields | string, receiver = 'corp', model = false) {
  const bytes =
    typeof payload === 'string'
      ? Buffer.from(payload)
      : model
        ? Buffer.from(JSON.stringify(payload))
        : xml(payload)
  const header = Buffer.alloc(20, 42)
  header.writeUInt32BE(bytes.length, 16)
  const buffer = Buffer.concat([header, bytes, Buffer.from(receiver)])
  const amount = 32 - (buffer.length % 32)
  const cipher = createCipheriv('aes-256-cbc', key, key.subarray(0, 16))
  cipher.setAutoPadding(false)
  const encrypted = Buffer.concat([
    cipher.update(Buffer.concat([buffer, Buffer.alloc(amount, amount)])),
    cipher.final(),
  ]).toString('base64')
  const msg_signature = createHash('sha1')
    .update(['demo-token', '1', 'test', encrypted].sort().join(''))
    .digest('hex')
  const body = model ? JSON.stringify({ encrypt: encrypted }) : xml({ Encrypt: encrypted })
  return { body, query: { msg_signature, nonce: 'test', timestamp: '1' } }
}
function openReply(body: Buffer) {
  const { Encrypt, MsgSignature, TimeStamp, Nonce } = parse(body)
  const signature = createHash('sha1')
    .update(['demo-token', TimeStamp, Nonce, Encrypt].sort().join(''))
    .digest('hex')
  assert.equal(MsgSignature, signature)
  const decipher = createDecipheriv('aes-256-cbc', key, key.subarray(0, 16))
  decipher.setAutoPadding(false)
  const frame = Buffer.concat([
    decipher.update(Buffer.from(String(Encrypt), 'base64')),
    decipher.final(),
  ])
  const end = 20 + frame.readUInt32BE(16)
  assert.equal(frame.subarray(end, -frame.at(-1)!).toString(), 'corp')
  return parse(frame.subarray(20, end))
}
for (const row of rows) {
  test('decode ' + row.id, () => {
    for (const role of row.roles) {
      const model = role === 'hardware',
        suite = row.id.startsWith('suite.')
      const c = model
        ? Callback.forModel({ ...base, modelId: 'model' })
        : suite
          ? Callback.forSuite({
              ...base,
              suiteId: 'suite',
              role: role === 'customized' ? role : 'third-party',
            })
          : Callback.forCorp({ ...base, corpId: 'corp', role })
      const input = envelope(
        samples.get(row.id)!,
        model ? 'model' : suite ? 'suite' : 'corp',
        model,
      )
      const event = c.unwrap(input)
      assert.equal(event.type, row.id)
      if (samples.get(row.id)!.FromUserTmpOpenId !== undefined)
        assert.equal(event.data.FromUserTmpOpenId, 'meeting-member')
    }
  })
}
test('wecom-py URL challenge and XML golden vectors', () => {
  const [check, msg] = JSON.parse(
    readFileSync(new URL('../fixtures/callback-vectors.json', import.meta.url), 'utf8'),
  )
  const query = { timestamp: '1700000000', nonce: 'demo', msg_signature: check.msg_signature }
  assert.equal(
    corp()
      .verifyUrl({ ...query, echostr: check.encoded })
      .toString(),
    check.plain,
  )
  const event = corp().unwrap({
    query: { ...query, msg_signature: msg.msg_signature },
    body: xml({ Encrypt: msg.encoded }),
  })
  assert.equal(event.type, 'message.text')
  assert.equal(event.data.Content, '你好 🌍')
  assert.equal(event.data.MsgId, '1234567890987654321')
})
test('reject bad signature, identities and invalid XML before dispatch', async () => {
  const event = samples.get('message.text')!
  const input = envelope(event)
  const cb = corp().on('message.text', () => assert.fail('unauthenticated dispatch'))
  for (const bad of [
    { ...input, query: { ...input.query, msg_signature: '0'.repeat(40) } },
    envelope(event, 'other'),
    envelope({ ...event, ToUserName: 'other' }),
    envelope({ ...event, Content: '' }),
    envelope({ ...event, MsgType: ['text', 'video'] }),
    envelope('<!DOCTYPE xml [<!ENTITY a "test">]><xml><Content>&a;</Content></xml>'),
    { ...input, body: '<xml>' + '<a>'.repeat(45) },
    { ...input, body: Buffer.alloc(2100000) },
  ])
    await assert.rejects(cb.dispatch(bad), CallbackError)
  const model = Callback.forModel({ ...base, modelId: 'model' })
  assert.throws(
    () => model.unwrap({ ...input, body: '{"encrypt":"abc","encrypt":"def"}' }),
    CallbackError,
  )
})
test('unknown callbacks retain unmodeled data, denied replies fail', async () => {
  const input = envelope({
    ...samples.get('event.active_restored'),
    Event: 'future',
    Extra: 'preserved',
  })
  const evt = corp().unwrap(input)
  assert.equal(evt.type, 'unknown')
  assert.equal(evt.data.Extra, 'preserved')
  await assert.rejects(
    corp()
      .on('*', () => ({ MsgType: 'text', Content: 'bad' }))
      .dispatch(input),
    CallbackError,
  )
})
const replies: Reply[] = [
  { MsgType: 'text', Content: 'hello <xml> & 🌍' },
  { MsgType: 'image', Image: { MediaId: 'media' } },
  { MsgType: 'voice', Voice: { MediaId: 'media' } },
  { MsgType: 'video', Video: { MediaId: 'media', Title: 'sample' } },
  { MsgType: 'news', Articles: [{ Title: 'news', Url: 'https://example.org/' }] },
  { MsgType: 'update_button', Button: { ReplaceName: 'ok' } },
  {
    MsgType: 'update_template_card',
    TemplateCard: {
      CardType: 'text_notice',
      MainTitle: { Title: 'hello' },
      CardAction: { Type: 0 },
    },
  },
  {
    MsgType: 'update_template_card',
    TemplateCard: {
      CardType: 'news_notice',
      CardImage: { Url: 'https://example.org/a' },
      CardAction: { Type: 0 },
    },
  },
  {
    MsgType: 'update_template_card',
    TemplateCard: { CardType: 'button_interaction', ButtonList: [{ Key: 'a', Text: 'yes' }] },
  },
  {
    MsgType: 'update_template_card',
    TemplateCard: {
      CardType: 'vote_interaction',
      CheckBox: { QuestionKey: 'q', OptionList: [{ Id: 'id', Text: 'yes' }] },
      SubmitButton: { Key: 's' },
    },
  },
  {
    MsgType: 'update_template_card',
    TemplateCard: {
      CardType: 'multiple_interaction',
      SelectList: [{ QuestionKey: 'q', OptionList: [{ Id: 'a', Text: 'yes' }] }],
      SubmitButton: { Key: 's' },
    },
  },
]
test('all documented reply types are encrypted and reverse recipients', async () => {
  const actual = replies.map((r) =>
    r.MsgType === 'update_template_card' ? r.MsgType + '.' + r.TemplateCard.CardType : r.MsgType,
  )
  assert.deepEqual(
    actual,
    read<{ id: string }>('../../spec/callback_replies.jsonl').map((r) => r.id),
  )
  for (const reply of replies) {
    const id = reply.MsgType.startsWith('update_') ? 'event.template_card_event' : 'message.text'
    const input = envelope(samples.get(id)!)
    const cb = corp().on(id, () => reply)
    const r = await cb.dispatch(input)
    const body = openReply(r.body)
    assert.equal(body.ToUserName, 'member')
    assert.equal(body.FromUserName, 'corp')
    assert.equal(body.MsgType, reply.MsgType)
    if (reply.MsgType === 'text') assert.equal(body.Content, reply.Content)
    if (reply.MsgType === 'news') assert.equal(body.ArticleCount, '1')
  }
})
test('ticket dispatch updates storage atomically and supplies suite auth', async () => {
  const ticketStore = new MemoryTicketStore()
  const suite = Callback.forSuite({ ...base, suiteId: 'suite', ticketStore })
  const now = Math.floor(Date.now() / 1000)
  const send = (t: number) =>
    suite.dispatch(
      envelope({ ...samples.get('suite.suite_ticket'), TimeStamp: String(t) }, 'suite'),
    )
  assert.equal((await send(now)).ticketUpdate, 'saved')
  assert.equal((await send(now)).ticketUpdate, 'duplicate')
  assert.equal((await send(now - 10)).ticketUpdate, 'stale')
  assert.equal((await send(now + 1)).body.toString(), 'success')
  await assert.rejects(send(now - 2000), CallbackError)
  let actual: unknown
  const client = new ThirdPartyClient({
    suiteId: 'suite',
    suiteSecret: 'secret',
    ticketStore,
    transport: {
      async send(r) {
        actual = r.json?.suite_ticket
        return Response.json({ suite_access_token: 'accepted', expires_in: 3600 })
      },
    },
  })
  assert.equal(await client.auth.getSuiteAccessToken(), 'accepted')
  assert.equal(actual, 'test-ticket')
  const model = Callback.forModel({
    ...base,
    modelId: 'model',
    ticketStore,
    modelAck: Buffer.from('OK'),
  })
  const input = structuredClone(samples.get('model.model_ticket')!)
  const info = input.base_info as Fields
  info.createtime = now
  const r = await model.dispatch(envelope(input, 'model', true))
  assert.equal(r.body.toString(), 'OK')
  assert.equal(ticketStore.get('model', 'model')?.ticket, 'test-ticket')
})
