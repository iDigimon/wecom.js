import * as v from '../core/validation.js'
import { validateMessage } from './messages.js'
import type { MessageSendParams, WebhookSendParams } from '../generated/api.js'
import type { Operation, Role } from '../core/operation.js'
import { RequestValidationError, ResponseValidationError } from '../core/errors.js'
import { rangeHeader, type ByteRange } from '../files/media.js'

type Values = v.Values
function present(value: unknown) {
  return (
    value !== undefined &&
    value !== null &&
    value !== '' &&
    (!Array.isArray(value) || value.length > 0)
  )
}
function rules(op: Operation, p: Values, role: Role) {
  const bad = (...keys: string[]) => {
    throw new RequestValidationError(op.id, keys)
  }
  const need = (...keys: string[]) => {
    for (const key of keys) if (!present(p[key])) bad(key)
  }
  if (op.any_of && !op.any_of.some((k) => present(p[k]))) bad(...op.any_of)
  if (op.one_of && op.one_of.filter((k) => present(p[k])).length !== 1) bad(...op.one_of)
  if (op.content) {
    const { key, variants } = op.content
    const type = String(p[key])
    need(type)
    if (variants.some((k) => k !== type && p[k] !== undefined)) bad(key)
  }
  if (p.request_data === null) bad('request_data')
  switch (op.id) {
    case 'user.get':
      if (Buffer.byteLength(p.userid as string) > 64) bad('userid')
      break
    case 'media.upload_attachment':
      if (p.attachment_type === 2 && p.media_type !== 'image') bad('media_type', 'attachment_type')
      break
    case 'corp_group.corp.get_token':
      if (Number(p.agentid) < 1) bad('agentid')
      break
    case 'message.send':
      for (const [key, limit] of [
        ['touser', 1000],
        ['toparty', 100],
        ['totag', 100],
      ] as const) {
        const v = p[key]
        if (
          typeof v === 'string' &&
          (!v.trim() || v.split('|').length > limit || v.split('|').some((x) => !x.trim()))
        )
          bad(key)
      }
      if (Number(p.agentid) <= 0) bad('agentid')
      break
    case 'agent.batch_set_workbench_data': {
      const data = p.data as Values
      if (!present(data[String(data.type)])) bad('data')
      break
    }
    case 'agent.replace_group':
      if (p.reset !== true) need('grouplist')
      break
    case 'ai_bot.topic.search':
      if (p.permission === 1 && p.public_range !== undefined) bad('public_range')
      break
    case 'exmail.app.compose_send': {
      const to = p.to as Values
      if (!present(to.emails) && !present(to.userids)) bad('to')
      break
    }
    case 'hr.get_staff_info':
      if (!p.get_all) need('fieldids')
      break
    case 'meeting.create':
      if (role === 'third-party') need('cal_id')
      break
    case 'oa.apply_event':
      if (!p.use_template_approver) need('process')
      break
    case 'open_hw.device.report_printer_job_status':
      if (p.status === 1) need('errcode', 'errmsg')
      break
    case 'open_hw.device.set_printer_job_trans_result':
      if (p.type === 1) need('page')
      break
    case 'pay_tool.get_invoice_list':
      if ((p.start_time === undefined) !== (p.end_time === undefined)) bad('start_time', 'end_time')
      break
    case 'pay_tool.open_order': {
      const product = ['third_app', 'customized_app', 'promotion_case'][Number(p.business_type) - 1]
      if (!product || !present((p.product_list as Values)[product])) bad('product_list')
      if (p.business_type === 2) need('custom_corpid')
      if (p.pay_type === 1) need('bank_receipt_media_id')
      break
    }
    case 'we_doc.get_form_statistic':
      if (p.req_type === 2) need('start_time', 'end_time')
      break
    case 'we_drive.file_upload':
      if (!p.selected_ticket) need('spaceid', 'fatherid')
      break
    case 'user.batch_delete':
      need('useridlist')
      break
    case 'mini_app_pay.get_bill': {
      // 格式由契约校验，往返比较排除 2 月 30 日等无效日期。
      const date = new Date(String(p.bill_date))
      if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== p.bill_date)
        bad('bill_date')
      break
    }
  }
  if (op.id === 'message.send' || op.id === 'webhook.send') {
    validateMessage(op.id, p as MessageSendParams | WebhookSendParams)
    const type = String(p.msgtype)
    if (['text', 'markdown', 'markdown_v2'].includes(type)) {
      const content = (p[type] as Values).content
      if (
        typeof content !== 'string' ||
        !content ||
        Buffer.byteLength(content) > (type === 'text' ? 2048 : 4096)
      )
        bad(type + '.content')
    }
  }
  if (op.id === 'media.get' && p.range !== undefined) rangeHeader(p.range as ByteRange)
}
const range = v.struct({ start: v.integer, end: v.integer })
const localMember = v.struct({ userid: v.string, department: v.integer }, true)
const openMember = v.struct({ open_userid: v.string, department: v.integer }, true)

export function validateInput(op: Operation, input: unknown, role: Role) {
  try {
    const p = v.object(input, (req, opt) => {
      op.input?.(req, opt)
      if (op.upload) req('media', (x) => (x && typeof x === 'object' ? x : v.fail()))
      if (op.id === 'media.get') opt('range', range)
    })
    for (const k in p) if (p[k] === undefined) delete p[k]
    rules(op, p, role)
    return p
  } catch (error) {
    if (error instanceof RequestValidationError) throw error
    throw new RequestValidationError(op.id, paths(error))
  }
}
function paths(error: unknown) {
  return error instanceof v.Invalid ? error.paths.map((path) => path || 'params') : ['params']
}

export function validateResult(op: Operation, data: Values, thirdParty: boolean) {
  try {
    return v.object(
      data,
      (req, opt) => {
        op.result?.(req, opt)
        opt('errcode', (x) => (typeof x === 'string' ? x : v.number(x)))
        opt('errmsg', v.string)
        if (op.id === 'user.list_id') {
          const member: v.Reader = thirdParty ? openMember : localMember
          req('dept_user', (value) => {
            try {
              return v.list(value, member)
            } catch {
              v.fail()
            }
          })
        }
      },
      v.passthrough,
    )
  } catch (error) {
    throw new ResponseValidationError(op.id, paths(error))
  }
}
