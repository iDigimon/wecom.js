export interface ResponseInfo {
  readonly status: number
  /** Only safe response headers are exposed. */
  readonly headers: Headers
}
export interface WithResponse<T> {
  data: T
  response: ResponseInfo
}

/** Await for data, or call withResponse() for data and HTTP metadata from the same request. */
export class APIPromise<T> extends Promise<T> {
  readonly #result: Promise<WithResponse<T>>
  static override get [Symbol.species]() {
    return Promise
  }
  constructor(result: Promise<WithResponse<T>>) {
    super((resolve, reject) => {
      result.then(({ data }) => resolve(data), reject)
    })
    this.#result = result
  }
  withResponse(): Promise<WithResponse<T>> {
    // Consume the data promise too so a rejected metadata-only call has one rejection.
    return this.then(() => this.#result)
  }
}

export class PagePromise<Page, Item> extends APIPromise<Page> implements AsyncIterable<Item> {
  readonly #iterate: (page: Page) => AsyncGenerator<Item>
  constructor(first: Promise<WithResponse<Page>>, iterate: (page: Page) => AsyncGenerator<Item>) {
    super(first)
    this.#iterate = iterate
  }
  async *[Symbol.asyncIterator]() {
    yield* this.#iterate(await this)
  }
}
