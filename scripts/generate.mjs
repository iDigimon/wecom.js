import { callbackTypes } from './callback-types.mjs'
import { fieldDoc, resourceDoc } from './type-docs.mjs'
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = (path) => readFileSync(path, 'utf8')
const rows = (path) =>
  read(path)
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line))
const ops = readdirSync('spec')
  .filter((x) => /^B\d+\.jsonl$/.test(x))
  .sort()
  .flatMap((x) => rows('spec/' + x))
const contracts = rows('tests/fixtures/contracts.jsonl'),
  fixtures = rows('tests/fixtures/routes.jsonl')
const callbacks = rows('spec/callback_contracts.jsonl'),
  replies = rows('spec/callback_replies.jsonl')
const ids = (rows) => rows.map((x) => x.id).sort()
for (const table of [ops, contracts, fixtures, callbacks, replies])
  assert.equal(new Set(ids(table)).size, table.length)
assert.deepEqual(ids(ops), ids(contracts))
assert.deepEqual(ids(ops), ids(fixtures))
assert.deepEqual(ids(callbacks), ids(rows('tests/fixtures/callback_samples.jsonl')))
assert.equal(new Set(ops.map((o) => o.method + ' ' + o.path)).size, ops.length)
const assignments = {
  app: ['self-built', 'customized', 'contacts'],
  corp: ['self-built', 'customized', 'third-party', 'downstream'],
  upstream: ['self-built', 'customized'],
  authorized: ['third-party'],
  contacts: ['contacts', 'third-party'],
  provider: ['provider'],
  suite: ['suite', 'third-party'],
  bot: ['bot'],
  model: ['hardware', 'device'],
  device: ['device'],
  downstream: ['downstream'],
  webhook: ['webhook'],
  sheet: ['sheet'],
}
const clients = {
  'self-built': 'WeCom',
  customized: 'CustomizedClient',
  'third-party': 'AuthorizedClient',
  contacts: 'ContactSyncClient',
  provider: 'ProviderClient',
  suite: 'ThirdPartyClient',
  bot: 'BotClient',
  hardware: 'HardwareClient',
  device: 'DeviceClient',
  downstream: 'DownstreamClient',
  webhook: 'WebhookClient',
  sheet: 'SheetWebhookClient',
}
const upper = (s) => s[0].toUpperCase() + s.slice(1)
function typeName(id) {
  return id.split(/[_.]/).filter(Boolean).map(upper).join('')
}
const typeNames = new Set()
const messageFields = {
  'message.send.news.articles': 'NewsLink',
  'message.send.template_card': 'ApplicationCard',
  'webhook.send.template_card': 'WebhookCard',
}
for (const id of ['message.send', 'webhook.send']) {
  for (const key of ['quote_area', 'card_action', 'image_text_area', 'jump_list'])
    messageFields[id + '.template_card.' + key] = 'CardAction'
  messageFields[id + '.template_card.horizontal_content_list'] = 'CardRow'
}
function field(v, input, path) {
  if (typeof v === 'string')
    return (
      {
        integer: 'number',
        number: 'number',
        json: 'JSONValue',
        string: 'string',
        boolean: 'boolean',
        object: 'Record<string,JSONValue>',
        null: 'null',
      }[v] ?? assert.fail(v)
    )
  if (v.enum) return v.enum.map((x) => JSON.stringify(x)).join(' | ')
  if (v.union) return v.union.map((item) => field(item, input, path)).join(' | ')
  if (v.items) return 'Array<' + field(v.items, input, path) + '>'
  if (v.fields) {
    const shape = format(v.fields, input, path)
    if (!input) return shape + ' & Record<string,unknown>'
    const extra = messageFields[path]
    return shape + ' & Record<string,JSONValue>' + (extra ? ' & ' + extra : '')
  }
  return field(v.type, input, path)
}
function format(fields, input, id) {
  return (
    '{ ' +
    Object.entries(fields)
      .map(([key, v]) => {
        const name = key.replace(/\?$/, '')
        const optional = key.endsWith('?') ? '?' : ''
        const doc = fieldDoc(id, name, v, input)
        const type =
          input && name === 'request_data' && v === 'json'
            ? 'Exclude<JSONValue,null>'
            : field(v, input, id + '.' + name)
        return doc + JSON.stringify(name) + optional + ': ' + type
      })
      .join('; ') +
    ' }'
  ).replaceAll(' \n', '\n')
}
const names = (keys) => keys.map((x) => JSON.stringify(x)).join(' | ')
// Mirror the conditional checks in resources/validate.ts that cannot be expressed by
// the individual field definitions. String lengths and array sizes remain runtime checks.
const constraints = {
  'media.upload_attachment':
    '{ attachment_type: 1; media_type: "image" | "video" } | { attachment_type: 2; media_type: "image" }',
  'we_drive.file_upload': '{ selected_ticket:string } | { spaceid:string; fatherid:string }',
  'pay_tool.get_invoice_list':
    '{ start_time:number; end_time:number } | { start_time?:never; end_time?:never }',
  'pay_tool.open_order':
    '({ business_type:1; product_list:{ third_app:object } } | { business_type:2; custom_corpid:string; product_list:{ customized_app:object } } | { business_type:3; product_list:{ promotion_case:object } }) & ({ pay_type:0|2 } | { pay_type:1; bank_receipt_media_id:string })',
  'we_doc.get_form_statistic':
    '{ req_type:1|3 } | { req_type:2; start_time:number; end_time:number }',
  'oa.apply_event': '{ use_template_approver:1 } | { process:object }',
  'agent.replace_group': '{ reset:true } | { grouplist:unknown[] }',
  'ai_bot.topic.search': '{ permission?:0 } | { permission:1; public_range?:never }',
  'exmail.app.compose_send': '{ to: { emails:string[] } | { userids:string[] } }',
  'hr.get_staff_info': '{ get_all:true } | { fieldids:unknown[] }',
  'open_hw.device.report_printer_job_status':
    '{ status:2 } | { status:1; errcode:number; errmsg:string }',
  'open_hw.device.set_printer_job_trans_result': '{ type?:0 } | { type:1; page:number }',
}
function inputType(o) {
  const all = { ...o.query, ...o.body }
  let type = format(all, true, o.id)
  if (o.content_key) {
    const k = o.content_key,
      variants = all[k].enum
    assert(
      variants.every((v) => all[v + '?']),
      o.id,
    )
    type = 'MessageVariants<' + type + ', ' + JSON.stringify(k) + ', ' + names(variants) + '>'
  }
  if (o.any_of) type = 'AtLeastOne<' + type + ', ' + names(o.any_of) + '>'
  if (o.one_of) type = 'ExactlyOne<' + type + ', ' + names(o.one_of) + '>'
  if (o.id === 'agent.batch_set_workbench_data') {
    const variants = all.data.fields.type.enum
    const choices = variants.map((k) => `{ type:"${k}"; ${k}:object }`)
    type += ' & { data: ' + choices.join(' | ') + ' }'
  }
  if (constraints[o.id]) type += ' & (' + constraints[o.id] + ')'
  if (o.id === 'media.get') type += ' & { range?: ByteRange }'
  if (o.upload) type += ' & {media:Upload}'
  return type
}
let api = `// Generated by pnpm api:generate using the local protocol definitions.
import type { JSONValue, RequestOptions, StatusResponse } from '../core/operation.js'
import type { APIPromise, PagePromise } from '../core/api-promise.js'
import type { Upload, ByteRange, DownloadOptions } from '../files/media.js'
import type { ApplicationCard, CardAction, CardRow, NewsLink, WebhookCard } from '../resources/message-types.js'

type AtLeastOne<T, K extends keyof T> = T & { [P in K]: Required<Pick<T,P>> }[K]
type ExactlyOne<T, K extends keyof T> = T & { [P in K]: Required<Pick<T,P>> & { [Q in Exclude<K,P>]?:never } }[K]
type MessageVariants<T,K extends keyof T,V extends keyof T> = Omit<T,K|V> & {
 [P in V]:Record<K,P> & Required<Pick<T,P>> & { [Q in Exclude<V,P>]?: never }
}[V]

`
const routes = []
let index = `# 企业微信接口索引

[使用说明](README.md) · ${ops.length} 条出站路由 · ${callbacks.length} 个回调分支 · ${replies.length} 种回复

以下是本包的离线契约覆盖。方法列省略实例前缀，点击操作名查看企业微信文档。身份列为 SDK 入口，实际权限由企业微信决定。AuthorizedClient、DeviceClient、DownstreamClient 和 ContactSyncClient 由对应的工厂方法创建。

2026-12-24 复核。官方正文抽查 ${ops.filter((x) => x.evidence === 'official').length} 条，文档存档路径和请求方法匹配 ${ops.filter((x) => x.evidence === 'snapshot').length} 条，仍需参考契约确认请求方法 ${ops.filter((x) => x.evidence === 'reference').length} 条。存档匹配仅表明路径和请求方法一致。各身份的权限、条件字段及实际返回内容须以企业微信为准。均未做真实账号联调。

`
const evidence = { reference: '参考契约', official: '官方抽查', snapshot: '存档匹配' }
let batch
const treeByRole = Object.fromEntries(Object.keys(clients).map((k) => [k, {}]))
for (const o of ops) {
  const {
    batch: b,
    id,
    title,
    condition,
    doc,
    evidence: source,
    matchedDoc,
    role,
    unsupported = [],
    thirdPartyDoc,
    ...route
  } = o
  const expected = contracts.find((c) => c.id === id)
  assert(Object.hasOwn(evidence, source), id)
  assert(Number.isSafeInteger(doc) && doc > 0, id)
  if (matchedDoc) assert(source === 'snapshot' && Number.isSafeInteger(matchedDoc), id)
  assert.deepEqual(
    [o.method, o.path, o.credential, o.tokenKey ?? null, !!o.retry, unsupported],
    [
      expected.method,
      expected.path,
      expected.credential,
      expected.token_param,
      expected.retry,
      expected.unsupported,
    ],
    id,
  )
  assert.equal(expected.host, 'qyapi.weixin.qq.com')
  assert.match(o.path, /^\/cgi-bin\/[A-Za-z0-9_/-]+$/)
  if (o.retry) assert.equal(o.method, 'GET')
  const roles = assignments[role].filter(
    (k) => !unsupported.includes(k === 'downstream' ? 'self-built' : k),
  )
  assert(roles.length > 0, id)
  routes.push({ id, roles, ...route })
  const name = typeName(id)
  assert(!typeNames.has(name), id)
  typeNames.add(name)
  const params = Object.keys({ ...o.query, ...o.body })
  const hasArgs = params.length > 0 || o.upload
  const optional =
    params.every((k) => k.endsWith('?')) &&
    !o.upload &&
    !o.one_of &&
    !o.any_of &&
    id !== 'agent.replace_group'
  const docs = 'https://developer.work.weixin.qq.com/document/path/' + doc
  const summary = title + (condition ? '。' + condition : '')
  const returns = o.token
    ? '令牌字符串，与业务请求共用缓存。'
    : o.page
      ? 'await 读取当前页，for await 按需翻页并逐项返回。'
      : o.binary
        ? id === 'service.get_app_qr_code'
          ? '二维码文件或包含链接的响应对象。'
          : '文件内容（Buffer）。'
        : undefined
  const docText = `/** ${summary} · ${o.method} ${o.path}
 * ${roles.map((k) => clients[k]).join('、')} · ${evidence[source]} · ${o.retry ? '允许显式开启失败重试' : '不自动重试'}
 * @see ${docs}${returns ? '\n * @returns ' + returns : ''}
 * @throws APIError 企业微信拒绝请求。参数错误抛出 RequestValidationError。
 */`
  if (hasArgs) api += `/** ${summary} */\nexport type ${name}Params = ${inputType(o)}\n`
  if (id === 'meeting.create')
    api +=
      '/** 第三方授权企业创建预约会议，须指定日历 ID。 */\nexport type AuthorizedMeetingCreateParams = MeetingCreateParams & { cal_id: string }\n'
  const result = o.token
    ? 'string'
    : o.binary && id !== 'service.get_app_qr_code'
      ? 'Buffer'
      : (o.binary ? 'Buffer | ' : '') + 'StatusResponse & ' + format(o.result, false, id)
  api += `/** ${title}的返回值。 */\nexport type ${name}Response = ${result}\n`
  if (id === 'user.list_id')
    api +=
      '/** 第三方授权企业的成员与部门关系，成员使用 open_userid。 */\nexport type AuthorizedUserListIdResponse = StatusResponse & {dept_user:Array<{open_userid:string;department:number}>; next_cursor?:string}\n'
  for (const r of roles) {
    const parts = o.name.split('.')
    let node = treeByRole[r]
    for (const part of parts.slice(0, -1)) node = node[part] ??= {}
    const method = parts.at(-1)
    assert(!node[method], r + '.' + o.name)
    const type =
      id === 'user.list_id' && r === 'third-party'
        ? 'AuthorizedUserListIdResponse'
        : name + 'Response'
    const returned = o.token
      ? 'Promise<string>'
      : o.page
        ? `PagePromise<${type},NonNullable<${type}['${o.page}']>[number]>`
        : `APIPromise<${type}>`
    const input =
      id === 'meeting.create' && r === 'third-party'
        ? 'AuthorizedMeetingCreateParams'
        : name + 'Params'
    node[method] =
      (thirdPartyDoc && r === 'third-party'
        ? docText.replace(
            docs,
            'https://developer.work.weixin.qq.com/document/path/' + thirdPartyDoc,
          )
        : docText) +
      '\n' +
      method +
      '(' +
      (hasArgs ? 'params' + (optional ? '?' : '') + ': ' + input + ', ' : '') +
      'options?:RequestOptions):' +
      returned
    if (id === 'media.get')
      node.downloadChunks =
        '/** 按字节范围分块下载，使用 for await 逐块读取。 */\ndownloadChunks(params:DownloadOptions, options?:RequestOptions):AsyncGenerator<Buffer, void, unknown>'
  }
  if (batch !== b) {
    batch = b
    index += `\n## ${batch}\n\n| 操作 | 方法 | 接口 | 身份 | 依据 |\n| --- | --- | --- | --- | --- |\n`
  }
  const alt = thirdPartyDoc
    ? ' [第三方](https://developer.work.weixin.qq.com/document/path/' + thirdPartyDoc + ')'
    : ''
  const matched = matchedDoc
    ? `[${evidence[source]}](https://developer.work.weixin.qq.com/document/path/${matchedDoc})`
    : evidence[source]
  index += `| [${title.replaceAll('|', '、')}](${docs})${alt} | \`${o.name}()\` | \`${o.method} ${o.path}\` | ${roles.map((k) => clients[k]).join('、')} | ${matched} |\n`
}
// Identical subtrees across identities share one declaration.
const signatures = new Map()
function render(tree, indent = '') {
  return (
    '{\n' +
    Object.entries(tree)
      .map(
        ([k, v]) =>
          indent +
          '  ' +
          (typeof v === 'string'
            ? v.replaceAll('\n', '\n' + indent + '  ')
            : 'readonly ' + k + ': ' + render(v, indent + '  ')),
      )
      .join('\n') +
    '\n' +
    indent +
    '}'
  )
}
for (const [r, tree] of Object.entries(treeByRole)) {
  const entries = []
  for (const [key, v] of Object.entries(tree)) {
    if (typeof v === 'string') {
      entries.push(v)
      continue
    }
    const sig = render(v)
    if (!signatures.has(sig)) {
      const name = clients[r] + upper(key) + 'Resource'
      signatures.set(sig, name)
      api += 'interface ' + name + ' ' + sig + '\n'
    }
    entries.push(resourceDoc(key) + 'readonly ' + key + ': ' + signatures.get(sig))
  }
  api += 'export interface ' + clients[r] + 'Resources {\n' + entries.join('\n') + '\n}\n'
}
index +=
  '\n## 接收回调与被动回复\n\n| 分支 | 适用身份 | 允许回复 | 依据 |\n| --- | --- | --- | --- |\n'
