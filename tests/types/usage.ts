import WeCom, {
  BotClient,
  CustomizedClient,
  HardwareClient,
  ProviderClient,
  SheetWebhookClient,
  type APIPromise,
  type CustomRequest,
  type RequestClient,
  type StatusResponse,
  type WithResponse,
  ThirdPartyClient,
  WebhookClient,
  type UserGetResponse,
  type MessageSendParams,
} from 'wecom.js'
import { Callback, type EventFor, type ReplyFor } from 'wecom.js/callbacks'
const app = new WeCom({ corpId: 'corp', corpSecret: 'secret' })
interface ExampleResult {
  items: { id: string }[]
}
const requestClient: RequestClient = app
const custom = {
  method: 'POST',
  path: '/cgi-bin/example/list',
  query: { cursor: 'start', limit: 10, detail: false },
  body: { ids: [1, 2], filter: { active: true, value: null } },
} satisfies CustomRequest
const customCall: APIPromise<ExampleResult> = requestClient.request<ExampleResult>(custom, {
  timeout: 1000,
  signal: new AbortController().signal,
})
const customResult: WithResponse<ExampleResult> = await customCall.withResponse()
const itemId: string | undefined = customResult.data.items[0]?.id
const untyped = await app.request({ method: 'GET', path: '/cgi-bin/example/status' })
const status: StatusResponse = untyped
void [itemId, status]
// @ts-expect-error 未指定响应类型的扩展字段为 unknown
untyped.items.map(String)
// @ts-expect-error 自定义请求只能使用企业微信相对路径
app.request({ method: 'GET', path: 'https://example.org/cgi-bin/test' })
// @ts-expect-error 仅支持 GET 和 POST
app.request({ ...custom, method: 'PATCH' })
// @ts-expect-error GET 不接受正文
app.request({ ...custom, method: 'GET' })
// @ts-expect-error 查询参数须为标量
app.request({ ...custom, query: { ids: [1, 2] } })
// @ts-expect-error 正文只能包含 JSON 值
app.request({ ...custom, body: { value: { fn: () => 1 } } })
// @ts-expect-error 访问令牌由客户端注入
app.request({ ...custom, query: { access_token: 'override' } })
// @ts-expect-error 不能在请求中指定 Webhook 凭据
app.request({ ...custom, body: { key: 'override' } })
// @ts-expect-error 禁止为自定义请求自行开启重试
app.request({ ...custom, retry: true })
const member: UserGetResponse = await app.user.get({ userid: 'id' })
const id: string = member.userid
const attribute: string | undefined = member.extattr?.attrs?.[0]?.text?.value
const sync = WeCom.forContactSync({ corpId: 'c', corpSecret: 's' })
const created = await sync.user.create({ userid: 'u', name: 'U', email: 'u@example.org' })
const newDepartment: number | undefined = created.created_department_list?.department_info?.[0]?.id
// @ts-expect-error 新建的部门通过 department_info 返回
created.created_department_list?.map(Number)
const cardUpdate = await app.message.updateTemplateCard({
  agentid: 1,
  response_code: 'code',
  button: { replace_name: '已处理' },
})
const failed: string[] | undefined = cardUpdate.invaliduser
// @ts-expect-error 更新卡片返回账号数组
cardUpdate.invaliduser?.split('|')
const sheet = await app.weDoc.smartSheet.getRecords({ docid: 'd', sheet_id: 's' })
const recordId: string | undefined = sheet.records?.[0]?.record_id
const approval = await app.oa.approval.getApprovalInfo({ starttime: 1, endtime: 2 })
const next: string | undefined = approval.new_next_cursor
const menus = await app.menu.get({ agentid: 1 })
const menuKey: string | undefined = menus.button?.[0]?.sub_button?.[0]?.key
const info = await app.meeting.getInfo({ meetingid: 'meeting' })
const muted: boolean | 0 | 1 | 2 | undefined = info.settings?.enable_enter_mute
const recordings = await app.meeting.record.list({ start_time: 1, end_time: 2 })
const fileId: string | undefined =
  recordings.record_list?.[0]?.record_file_list?.[0]?.record_file_id
