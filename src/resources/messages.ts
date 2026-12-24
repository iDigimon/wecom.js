import { RequestValidationError } from '../core/errors.js'
import type { MessageSendParams, WebhookSendParams } from '../generated/api.js'

type Message = MessageSendParams | WebhookSendParams
type Card = Extract<Message, { msgtype: 'template_card' }>['template_card']

export function validateMessage(id: string, p: Message) {
  const bad = (field: string): never => {
    throw new RequestValidationError(id, [field])
  }
  switch (p.msgtype) {
    case 'image':
      if ('agentid' in p && !p.image.media_id) bad('image.media_id')
      break
    case 'file':
      if (!p.file.media_id) bad('file.media_id')
      break
    case 'voice':
      if (!p.voice.media_id) bad('voice.media_id')
      break
    case 'video':
      if (!p.video.media_id) bad('video.media_id')
      break
    case 'news':
      if ('agentid' in p)
        for (const item of p.news.articles) {
          if (!!item.appid !== !!item.pagepath || (!item.appid && !item.url)) bad('news.articles')
        }
      break
    case 'template_card':
      validateCard(p.template_card, id === 'webhook.send', bad)
      break
  }
}
function validateCard(card: Card, webhook: boolean, bad: (field: string) => never) {
  const invalid = (name: string) => bad('template_card.' + name)
  const required = (name: string, value: unknown) => {
    if (!value || (Array.isArray(value) && value.length === 0)) invalid(name)
  }
  const action = (
    name: string,
    value: { type?: number; url?: string; appid?: string } | undefined,
  ) => {
    if (value?.type === 1) required(name + '.url', value.url)
    if (value?.type === 2) required(name + '.appid', value.appid)
  }
  const notice = card.card_type === 'text_notice' || card.card_type === 'news_notice'
  if (card.card_type !== 'text_notice' || !card.sub_title_text)
    required('main_title.title', card.main_title?.title)
  if (notice && !card.card_action?.type) invalid('card_action.type')
  action('card_action', card.card_action)
  action('image_text_area', card.image_text_area)
  action('quote_area', card.quote_area)
  for (const jump of card.jump_list ?? []) action('jump_list', jump)
  for (const entry of card.horizontal_content_list ?? []) {
    if (entry.type === 1) required('horizontal_content_list.url', entry.url)
    if (entry.type === 2) required('horizontal_content_list.media_id', entry.media_id)
    if (entry.type === 3) required('horizontal_content_list.userid', entry.userid)
  }
  if (card.card_type === 'news_notice' && (webhook || !card.image_text_area))
    required('card_image', card.card_image)
  if (webhook) return
  if (!notice || card.action_menu) required('task_id', card.task_id)
  switch (card.card_type) {
    case 'button_interaction':
      required('button_list', card.button_list)
      for (const btn of card.button_list ?? []) {
        if (btn.type === 1) required('button_list.url', btn.url)
        else required('button_list.key', btn.key)
      }
      break
    case 'vote_interaction':
      required('checkbox', card.checkbox)
      required('submit_button.key', card.submit_button?.key)
      break
    case 'multiple_interaction':
      required('select_list', card.select_list)
      required('submit_button.key', card.submit_button?.key)
      break
  }
}
