import assert from 'node:assert/strict'

const quote = JSON.stringify
const predicates = {
  string: "typeof x === 'string'",
  boolean: "typeof x === 'boolean'",
  number: "typeof x === 'number' && Number.isFinite(x)",
  integer: "typeof x === 'number' && Number.isSafeInteger(x)",
  null: 'x === null',
}
const bounds = {
  minLength: 'x.length >= ',
  maxLength: 'x.length <= ',
  minimum: 'x >= ',
  maximum: 'x <= ',
  exclusiveMinimum: 'x > ',
}

function predicate(spec) {
  if (typeof spec === 'string') return predicates[spec]
  if (spec.enum) return spec.enum.map((value) => 'x === ' + quote(value)).join(' || ')
  if (spec.union) {
    const choices = spec.union.map(predicate)
    if (choices.every(Boolean)) return choices.join(' || ')
  }
  if (!spec.type) return
  assert(Object.hasOwn(predicates, spec.type), spec.type)
  const checks = [predicates[spec.type]]
  for (const [key, value] of Object.entries(spec)) {
    if (key === 'type') continue
    if (key === 'pattern') checks.push(new RegExp(value).toString() + '.test(x)')
    else {
      assert(Object.hasOwn(bounds, key) && Number.isFinite(value), key)
      checks.push(bounds[key] + value)
    }
  }
  return checks.join(' && ')
}

// 相同的结构只遍历一次。重复引用父结构时，子字段已经随它一起复用。
function sharedFields(groups) {
  const seen = new Set()
  const shared = new Set()
  function visit(spec) {
    if (typeof spec === 'string') return
    const key = quote(spec)
    if (seen.has(key)) {
      shared.add(key)
      return
    }
    seen.add(key)
    if (spec.fields) Object.values(spec.fields).forEach(visit)
    if (spec.items) visit(spec.items)
    if (spec.union) spec.union.forEach(visit)
  }
  for (const { routes } of groups.values()) {
    for (const { query, body, result } of routes) {
      for (const fields of [query, body, result]) Object.values(fields).forEach(visit)
    }
  }
  return shared
}

export function validators(groups) {
  const shared = sharedFields(groups)
  const readers = new Map()

  // 路由通过 v 引用共享函数，生成共享函数本身时直接使用本地标识符。
  function reader(spec, prefix) {
    if (
      typeof spec === 'string' &&
      ['string', 'number', 'integer', 'boolean', 'json'].includes(spec)
    )
      return prefix + spec
    const key = quote(spec)
    if (!shared.has(key)) return 'x => ' + expression(spec, prefix)
    if (!readers.has(key)) {
      const code = expression(spec, '')
      readers.set(key, { name: 'f' + readers.size, code })
    }
    return prefix + readers.get(key).name
  }
  function expression(spec, prefix) {
    const test = predicate(spec)
    if (test) return `${test} ? x : ${prefix}fail()`
    if (spec === 'json') return prefix + 'json(x)'
    if (spec === 'object') return `${prefix}record(x, ${prefix}json)`
    if (spec.fields) return `${prefix}object(x, ${shape(spec.fields, prefix)}, ${prefix}json)`
    if (spec.items) {
      const limits = []
      if (spec.minItems !== undefined || spec.maxItems !== undefined)
        limits.push(spec.minItems ?? 0)
      if (spec.maxItems !== undefined) limits.push(spec.maxItems)
      assert(limits.every(Number.isSafeInteger))
      const args = ['x', reader(spec.items, prefix), ...limits]
      return `${prefix}list(${args.join(', ')})`
    }
    if (spec.union) {
      const choices = spec.union.filter((s) => s !== 'null')
      const body =
        choices.length === 1
          ? expression(choices[0], prefix)
          : `${prefix}union(x, ${choices.map((s) => reader(s, prefix)).join(', ')})`
      return choices.length === spec.union.length ? body : 'x === null ? null : ' + body
    }
    assert.fail(quote(spec))
  }
  function shape(fields, prefix = 'v.') {
    const calls = Object.entries(fields).map(([name, spec]) => {
      const key = quote(name.replace(/\?$/, ''))
      const fn = name.endsWith('?') ? 'opt' : 'req'
      return `${fn}(${key}, ${reader(spec, prefix)})`
    })
    return '(req, opt) => { ' + calls.join('; ') + ' }'
  }

  function route({ query, body, result, content_key, ...op }) {
    const input = { ...query, ...body }
    const output = { ...result }
    // 成员 ID 字段由调用身份决定，见 validateResult。
    if (op.id === 'user.list_id') delete output.dept_user
    if (content_key) op.content = { key: content_key, variants: body[content_key].enum }
    if (Object.keys(query).length)
      op.query = Object.keys(query).map((key) => key.replace(/\?$/, ''))
    let row = quote(op).slice(0, -1)
    if (Object.keys(input).length) row += ', input: ' + shape(input)
    if (Object.keys(output).length) row += ', result: ' + shape(output)
    return '  ' + row + '}'
  }
  function functions() {
    return [
      "import * as v from '../core/validation.js'",
      'export const { string, integer, boolean, number, object, list, union, record, json, fail } = v',
      ...[...readers.values()].map(
        ({ name, code }) => `export const ${name}: v.Reader = x => ${code}`,
      ),
      '',
    ].join('\n')
  }
  return { route, functions }
}
