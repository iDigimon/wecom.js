import WeCom, {
  ThirdPartyClient,
  WebhookClient,
  type UserGetResponse,
  type MessageSendParams,
} from 'wecom.js'
import { Callback } from 'wecom.js/callbacks'
const app = new WeCom({ corpId: 'corp', corpSecret: 'secret' })
const member: UserGetResponse = await app.users.get({ userid: 'id' })
const id: string = member.userid
const text: MessageSendParams = {
  agentid: 1,
  touser: id,
  msgtype: 'text',
  text: { content: 'hello' },
}
await app.messages.send(text, { timeout: 3000 })
// @ts-expect-error Missing recipient
await app.messages.send({ agentid: 1, msgtype: 'text', text: { content: 'text' } })
// @ts-expect-error Incorrect discriminant
await app.messages.send({ agentid: 1, touser: 'x', msgtype: 'image', text: { content: 'x' } })
// @ts-expect-error Invalid payload for the selected type
await app.messages.send({ ...text, image: { media_id: 'media' } })
// @ts-expect-error Object spelling must follow protocol
await app.users.get({ userId: 'id' })
// @ts-expect-error Invalid argument type
await app.users.get({ userid: 1 })
// @ts-expect-error No token override
await app.users.get({ userid: 'x', access_token: 'x' })
// @ts-expect-error Incomplete explicit credentials
new WeCom({ corpId: 'corp' })
// @ts-expect-error Directories require a different credential
app.users.listIds()
const sync = WeCom.forContactSync({ corpId: 'c', corpSecret: 's' })
for await (const item of sync.users.listIds()) {
  const userid: string = item.userid
  void userid
  // @ts-expect-error Third-party identifier not available as a string
  const open: string = item.open_userid
  void open
}
const suite = new ThirdPartyClient({
  suiteId: 'a',
  suiteSecret: 'b',
  suiteTicket: async () => 'ticket',
})
const tenant = suite.forCorp({ authCorpId: 'corp', permanentCode: 'code' })
for await (const row of tenant.users.listIds()) {
  const open: string = row.open_userid
  void open
  // @ts-expect-error Third-party users do not carry a plain userid
  void row.userid
}
// @ts-expect-error Unbound suite
suite.users.get({ userid: 'x' })
// @ts-expect-error Explicitly forbidden identity
tenant.auth.getDownstreamAccessToken({ corpid: 'x', agentid: 1 })
// @ts-expect-error Mobile and email both missing
app.users.create({ userid: 'x', name: 'x' })
// @ts-expect-error Specifying both room selectors is illegal
app.meetings.rooms.call({ meetingid: 'm', meeting_room_id: 'r', mra_address: 'x' })
const hook = new WebhookClient({ key: 'key' })
// @ts-expect-error File uploads need a ticket or both parent identifiers
app.drive.fileUpload({ file_name: 'sample', file_base64_content: 'dGVzdA==' })
// @ts-expect-error Time window must be complete for request type 2
app.docs.getFormStatistic({ repeated_id: 'task', req_type: 2, start_time: 0 })
// @ts-expect-error Product albums only accept images
app.media.uploadAttachment({
  media_type: 'video',
  attachment_type: 2,
  media: { filename: 'sample', data: Buffer.alloc(6) },
})
// @ts-expect-error Conditional process is missing
app.oa.applyEvent({
  creator_userid: 'usr',
  template_id: 'id',
  apply_data: { contents: [] },
  summary_list: [],
})
// @ts-expect-error Credentials are required to check a specific member
app.users.checkMemberAuth()
hook.send({ msgtype: 'markdown_v2', markdown_v2: { content: 'hi' } })
// @ts-expect-error Webhooks do not accept an agent
hook.send({ msgtype: 'text', agentid: 1, text: { content: 'x' } })
const cb = Callback.forCorp({ corpId: 'x', token: 'x', encodingAESKey: 'x' })
cb.on('message.text', (evt) => {
  const value: string = evt.data.Content
  // @ts-expect-error Callback text is not numeric
  const n: number = evt.data.Content
  void n
  return { MsgType: 'text', Content: value }
})
// @ts-expect-error Unknown handler IDs use the catch-all
cb.on('message.something', () => {})
