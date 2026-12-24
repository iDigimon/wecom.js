import { Callback, CallbackError } from 'wecom.js/callbacks'

/** Create one handler at startup. The HTTP framework must enforce its own request size limit. */
export function handler(corpId: string, token: string, encodingAESKey: string) {
  const cb = Callback.forCorp({ corpId, token, encodingAESKey })
  cb.on('message.text', ({ data }) => ({ MsgType: 'text', Content: '收到 ' + data.MsgId }))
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
