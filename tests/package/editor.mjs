import assert from 'node:assert/strict'
import { join } from 'node:path'
import ts from 'typescript'

/**
 * 用有效的消费端代码检查已安装包的类型提示。
 * @param {string} dir
 * @param {'mts' | 'cts'} extension
 */
export function verifyEditor(dir, extension) {
  const file = join(dir, 'editor.' + extension)
  const imports =
    extension === 'mts'
      ? "import * as SDK from 'wecom.js'\nimport * as C from 'wecom.js/callbacks'"
      : "import SDK = require('wecom.js')\nimport C = require('wecom.js/callbacks')"
  let code = `${imports}
const app = new SDK.WeCom()
const call = app.user.get({ userid: 'x' }, { timeout: 500 })
app.request<{ items: string[] }>({ method: 'POST', path: '/cgi-bin/example/list' })
  .then(result => result.items)
call.withResponse().then(({ data }) => data.department)
call.then(member => member.extattr?.attrs?.[0]?.text?.value)
app.weDoc.smartSheet.getRecords({ docid: 'd', sheet_id: 's' }).then(page => page.records?.[0]?.values)
app.message.send({ agentid: 1, touser: 'x', msgtype: 'text', text: { content: 'test' } })
app.users.get({ userid: 'x' })
app.oa.getApprovalDetail({ sp_no: 's' })
const hook = new SDK.WebhookClient({ key: 'key' })
hook.send({ msgtype: 'text', text: { content: 'test' } })
void hook.uploadMedia
const sheet = new SDK.SheetWebhookClient({ key: 'key' })
sheet.sendRecords({ add_records: [{ values: {} }] })
const callback = C.Callback.forCorp({ corpId: 'c', token: 't', encodingAESKey: 'k' })
callback.on('message.text', ({ data }) => ({ MsgType: 'text', Content: data.Content }))
callback.on('event.sys_approval_change', ({ data }) => { void data.ApprovalInfo.SpStatus })
callback.on('event.meeting_change.join_meeting', ({ data: meeting }) => { void meeting.FromUserTmpOpenId })
`
  const options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    types: ['node'],
    strict: true,
    skipLibCheck: true,
  }
  const service = ts.createLanguageService({
    ...ts.sys,
    useCaseSensitiveFileNames: () => ts.sys.useCaseSensitiveFileNames,
    getCompilationSettings: () => options,
    getCurrentDirectory: () => dir,
    getDefaultLibFileName: ts.getDefaultLibFilePath,
    getScriptFileNames: () => [file],
    getScriptVersion: (path) => (path === file ? String(code.length) : '1'),
    getScriptSnapshot(path) {
      const source = path === file ? code : ts.sys.readFile(path)
      if (source !== undefined) return ts.ScriptSnapshot.fromString(source)
    },
  })
  /** @param {string} prefix */
  function position(prefix) {
    const index = code.indexOf(prefix)
    assert.notEqual(index, -1, prefix)
    return index + prefix.length
  }
  /**
   * @param {string} prefix
   * @param {string[]} expected
   * @param {string[]} [excluded]
   */
  function completions(prefix, expected, excluded = []) {
    const list = service.getCompletionsAtPosition(file, position(prefix), {})?.entries ?? []
    const names = new Set(list.map((item) => item.name))
    for (const item of expected) assert(names.has(item), prefix + ' missing ' + item)
    for (const item of excluded) assert(!names.has(item), prefix + ' unexpected ' + item)
  }
  /**
   * @param {string} prefix
   * @param {RegExp} pattern
   */
  function hover(prefix, pattern) {
    const info = service.getQuickInfoAtPosition(file, position(prefix))
    assert.match(ts.displayPartsToString(info?.documentation), pattern, prefix)
  }
  /** @param {string} prefix */
  function migration(prefix) {
    const info = service.getQuickInfoAtPosition(file, position(prefix))
    assert.ok(info, prefix)
    const tag = info.tags?.find((item) => item.name === 'deprecated')
    return ts.displayPartsToString(tag?.text)
  }
  try {
    assert.deepEqual(
      service.getSemanticDiagnostics(file).map((d) => d.messageText),
      [],
    )
    completions(
      'app.',
      ['user', 'message', 'media', 'request', 'externalContact', 'weDrive'],
      ['forCorp'],
    )
    completions("method: 'POST', ", ['path', 'query', 'body'])
    completions('result => result.', ['items'])
    hover('app.request', /自定义|JSON/)
    completions(
      'app.user.',
      ['get', 'list'],
      ['listId', 'create', 'update', 'delete', 'listSelectedTicketUser'],
    )
    completions('user.get({ ', ['userid'], ['userId', 'access_token'])
    completions("userid: 'x' }, { ", ['timeout', 'maxRetries', 'signal'])
    completions('call.', ['withResponse', 'then'])
    completions('=> data.', ['department', 'userid'])
    completions('member.extattr?.attrs?.[0]?.', ['name', 'type', 'text', 'web'])
    completions('page.records?.[0]?.', ['record_id', 'creator_name', 'values'])
    hover('member.', /扩展属性/)
    hover('page.records?.[0]?.', /字段标题/)
    hover('void meeting.', /临时 ID/)
    completions('text: { ', ['content'])
    completions(
      "callback.on('",
      ['message.text', 'event.sys_approval_change', '*'],
      ['event.change_app_admin', 'suite.cancel_auth', 'model.model_ticket'],
    )
    completions('Content: data.', ['Content', 'MsgId'], ['MediaId'])
    completions('data.ApprovalInfo.', ['SpStatus', 'ApplyTime'])
    hover('app.', /通讯录/)
    hover('app.user.', /读取成员/)
    // 在调用处也要能看到旧方法的迁移目标，不能被新方法的签名文档覆盖。
    assert.equal(migration('app.user.'), '')
    assert.match(migration('app.users.'), /\buser\.get\(\)/)
    assert.match(migration('app.oa.'), /oa\.approval\.getApprovalDetail\(\)/)
    assert.match(migration('hook.'), /webhook\.send\(\)/)
    assert.match(migration('void hook.'), /webhook\.uploadMedia\(\)/)
    assert.match(migration('sheet.'), /weDoc\.smartSheet\.upsertByWebhook\(\)/)
    hover('user.get({ ', /成员账号/)
    hover("userid: 'x' }, { ", /毫秒/)
    hover('text: { ', /2048/)
    hover('call.', /复用/)
    const signature = service.getSignatureHelpItems(file, position('app.user.get('), {})
    const params = signature?.items[signature.selectedItemIndex]?.parameters
    assert.deepEqual(
      params?.map((p) => [p.name, p.isOptional]),
      [
        ['params', false],
        ['options', true],
      ],
    )
    // A partial edit must suggest only the replies accepted for this event.
    code = code.replace("MsgType: 'text'", "MsgType: ''")
    completions(
      "MsgType: '",
      ['text', 'image', 'voice', 'video', 'news'],
      ['update_button', 'update_template_card'],
    )
  } finally {
    service.dispose()
  }
}
