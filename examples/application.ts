import WeCom, { type MessageSendParams } from 'wecom.js'

/** 复用传入的客户端，省略时由 WeCom 读取环境变量中的凭据。 */
export async function notifyMember(
  userid: string,
  agentid: number,
  content: string,
  client = new WeCom(),
) {
  const member = await client.users.get({ userid })
  const message = {
    agentid,
    touser: member.userid,
    msgtype: 'text',
    text: { content },
  } satisfies MessageSendParams
  return client.messages.send(message, { timeout: 5000 })
}

/** 读取有权限查看的扩展属性，缺少属性或内容时跳过。 */
export async function memberAttributes(client: WeCom, userid: string) {
  const member = await client.users.get({ userid })
  return (member.extattr?.attrs ?? []).flatMap((attr) => {
    const value = attr.text?.value ?? attr.web?.url
    return value === undefined ? [] : [{ name: attr.name, value }]
  })
}
