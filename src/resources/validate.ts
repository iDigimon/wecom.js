import { z } from 'zod'
import { finiteNumber, json, literals, plainRecord, safeInteger } from '../core/zod.js'
import { validateMessage } from './messages.js'
import type { MessageSendParams, WebhookSendParams } from '../generated/api.js'
import type { Field, Fields, Operation, Role } from '../core/operation.js'
import { RequestValidationError, ResponseValidationError } from '../core/errors.js'
import { rangeHeader, type ByteRange } from '../files/media.js'

const primitives = {
  integer: safeInteger,
  number: finiteNumber,
  string: z.string(),
  null: z.null(),
  boolean: z.boolean(),
  object: plainRecord(json),
  json,
}
function field(spec: Field): z.ZodType {
  if (typeof spec === 'string') return primitives[spec]
  if ('enum' in spec) return literals(spec.enum)
  if ('fields' in spec) return z.object(shape(spec.fields)).catchall(json)
  if ('union' in spec) {
    const [first, second, ...rest] = spec.union.map(field)
    if (!first || !second) throw new Error('Invalid union in operation contract')
    return z.union([first, second, ...rest])
  }
  if ('items' in spec) {
    let v = z.array(field(spec.items))
    if (spec.minItems !== undefined) v = v.min(spec.minItems)
    if (spec.maxItems !== undefined) v = v.max(spec.maxItems)
    return v
  }
  if (spec.type === 'string') {
    let v = z.string()
    if (spec.minLength !== undefined) v = v.min(spec.minLength)
    if (spec.maxLength !== undefined) v = v.max(spec.maxLength)
    if (spec.pattern) v = v.regex(new RegExp(spec.pattern))
    return v
  }
  let v: z.ZodNumber = spec.type === 'integer' ? safeInteger : finiteNumber
  if (spec.minimum !== undefined) v = v.min(spec.minimum)
  if (spec.maximum !== undefined) v = v.max(spec.maximum)
  if (spec.exclusiveMinimum !== undefined) v = v.gt(spec.exclusiveMinimum)
  return v
}
function shape(fields: Fields) {
  const schema: Record<string, z.ZodType> = {}
  for (const [k, v] of Object.entries(fields)) {
    const f = field(v)
    if (k.endsWith('?')) schema[k.slice(0, -1)] = f.optional()
    else schema[k] = f
  }
  return schema
}
type Values = Record<string, unknown>
const statusFields = {
  errcode: z.union([finiteNumber, z.string()]).optional(),
  errmsg: z.string().optional(),
}
const status = z.object(statusFields).passthrough()
const schemas = new WeakMap<Operation, { input: z.ZodType<Values>; output: z.ZodType<Values> }>()
function compile(op: Operation) {
  let schemasForOp = schemas.get(op)
  if (!schemasForOp) {
    const fields = shape({ ...op.query, ...op.body })
    if (op.upload) fields.media = z.custom((v) => !!v && typeof v === 'object')
    if (op.id === 'media.get')
      fields.range = z.strictObject({ start: safeInteger, end: safeInteger }).optional()
    if (op.id === 'user.get')
      fields.userid = z
        .string()
        .min(1)
        .refine((id) => Buffer.byteLength(id) <= 64)
    if (fields.request_data) fields.request_data = json.refine((v) => v !== null)
    const output = shape(op.result)
    if (op.id === 'user.list_id') delete output.dept_user
    schemasForOp = {
      input: z.strictObject(fields),
      output: z.object({ ...output, ...statusFields }).passthrough(),
    }
    schemas.set(op, schemasForOp)
  }
  return schemasForOp
}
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
  if (op.content_key) {
    const type = String(p[op.content_key])
    need(type)
    const spec = op.body[op.content_key]
    if (
      spec &&
      typeof spec === 'object' &&
      'enum' in spec &&
      spec.enum.some((k) => k !== type && p[k] !== undefined)
    )
      bad(op.content_key)
  }
  switch (op.id) {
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
    case 'mini_app_pay.get_bill':
      if (!z.string().date().safeParse(p.bill_date).success) bad('bill_date')
      break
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
export function validateInput(op: Operation, input: unknown, role: Role) {
  try {
    const result = compile(op).input.safeParse(input)
    if (!result.success) throw new RequestValidationError(op.id, paths(result.error))
    const p = result.data
    for (const k in p) if (p[k] === undefined) delete p[k]
    rules(op, p, role)
    return p
  } catch (error) {
    if (error instanceof RequestValidationError) throw error
    throw new RequestValidationError(op.id, ['params'])
  }
}
function paths(err: z.ZodError) {
  return err.issues
    .slice(0, 10)
    .map(
      (i) =>
        i.path
          .filter((x) => typeof x === 'number' || /^[a-zA-Z_]{1,60}$/.test(String(x)))
          .join('.') || 'params',
    )
}
const localMembers = z.array(
  z.object({ userid: z.string(), department: safeInteger }).passthrough(),
)
const openMembers = z.array(
  z.object({ open_userid: z.string(), department: safeInteger }).passthrough(),
)
export function validateResult(op: Operation, data: Values, thirdParty: boolean) {
  const schema = op.id === 'request' ? status : compile(op).output
  const result = schema.safeParse(data)
  if (!result.success) throw new ResponseValidationError(op.id, paths(result.error))
  if (
    op.id === 'user.list_id' &&
    !(thirdParty ? openMembers : localMembers).safeParse(data.dept_user).success
  )
    throw new ResponseValidationError(op.id, ['dept_user'])
  return result.data
}
