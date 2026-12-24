import type { RequestClient, RequestOptions, StatusResponse } from 'wecom.js'

interface ExampleResponse extends StatusResponse {
  id: string
  name?: string
}

/** 两个路径和业务字段均为示例，接入时请按企业微信文档替换。 */
export function createExampleResource(client: RequestClient) {
  return {
    get(params: { id: string }, options?: RequestOptions) {
      return client.request<ExampleResponse>(
        { method: 'GET', path: '/cgi-bin/example/get', query: params },
        options,
      )
    },
    update(params: { id: string; name: string }, options?: RequestOptions) {
      return client.request(
        { method: 'POST', path: '/cgi-bin/example/update', body: params },
        options,
      )
    },
  }
}
