import WeCom from 'wecom.js'

/** Credentials come from the supplied WeCom instance, or the two WECOM_* variables. */
export async function notifyMember(
  userid: string,
  agentid: number,
  content: string,
  client = new WeCom(),
) {
  const member = await client.users.get({ userid })
  return client.messages.send(
    { agentid, touser: member.userid, msgtype: 'text', text: { content } },
    { timeout: 5000 },
  )
}
