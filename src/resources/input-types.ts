// 请求字段之间的约束，与 validate.ts 中的运行时校验相对应。
export type AtLeastOne<T, K extends keyof T> = T & { [P in K]: Required<Pick<T, P>> }[K]
export type ExactlyOne<T, K extends keyof T> = T &
  {
    [P in K]: Required<Pick<T, P>> & { [Q in Exclude<K, P>]?: never }
  }[K]
export type MessageVariants<T, K extends keyof T, V extends keyof T> = Omit<T, K | V> &
  {
    [P in V]: Record<K, P> & Required<Pick<T, P>> & { [Q in Exclude<V, P>]?: never }
  }[V]