for (const o of [...callbacks, ...replies])
  index += `| \`${o.id}\` | ${o.roles?.join('、') ?? '被动回复'} | ${o.reply} | ${o.sources.map((d) => '[' + d + '](https://developer.work.weixin.qq.com/document/path/' + d + ')').join(' ')} |\n`

function table(type, source, items) {
  return `// Generated by pnpm api:generate. Edit spec/ instead.
import type { ${type} } from '${source}'
const rows: readonly ${type}[] = [
${items.map((item) => '  ' + JSON.stringify(item)).join(',\n')}
]
export default rows
`
}
const out = {
  'src/generated/callback-fields.ts': callbackTypes(callbacks),
  'API.md': index,
  'src/generated/api.ts': api,
  'src/generated/routes.ts': table('Operation', '../core/operation.js', routes),
  'src/generated/events.ts': table(
    'Contract',
    '../callbacks/events.js',
    callbacks.map(({ id, fields, roles, reply, auth_corp }) => ({
      id,
      fields,
      roles,
      reply,
      auth_corp,
    })),
  ),
}
mkdirSync('src/generated', { recursive: true })
if (process.argv.includes('--check')) {
  const generated = readdirSync('src/generated')
    .map((name) => 'src/generated/' + name)
    .sort()
  assert.deepEqual(
    generated,
    Object.keys(out)
      .filter((path) => path.startsWith('src/generated/'))
      .sort(),
  )
}
for (const [file, text] of Object.entries(out)) {
  if (process.argv.includes('--check'))
    assert.equal(read(file) === text, true, file + ' needs pnpm api:generate')
  else writeFileSync(file, text)
}
console.log(
  `${ops.length} operations, ${callbacks.length} callback types, ${replies.length} replies`,
)
