import { Callback, CallbackError, type EventFor, type ReplyFor } from 'wecom.js/callbacks'

/** 单独定义处理函数时，使用同一事件标识约束输入与回复。 */
function replyText({ data }: EventFor<'message.text'>): ReplyFor<'message.text'> {
  return { MsgType: 'text', Content: '收到 ' + data.MsgId }
}

/** 服务启动时创建一次处理器。请在 HTTP 框架中限制请求体大小。 */
export function handler(corpId: string, token: string, encodingAESKey: string) {
  const cb = Callback.forCorp({ corpId, token, encodingAESKey })
  cb.on('message.text', replyText)
  return async (request: Request) => {
    const params = new URL(request.url).searchParams
    function field(name: string) {
      const values = params.getAll(name)
      if (values.length !== 1) throw new CallbackError('format')
      return values[0]!
    }
    try {
      const query = {
        msg_signature: field('msg_signature'),
        timestamp: field('timestamp'),
        nonce: field('nonce'),
      }
      if (request.method === 'GET') {
        return new Response(new Uint8Array(cb.verifyUrl({ ...query, echostr: field('echostr') })))
      }
      if (request.method !== 'POST') return new Response(null, { status: 405 })
      const result = await cb.dispatch({ query, body: new Uint8Array(await request.arrayBuffer()) })
      return new Response(new Uint8Array(result.body), {
        status: result.status,
        headers: result.headers,
      })
    } catch (error) {
      if (error instanceof CallbackError) return new Response(null, { status: 400 })
      return new Response(null, { status: 500 })
    }
  }
}
