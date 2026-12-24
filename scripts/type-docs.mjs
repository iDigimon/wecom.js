// Labels for property completions, shared by clients with different subsets of methods.
const labels = {
  departments: '部门管理',
  network: '企业微信接口和回调服务器的 IP 段',
  auth: '访问令牌、身份验证和签名票据',
  media: '素材上传和下载',
  messages: '应用消息与模板卡片',
  users: '通讯录成员与授权信息',
  bot: '智能机器人',
  corpGroups: '企业互联与上下游',
  miniPrograms: '小程序登录与会话',
  hardware: '硬件型号与设备',
  service: '第三方应用与服务商',
  sync: '通讯录同步',
  agents: '应用管理与工作台',
  appChats: '应用群聊',
  batches: '批量操作与异步任务',
  contactRules: '通讯录规则',
  corporations: '企业管理与应用审批',
  exports: '通讯录导出',
  idConvert: '标识转换与升级',
  menus: '应用菜单',
  tags: '通讯录标签',
  tickets: '应用签名票据',
  chatData: '会话内容存档专区',
  externalContacts: '客户联系、客户群与客户朋友圈',
  customerService: '微信客服',
  msgAudit: '会话内容存档',
  checkIn: '打卡规则和记录',
  exmail: '企业邮箱',
  health: '健康上报',
  hr: '员工花名册',
  oa: '审批、日程、会议室与假期',
  reports: '上报与网格管理',
  school: '家校通讯录与家校应用',
  todos: '待办事项',
  docData: '文件内容存档',
  docs: '文档、表格和收集表',
  drive: '微盘文件与空间',
  dial: '公费电话',
  liveStreams: '直播',
  meetings: '会议与网络研讨会',
  pstnCc: '语音电话',
  advancedApi: '高级接口订单',
  advancedFeature: '高级功能申请与审批',
  cards: '电子发票',
  externalPay: '对外收款',
  licenses: '接口调用许可',
  miniAppPay: '对外收款账户与账单',
  payTool: '服务商收款订单与发票',
  deviceData: '门禁通行规则',
  hardwareData: '硬件设备参数与打卡数据',
  security: '安全管理与操作日志',
}

export function resourceDoc(name) {
  if (!labels[name]) throw new Error('Missing resource description for ' + name)
  return `/** ${labels[name]}。 */\n`
}

const common = {
  userid: '成员账号（UserID）。',
  open_userid: '第三方应用可见的成员标识。',
  agentid: '应用 ID（AgentId）。',
  media_id: '素材 ID。',
  cursor: '分页游标，续页时传入上次返回的游标。',
  next_cursor: '下一页游标。',
  limit: '每页条数。',
  msgid: '消息 ID。',
  msgtype: '消息类型。',
}
const specific = {
  'user.create': {
    created_department_list: '创建成员时新建的部门，使用 department_info 读取明细。',
  },
  'user.create.created_department_list': { department_info: '新建部门的名称和 ID 列表。' },
  'user.get': {
    name: '成员姓名，受可见范围和权限影响，可能不返回。',
    department: '成员所属部门的 ID 列表，可能不返回。',
    extattr: '成员扩展属性，按属性类型读取文本或网页。',
    external_profile: '对外展示的成员资料。',
  },
  'message.update_template_card': { invaliduser: '更新失败的成员账号列表，逐项处理。' },
  'oa.apply_event': { use_template_approver: '1 使用模板审批人，0 使用 process 指定审批流程。' },
  'oa.get_approval_info': { new_next_cursor: '下一页的 new_cursor，未返回时已读取完毕。' },
  'pay_tool.open_order': {
    business_type: '1 为普通第三方应用，2 为代开发应用，3 为行业解决方案。',
    pay_type: '0 为客户支付，1 为服务商代支付，2 为免支付。',
  },
  'we_doc.smart_sheet.get_records': { records: '本页记录，单元格内容位于每条记录的 values 中。' },
  'we_doc.smart_sheet.get_records.records': {
    values: '以字段标题或字段 ID 为键，取决于 key_type。',
  },
  'we_drive.file_list.file_list.item': {
    file_size: '文件大小，单位为字节。超出安全整数范围时返回字符串。',
  },
  'user.list_id': { dept_user: '成员和部门的对应关系，同一成员可能出现多次。' },
  'message.send': {
    agentid: '发送消息的应用 ID，须为正整数。',
    touser: '成员账号，用 | 分隔，最多 1000 人。`@all` 表示全部成员。',
    toparty: '部门 ID，用 | 分隔，最多 100 个部门。',
    totag: '标签 ID，用 | 分隔，最多 100 个标签。',
    msgid: '消息 ID，撤回消息时传给 messages.recall。',
    invaliduser: '无效的成员账号，请在发送成功后检查。',
    invalidparty: '无效的部门 ID。',
    invalidtag: '无效的标签 ID。',
    unlicenseduser: '未获许可的成员账号。',
    duplicate_check_interval: '重复消息检查的时间间隔，单位为秒。',
  },
  'meeting.create': { cal_id: '日历 ID，第三方授权企业创建预约会议时必填。' },
}

for (const id of ['message.send', 'webhook.send']) {
  specific[id + '.text'] = { content: '文本正文，按 UTF-8 编码最多 2048 字节。' }
  specific[id + '.markdown'] = { content: 'Markdown 正文，按 UTF-8 编码最多 4096 字节。' }
}
specific['webhook.send.markdown_v2'] = specific['webhook.send.markdown']

export function fieldDoc(id, name, field, input) {
  if (input && id === 'user.get' && name === 'userid')
    return '\n/** 成员账号（UserID），非空且不超过 64 字节。 */\n'
  const description = specific[id]?.[name] ?? common[name] ?? ''
  const limits = []
  if (field.minimum !== undefined) limits.push('最小值 ' + field.minimum)
  if (field.maximum !== undefined) limits.push('最大值 ' + field.maximum)
  if (field.exclusiveMinimum !== undefined) limits.push('须大于 ' + field.exclusiveMinimum)
  if (field.minLength !== undefined) limits.push('最短 ' + field.minLength + ' 个字符')
  if (field.maxLength !== undefined) limits.push('最长 ' + field.maxLength + ' 个字符')
  if (field.minItems !== undefined) limits.push('至少 ' + field.minItems + ' 项')
  if (field.maxItems !== undefined) limits.push('至多 ' + field.maxItems + ' 项')
  const doc = description + (limits.length ? limits.join('，') + '。' : '')
  return doc ? `\n/** ${doc} */\n` : ''
}