void [attribute, newDepartment, failed, recordId, next, menuKey, muted, fileId]
app.miniProgram.jsCodeToSession({ js_code: 'code', grant_type: 'authorization_code' })
// @ts-expect-error 小程序登录必须传入固定授权类型
app.miniProgram.jsCodeToSession({ js_code: 'code' })
// @ts-expect-error 商品描述和价格均必填
app.externalContact.product.updateProductAlbum({ product_id: 'p', price: 100 })
app.externalContact.momentStrategy.create({
  strategy_name: 'team',
  admin_list: ['u'],
  privilege: { send_moment: false },
})
const text: MessageSendParams = {
  agentid: 1,
  touser: id,
  msgtype: 'text',
  text: { content: 'hello' },
}
await app.message.send(text, { timeout: 3000 })
// @ts-expect-error Missing recipient
await app.message.send({ agentid: 1, msgtype: 'text', text: { content: 'text' } })
// @ts-expect-error Incorrect discriminant
await app.message.send({ agentid: 1, touser: 'x', msgtype: 'image', text: { content: 'x' } })
// @ts-expect-error Invalid payload for the selected type
await app.message.send({ ...text, image: { media_id: 'media' } })
// @ts-expect-error Object spelling must follow protocol
await app.user.get({ userId: 'id' })
// @ts-expect-error Invalid argument type
await app.user.get({ userid: 1 })
// @ts-expect-error No token override
await app.user.get({ userid: 'x', access_token: 'x' })
// @ts-expect-error Incomplete explicit credentials
new WeCom({ corpId: 'corp' })
// @ts-expect-error Directories require a different credential
app.user.listId()
for await (const item of sync.user.listId()) {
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
const customized = new CustomizedClient({ corpId: 'c', permanentCode: 'p' })
const write = { userid: 'u', name: 'U', email: 'u@example.org' }
tenant.user.create(write)
sync.users.create(write)
// @ts-expect-error 普通自建应用不能创建成员
app.user.create(write)
// @ts-expect-error 兼容路径也不能以普通自建应用身份写通讯录
app.users.create(write)
// @ts-expect-error 代开发应用不能删除成员
customized.user.delete({ userid: 'u' })
tenant.user.listSelectedTicketUser({ selected_ticket: 't' })
// @ts-expect-error 选人票据仅适用于第三方授权企业
app.user.listSelectedTicketUser({ selected_ticket: 't' })
sync.auth.getTfaInfo({ code: 'c' })
sync.user.tfaSucc({ userid: 'u', tfa_code: 't' })
// @ts-expect-error 第三方应用不能提交二次验证
tenant.user.tfaSucc({ userid: 'u', tfa_code: 't' })
app.oa.meetingRoom.list()
app.kf.knowledge.listGroup()
app.security.network.getServerDomainIp()
// @ts-expect-error 会议室接口仅支持自建应用
tenant.oa.meetingRoom.list()
// @ts-expect-error 代开发应用不能访问客服知识库
customized.kf.knowledge.listGroup()
// @ts-expect-error 代开发应用不能管理可信设备
customized.security.trustDevice.list({ type: 1 })
// @ts-expect-error 企业域名 IP 仅支持自建应用
tenant.security.network.getServerDomainIp()
// @ts-expect-error 代开发应用不能获取自建应用群聊
customized.appChat.get({ chatid: 'c' })
customized.corpGroup.unionIdToPendingId({ unionid: 'u', openid: 'o' })
// @ts-expect-error 必须使用共享的自建应用或代开发应用
tenant.corpGroup.unionIdToPendingId({ unionid: 'u', openid: 'o' })
suite.service.auth.getPermanentCodeV2({ auth_code: 'code' })
tenant.service.auth.getAuthInfoV2()
// @ts-expect-error 查询授权企业信息前须绑定企业
suite.service.auth.getAuthInfoV2()
const oldGet: typeof app.user.get = app.users.get
const oldApproval: typeof app.oa.approval.getApprovalDetail = app.oa.getApprovalDetail
const oldList: typeof tenant.user.listId = tenant.users.listIds
void [oldGet, oldApproval, oldList]
// @ts-expect-error 第三方应用不能获取自建应用群聊
tenant.appChat.get({ chatid: 'c' })
// @ts-expect-error 第三方应用不能调用自定义菜单接口
tenant.menu.get({ agentid: 1 })
for await (const row of tenant.user.listId()) {
  const open: string = row.open_userid
  void open
  // @ts-expect-error Third-party users do not carry a plain userid
  void row.userid
}
// @ts-expect-error Unbound suite
suite.user.get({ userid: 'x' })
// @ts-expect-error Explicitly forbidden identity
tenant.corpGroup.corp.getToken({ corpid: 'x', agentid: 1 })
// @ts-expect-error Mobile and email both missing
sync.user.create({ userid: 'x', name: 'x' })
// @ts-expect-error Specifying both room selectors is illegal
app.meeting.rooms.call({ meetingid: 'm', meeting_room_id: 'r', mra_address: 'x' })
const hook = new WebhookClient({ key: 'key' })
hook.webhook.send({ msgtype: 'text', text: { content: 'ok' } })
new SheetWebhookClient({ key: 'key' }).weDoc.smartSheet.upsertByWebhook({
  add_records: [{ values: { name: 'item' } }],
})
// @ts-expect-error 企业令牌不能替代智能表格的 Webhook key
app.weDoc.smartSheet.upsertByWebhook({ add_records: [{ values: {} }] })
// @ts-expect-error File uploads need a ticket or both parent identifiers
app.weDrive.file.fileUpload({ file_name: 'sample', file_base64_content: 'dGVzdA==' })
// @ts-expect-error Time window must be complete for request type 2
app.weDoc.form.getFormStatistic({ repeated_id: 'task', req_type: 2, start_time: 0 })
// @ts-expect-error Product albums only accept images
app.media.uploadAttachment({
  media_type: 'video',
  attachment_type: 2,
  media: { filename: 'sample', data: Buffer.alloc(6) },
})
// @ts-expect-error Conditional process is missing
app.oa.approval.applyEvent({
  creator_userid: 'usr',
  template_id: 'id',
  use_template_approver: 0,
  apply_data: { contents: [] },
  summary_list: [],
})
const provider = new ProviderClient({ corpId: 'p', providerSecret: 's', payKey: 'k' })
const product = {
  customized_app: {
    order_type: 0 as const,
    buy_info_list: [{ suiteid: 's', total_price: 1, user_count: 1, duration_days: 30 }],
  },
}
provider.payTool.openOrder({
  business_type: 2,
  pay_type: 0,
  custom_corpid: 'c',
  product_list: product,
})
// @ts-expect-error 代开发应用订单需要指定客户企业
provider.payTool.openOrder({ business_type: 2, pay_type: 0, product_list: product })
// @ts-expect-error 普通第三方应用订单需要 third_app
provider.payTool.openOrder({ business_type: 1, pay_type: 0, product_list: product })
// @ts-expect-error 服务商代付必须提供付款凭证
provider.payTool.openOrder({
  business_type: 2,
  pay_type: 1,
  custom_corpid: 'c',
  product_list: product,
})
const renewal = {
  third_app: { order_type: 2 as const, buy_info_list: [{ suiteid: 's', edition_id: 'basic' }] },
}
// @ts-expect-error 续期需要购买时长
provider.payTool.openOrder({ business_type: 1, pay_type: 0, product_list: renewal })
// @ts-expect-error Credentials are required to check a specific member
app.user.checkMemberAuth()
hook.send({ msgtype: 'markdown_v2', markdown_v2: { content: 'hi' } })
// @ts-expect-error Webhooks do not accept an agent
hook.send({ msgtype: 'text', agentid: 1, text: { content: 'x' } })
const cb = Callback.forCorp({ corpId: 'x', token: 'x', encodingAESKey: 'x' })
cb.on('event.meeting_change.join_meeting', ({ data }) => {
  const operator: string | undefined = data.FromUserTmpOpenId
  void operator
})
cb.on('message.text', (evt) => {
  const value: string = evt.data.Content
  // @ts-expect-error Callback text is not numeric
  const n: number = evt.data.Content
  void n
  return { MsgType: 'text', Content: value }
})
// @ts-expect-error Unknown handler IDs use the catch-all
cb.on('message.something', () => {})

// 静态条件与请求前校验一致。可选的筛选条件不能让必填参数也变为可省略。
app.agent.group.replaceGroup({ reset: true })
app.agent.group.replaceGroup({ grouplist: [{ name: 'team' }] })
// @ts-expect-error 未重置分组时必须传入列表
app.agent.group.replaceGroup()
// @ts-expect-error reset 为 false 时不能省略列表
app.agent.group.replaceGroup({ reset: false })
const workbench = { agentid: 1, userid_list: ['u'] }
app.agent.workbench.batchSetWorkbenchData({
  ...workbench,
  data: { type: 'image', image: { url: 'u' } },
})
app.agent.workbench.batchSetWorkbenchData({
  ...workbench,
  // @ts-expect-error data.type 和正文键必须对应
  data: { type: 'image', list: { items: [] } },
})
app.hr.getStaffInfo({ userid: 'u', get_all: true })
app.hr.getStaffInfo({ userid: 'u', fieldids: [{ fieldid: 1 }] })
// @ts-expect-error 未指定 get_all 时不能省略 fieldids
app.hr.getStaffInfo({ userid: 'u' })
app.exmail.app.composeSend({ subject: 's', content: 'c', to: { userids: ['u'] } })
// @ts-expect-error 邮件需要收件人
app.exmail.app.composeSend({ subject: 's', content: 'c', to: {} })
const meeting = { title: 'meeting', admin_userid: 'u' }
app.meeting.create(meeting)
tenant.meeting.create({ ...meeting, cal_id: 'c' })
// @ts-expect-error 授权企业必须指定日历
tenant.meeting.create(meeting)
const bot = new BotClient({ botId: 'b', botSecret: 's' })
bot.aiBot.topic.search({ keyword_list: ['k'], permission: 0, public_range: {} })
// @ts-expect-error permission 为 1 不能同时传 public_range
bot.aiBot.topic.search({ keyword_list: ['k'], permission: 1, public_range: {} })
const device = new HardwareClient({ modelId: 'm', modelSecret: 's', modelTicket: 't' }).forDevice({
  deviceSn: 'd',
  deviceSecret: 's',
})
const printer = device.openHw.printer
printer.reportPrinterJobStatus({ jobid: 'j', status: 1, errcode: 1, errmsg: 'error' })
printer.reportPrinterJobStatus({ jobid: 'j', status: 2 })
// @ts-expect-error 打印失败需要错误码和说明
printer.reportPrinterJobStatus({ jobid: 'j', status: 1 })
const job = { jobid: 'j', setting_version: 1, page_size: 5 }
printer.setPrinterJobTransResult({ ...job, type: 1, page: 1 })
// @ts-expect-error 按页返回时必须指定页码
printer.setPrinterJobTransResult({ ...job, type: 1 })

app.message.send({ ...text, text: { content: 'ok', extra: { value: [0, true, null] } } })
// @ts-expect-error 扩展字段必须能表示为 JSON
app.message.send({ ...text, text: { content: 'ok', extra: () => 1 } })
const to = { agentid: 1, touser: 'u' }
const article = { title: 'title', appid: 'a' }
app.message.send({ ...to, msgtype: 'news', news: { articles: [{ ...article, pagepath: '/' }] } })
// @ts-expect-error 小程序图文缺少 pagepath
app.message.send({ ...to, msgtype: 'news', news: { articles: [article] } })
const notice = { card_type: 'text_notice', sub_title_text: 'ok' } as const
const linked = { ...notice, card_action: { type: 1, url: 'https://example.org' } } as const
hook.send({ msgtype: 'template_card', template_card: linked })
// @ts-expect-error 通知卡片需要点击动作
hook.send({ msgtype: 'template_card', template_card: notice })
const broken = { ...notice, card_action: { type: 2 } } as const
// @ts-expect-error 小程序跳转需要 appid
app.message.send({ ...to, msgtype: 'template_card', template_card: broken })
const task = { card_type: 'button_interaction', task_id: 't', main_title: { title: 't' } } as const
// @ts-expect-error 按钮交互卡片需要 button_list
app.message.send({ ...to, msgtype: 'template_card', template_card: task })
const badButton = { ...task, button_list: [{ text: 'ok' }] }
// @ts-expect-error 非跳转按钮需要 key
app.message.send({ ...to, msgtype: 'template_card', template_card: badButton })

const call = app.user.get({ userid: 'id' })
const response: WithResponse<UserGetResponse> = await call.withResponse()
const extra: unknown = response.data.extension
void extra
// @ts-expect-error 成员姓名可能因权限缺失
const name: string = response.data.name
void name
// @ts-expect-error 令牌方法可能使用缓存，不返回 HTTP 元数据
app.auth.getToken().withResponse()
const stream = new ReadableStream<Uint8Array>()
app.media.upload({ type: 'file', media: { filename: 'doc', data: stream, size: 10 } })
// @ts-expect-error 流上传需要准确字节数
app.media.upload({ type: 'file', media: { filename: 'doc', data: stream } })
const chunk = await app.media.downloadChunks({ media_id: 'm' }).next()
if (!chunk.done) {
  const bytes: Buffer = chunk.value
  void bytes
}

// 仅补全当前端点可接收的事件，按事件类别限制回复。
const base = { token: 'x', encodingAESKey: 'x' }
const suiteCb = Callback.forSuite({ ...base, suiteId: 's' })
const authorizedCb = Callback.forCorp({ ...base, corpId: 'c', role: 'third-party' })
authorizedCb.on('event.change_app_admin', () => {})
// @ts-expect-error 只有第三方企业回调可以收到该事件
cb.on('event.change_app_admin', () => {})
const modelCb = Callback.forModel({ ...base, modelId: 'm' })
const customCb = Callback.forSuite({ ...base, suiteId: 's', role: 'customized' })
// @ts-expect-error 企业回调不接收套件指令
cb.on('suite.batch_job_result', () => {})
// @ts-expect-error 套件指令端点不接收成员消息
suiteCb.on('message.text', () => {})
// @ts-expect-error 此指令仅限第三方套件
customCb.on('suite.batch_job_result', () => {})
// @ts-expect-error 票据在分发前由 SDK 自动写入
suiteCb.on('suite.suite_ticket', () => {})
// @ts-expect-error 型号端点不接收企业事件
modelCb.on('event.active_restored', () => {})
const wrapped = modelCb.unwrap({
  body: '',
  query: { nonce: 'n', timestamp: '1', msg_signature: 's' },
})
if (wrapped.type === 'model.model_ticket') {
  const ticket: string = wrapped.data.event.model_ticket
  void ticket
}
// @ts-expect-error 自建应用不支持个人主体模式
Callback.forCorp({ ...base, corpId: 'c', personal: true })
Callback.forCorp({ ...base, corpId: 'c', role: 'third-party', personal: true })
// @ts-expect-error 个人主体模式不能同时指定 verifyId
Callback.forSuite({ ...base, suiteId: 's', personal: true, verifyId: 'x' })
cb.on('event.sys_approval_change', ({ data }) => {
  const status: number = data.ApprovalInfo.SpStatus
  const time: number | undefined = data.ApprovalInfo.ApplyTime
  void [status, time]
})
suiteCb.on('suite.batch_job_result', async ({ data }) => {
  const job: string = data.BatchJob.JobId
  const code: number | undefined = data.BatchJob.ErrCode
  void [job, code]
})
suiteCb.on('suite.change_school_contact_batch', ({ data }) => {
  const list = Array.isArray(data.ChangeList) ? data.ChangeList : [data.ChangeList]
  const changes: number[] = list.map((change) => change.TimeStamp)
  void changes
})
cb.on('event.template_card_event', () => ({
  MsgType: 'update_button',
  Button: { ReplaceName: 'ok' },
}))
// @ts-expect-error 不允许给普通消息回复卡片更新
cb.on('message.text', () => ({ MsgType: 'update_button', Button: { ReplaceName: 'ok' } }))
// @ts-expect-error 事件不支持被动回复
cb.on('event.active_restored', () => ({ MsgType: 'text', Content: 'hello' }))
// @ts-expect-error 异步处理器同样受回复限制
cb.on('event.template_card_event', async () => ({ MsgType: 'text', Content: 'hi' }))
const reply: ReplyFor<'message.text'> = { MsgType: 'text', Content: 'hello' }
cb.on('message.text', async () => reply)
const news: ReplyFor<'message.text'> = {
  MsgType: 'news',
  Articles: [{ Title: 'title', Url: 'https://example.org' }],
}
void news
// @ts-expect-error 图文回复的每篇文章都需要 Url
const missingUrl: ReplyFor<'message.text'> = { MsgType: 'news', Articles: [{ Title: 'title' }] }
void missingUrl
const cardReply = {
  CardType: 'text_notice',
  CardAction: { Type: 1, Url: 'https://example.org' },
} as const
const cardEvent = 'event.template_card_event'
cb.on(cardEvent, () => ({
  MsgType: 'update_template_card',
  TemplateCard: { ...cardReply, SubTitleText: 'ok', Source: { DescColor: 3 } },
}))
const invalidCard: ReplyFor<typeof cardEvent> = {
  MsgType: 'update_template_card',
  // @ts-expect-error 来源文字颜色只允许 0、1、2、3
  TemplateCard: { ...cardReply, SubTitleText: 'ok', Source: { DescColor: 4 } },
}
void invalidCard
// @ts-expect-error 文字通知卡片需要主标题或副标题
cb.on(cardEvent, () => ({ MsgType: 'update_template_card', TemplateCard: cardReply }))
declare const event: EventFor<'message.text' | 'message.image'>
if (event.type === 'message.image') {
  const media: string = event.data.MediaId
  void media
  // @ts-expect-error 图像事件中未声明的扩展字段是 unknown
  const content: string = event.data.Content
  void content
}

// 未指定具体身份时仍可编写适用于多个接收端的通用处理器。
const receiver: Callback = cb
receiver.on('*', (event) => {
  if (event.type === 'message.text') return { MsgType: 'text', Content: event.data.Content }
  if (event.type === 'unknown') {
    const name: string = event.originalType
    void name
  }
})
