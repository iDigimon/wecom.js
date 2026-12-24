import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import WeCom, {
  WebhookClient,
  RequestValidationError,
  type TransportRequest,
  type MessageSendParams,
  type WebhookSendParams,
} from '../../src/index.js'

function setup() {
  const calls: TransportRequest[] = []
  const transport = {
    async send(request: TransportRequest) {
      calls.push(request)
      return request.path === '/cgi-bin/gettoken'
        ? Response.json({ access_token: 't', expires_in: 7200 })
        : Response.json({ errcode: 0, msgid: 'returned-id' })
    },
  }
  return {
    calls,
    app: new WeCom({ corpId: 'corp', corpSecret: 'secret', transport }),
    hook: new WebhookClient({ key: 'demo', transport }),
  }
}
const to = { agentid: 1, touser: 'usr' }
const url = 'https://example.org/'
const text = { content: 'notification' }
const image = { media_id: 'm' }
const news = { articles: [{ title: 'headline', url }] }
const notice = {
  card_type: 'text_notice',
  card_action: { type: 1, url },
  sub_title_text: 'notification',
} as const
const headline = {
  card_type: 'news_notice',
  main_title: { title: 'title' },
  card_action: { type: 2, appid: 'id' },
  card_image: { url },
} as const
const task = { task_id: 'task1', main_title: { title: 'task' } }
const question = { question_key: 'q1', option_list: [{ id: 'abc', text: 'A' }] }
const submit_button = { text: 'submit', key: 'submit' }
const appMessages: MessageSendParams[] = [
  { ...to, msgtype: 'text', text },
  { ...to, msgtype: 'image', image },
  { ...to, msgtype: 'file', file: image },
  { ...to, msgtype: 'voice', voice: image },
  { ...to, msgtype: 'video', video: { ...image, title: 'video' } },
  { ...to, msgtype: 'markdown', markdown: text },
  { ...to, msgtype: 'news', news },
  {
    ...to,
    msgtype: 'mpnews',
    mpnews: { articles: [{ title: 'title', thumb_media_id: 'm', content: 'text' }] },
  },
  { ...to, msgtype: 'textcard', textcard: { title: 'test', description: 'summary', url } },
  {
    ...to,
    msgtype: 'miniprogram_notice',
    miniprogram_notice: { appid: 'app', title: 'test', emphasis_first_item: false },
  },
  {
    ...to,
    msgtype: 'interactive_taskcard',
    interactive_taskcard: {
      title: 't',
      description: 'd',
      task_id: 't',
      btn: [{ key: 'a', name: 'A' }],
    },
  },
  { ...to, msgtype: 'template_card', template_card: notice },
  { ...to, msgtype: 'template_card', template_card: headline },
  {
    ...to,
    msgtype: 'template_card',
    template_card: {
      ...task,
      card_type: 'button_interaction',
      button_list: [{ text: 'ok', key: 'done' }],
    },
  },
  {
    ...to,
    msgtype: 'template_card',
    template_card: { ...task, card_type: 'vote_interaction', checkbox: question, submit_button },
  },
  {
    ...to,
    msgtype: 'template_card',
    template_card: {
      ...task,
      card_type: 'multiple_interaction',
      select_list: [question],
      submit_button,
    },
  },
]
const hooks: WebhookSendParams[] = [
  { msgtype: 'text', text: { ...text, mentioned_list: ['@all'] } },
  { msgtype: 'markdown', markdown: text },
  { msgtype: 'markdown_v2', markdown_v2: text },
  { msgtype: 'image', image: { base64: 'YWJj', md5: '900150983cd24fb0d6963f7d28e17f72' } },
  { msgtype: 'news', news },
  { msgtype: 'file', file: image },
  { msgtype: 'voice', voice: image },
  { msgtype: 'template_card', template_card: notice },
  { msgtype: 'template_card', template_card: headline },
]
for (const p of appMessages)
  test(
    'application ' + (p.msgtype === 'template_card' ? p.template_card.card_type : p.msgtype),
    async () => {
      const { app, calls } = setup()
      const result = await app.messages.send(p)
      assert.deepEqual(calls[1]?.json, p)
      assert.ok(result.msgid)
      await app.messages.recall({ msgid: result.msgid })
      assert.deepEqual(calls[2]?.json, { msgid: 'returned-id' })
      assert.equal(calls.length, 3)
    },
  )
for (const p of hooks)
  test(
    'webhook ' + (p.msgtype === 'template_card' ? p.template_card.card_type : p.msgtype),
    async () => {
      const { hook, calls } = setup()
      await hook.send(p)
      assert.equal(calls.length, 1)
      assert.deepEqual(calls[0]?.json, p)
    },
  )
test('template conditions, mixed content, recipients and recall fail before I/O', async () => {
  const { app, calls, hook } = setup()
  for (const template_card of [
    { card_type: 'text_notice' },
    { ...notice, card_action: { type: 2 } },
    { ...notice, sub_title_text: '' },
    { ...notice, horizontal_content_list: [{ keyname: 'url', type: 1 }] },
    { ...headline, card_image: undefined },
    { ...task, card_type: 'vote_interaction', checkbox: question },
    { ...task, card_type: 'multiple_interaction', select_list: [], submit_button },
    { ...task, card_type: 'button_interaction', button_list: [{ text: 'send' }] },
  ])
    await assert.rejects(
      app.messages.send({ ...to, msgtype: 'template_card', template_card } as never),
      RequestValidationError,
    )
  await assert.rejects(
    app.messages.send({ ...to, msgtype: 'news', news: { articles: [] } }),
    RequestValidationError,
  )
  await assert.rejects(
    app.messages.send({ ...to, msgtype: 'text', text, touser: 'x||y' }),
    RequestValidationError,
  )
  await assert.rejects(app.messages.recall({ msgid: '' }), RequestValidationError)
  await assert.rejects(hook.send({ msgtype: 'text', text, image } as never), RequestValidationError)
  assert.equal(calls.length, 0)
})
test('upload limits use declared byte length, identity and media type before reading', async () => {
  const { app, calls, hook } = setup()
  const media = { filename: 'large.amr', data: Readable.from([]), size: 2 * 1024 * 1024 + 1 }
  await assert.rejects(app.media.upload({ type: 'voice', media }), RequestValidationError)
  await assert.rejects(hook.uploadMedia({ type: 'voice', media }), RequestValidationError)
  await assert.rejects(
    app.media.upload({ type: 'file', media: { filename: 'tiny', data: Buffer.alloc(5) } }),
    RequestValidationError,
  )
  await assert.rejects(
    app.media.uploadAttachment({ media_type: 'video', attachment_type: 2, media } as never),
    RequestValidationError,
  )
  assert.equal(calls.length, 0)
  assert.equal(media.data.readableDidRead, false)
  media.data.destroy()
})
