import { WebhookClient } from 'wecom.js'

export function notifyGroup(webhook: WebhookClient, content: string) {
  return webhook.send({ msgtype: 'text', text: { content } })
}
