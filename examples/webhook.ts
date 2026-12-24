import { WebhookClient } from 'wecom.js'

export function notifyGroup(client: WebhookClient, content: string) {
  return client.webhook.send({ msgtype: 'text', text: { content } })
}
