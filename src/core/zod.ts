import { z } from 'zod'
import type { JSONValue } from './operation.js'

// Zod 3 的 number() 接受无穷大，int() 也允许超出安全整数范围。
export const finiteNumber = z.number().finite()
export const safeInteger = z.number().int().safe()

// Zod 3 的 literal() 只接受单个值。保留数值枚举的字面量类型。
export function literals<const T extends string | number>(values: readonly T[]) {
  return z.custom<T>((input) => values.some((value) => value === input))
}

// Zod 3 的 record() 会把类实例和二进制数组转换成普通对象。
export function plainRecord<V extends z.ZodType>(value: V) {
  const schema = z.record(z.string(), value)
  return z
    .custom<z.input<typeof schema>>((input) => {
      if (input === null || typeof input !== 'object') return false
      const proto = Object.getPrototypeOf(input)
      return proto === null || proto === Object.prototype
    })
    .pipe(schema)
}

const nested: z.ZodType<JSONValue> = z.lazy(() => jsonValue)
const jsonValue = z.union([
  z.string(),
  finiteNumber,
  z.boolean(),
  z.null(),
  z.array(nested),
  plainRecord(nested),
])

// 部分版本允许循环引用，取令牌前确认动态 JSON 字段可以序列化。
export const json = jsonValue.refine((value) => {
  if (value === null || typeof value !== 'object') return true
  try {
    JSON.stringify(value)
    return true
  } catch {
    return false
  }
})
