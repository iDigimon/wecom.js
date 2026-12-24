export type Values = Record<string, unknown>
export type Reader<T = unknown> = (value: unknown) => T
type Field = (name: string, read: Reader) => void
export type Shape = (required: Field, optional: Field) => void

// 只记录契约中的字段名和数组下标，不把用户提供的键或值带入异常。
export class Invalid {
  constructor(readonly paths: string[] = ['']) {}
}

export function fail(): never {
  throw new Invalid()
}

function collect(paths: string[], key: string | number, error: unknown) {
  if (!(error instanceof Invalid)) throw error
  const prefix = typeof key === 'number' || /^[a-zA-Z_]{1,60}$/.test(key) ? String(key) : ''
  for (const path of error.paths) {
    paths.push(prefix && path ? prefix + '.' + path : prefix || path)
    if (paths.length === 10) throw new Invalid(paths)
  }
}

export const string = (x: unknown) => (typeof x === 'string' ? x : fail())
export const boolean = (x: unknown) => (typeof x === 'boolean' ? x : fail())
export const number = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) ? x : fail())
export const integer = (x: unknown) =>
  typeof x === 'number' && Number.isSafeInteger(x) ? x : fail()
export const passthrough = (x: unknown) => x

export function object(value: unknown, shape: Shape, extra?: Reader): Values {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail()
  const input = value as Values
  const result: Values = {}
  const paths: string[] = []
  function field(name: string, read: Reader, optional = false) {
    const present = Object.hasOwn(input, name)
    const item = present ? input[name] : undefined
    if (optional && item === undefined) {
      if (present) result[name] = undefined
      return
    }
    try {
      result[name] = read(item)
    } catch (error) {
      collect(paths, name, error)
    }
  }
  shape(field, (name, read) => field(name, read, true))
  if (paths.length) throw new Invalid(paths)
  for (const name of Object.keys(input)) {
    if (Object.hasOwn(result, name)) continue
    if (!extra) fail()
    if (name !== '__proto__') result[name] = extra(input[name])
  }
  return result
}

export function list<T>(value: unknown, read: Reader<T>, min = 0, max = Infinity): T[] {
  if (!Array.isArray(value) || value.length < min || value.length > max) fail()
  const result: T[] = []
  const paths: string[] = []
  for (let i = 0; i < value.length; i++) {
    try {
      result.push(read(value[i]))
    } catch (error) {
      collect(paths, i, error)
    }
  }
  if (paths.length) throw new Invalid(paths)
  return result
}

export function union(value: unknown, ...choices: Reader[]) {
  for (const read of choices) {
    try {
      return read(value)
    } catch (error) {
      if (!(error instanceof Invalid)) throw error
    }
  }
  fail()
}

export function record<T>(value: unknown, read: Reader<T>): Record<string, T> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail()
  const proto = Object.getPrototypeOf(value)
  if (proto !== null && proto !== Object.prototype) fail()
  const result: Record<string, T> = {}
  for (const key of Object.keys(value)) {
    if (key !== '__proto__') result[key] = read((value as Values)[key])
  }
  return result
}

export function json(value: unknown): unknown {
  // 只检查当前路径，允许多个字段引用同一个非循环对象。
  const parents = new Set<object>()
  function copy(item: unknown): unknown {
    if (item === null || typeof item === 'string' || typeof item === 'boolean') return item
    if (typeof item === 'number') return number(item)
    if (typeof item !== 'object' || parents.has(item)) fail()
    parents.add(item)
    try {
      return Array.isArray(item) ? list(item, copy) : record(item, copy)
    } finally {
      parents.delete(item)
    }
  }
  return copy(value)
}

// 手写的小型结构（自定义请求、回调和回复）从同一组读取函数推导类型。
type Readers = Record<string, Reader>
type Parsed<F extends Readers> = {
  [K in keyof F as K extends `${string}?` ? never : K]: ReturnType<F[K]>
} & {
  [K in keyof F as K extends `${infer Name}?` ? Name : never]?: ReturnType<F[K]> | undefined
}

export function struct<F extends Readers>(fields: F): Reader<Parsed<F>>
export function struct<F extends Readers>(fields: F, loose: true): Reader<Parsed<F> & Values>
export function struct(fields: Readers, loose = false) {
  const entries = Object.entries(fields).map(([key, read]) => ({
    name: key.replace(/\?$/, ''),
    optional: key.endsWith('?'),
    read,
  }))
  const shape: Shape = (req, opt) => {
    for (const { name, optional, read } of entries) {
      if (optional) opt(name, read)
      else req(name, read)
    }
  }
  return (value: unknown) => object(value, shape, loose ? passthrough : undefined)
}

export function literal<const T extends string | number>(...values: T[]): Reader<T> {
  return (x) => (values.includes(x as T) ? (x as T) : fail())
}

export function refine<T>(read: Reader<T>, check: (v: T) => boolean): Reader<T> {
  return (value) => {
    const item = read(value)
    return check(item) ? item : fail()
  }
}

export function tagged<K extends string, F extends Record<string, Readers>>(key: K, variants: F) {
  type Variant = { [T in keyof F]: Record<K, T> & Parsed<F[T]> }[keyof F]
  const choices = new Map(
    Object.entries(variants).map(([name, fields]) => [
      name,
      struct({ [key]: literal(name), ...fields }),
    ]),
  )
  return (value: unknown): Variant => {
    const tag = (value as Values | null)?.[key]
    const read = typeof tag === 'string' && choices.get(tag)
    if (!read) fail()
    return read(value) as Variant
  }
}
