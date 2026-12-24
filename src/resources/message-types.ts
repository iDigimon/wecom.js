// Cross-field requirements checked in messages.ts. The generated fields supply the
// actual payload shapes, including optional protocol extensions.
export type NewsLink =
  { url: string; appid?: never; pagepath?: never } | { appid: string; pagepath: string }

export type CardAction = { type?: 0 } | { type: 1; url: string } | { type: 2; appid: string }

export type CardRow =
  | { type?: 0 }
  | { type: 1; url: string }
  | { type: 2; media_id: string }
  | { type: 3; userid: string }

export type CardButton = { type?: 0; key: string } | { type: 1; url: string }

type Title = { main_title: { title: string } }
type Notice = { card_action: { type: 1 | 2 } }
type TextNotice = Notice & { card_type: 'text_notice' } & (Title | { sub_title_text: string })
type NewsNotice = Notice & Title & { card_type: 'news_notice' }

export type WebhookCard = TextNotice | (NewsNotice & { card_image: object })

type Task = Title & { task_id: string }
type Submit = { submit_button: { key: string } }

export type ApplicationCard =
  | ((TextNotice | (NewsNotice & ({ card_image: object } | { image_text_area: object }))) &
      ({ action_menu?: never } | { task_id: string }))
  | (Task & { card_type: 'button_interaction'; button_list: CardButton[] })
  | (Task & Submit & { card_type: 'vote_interaction'; checkbox: object })
  | (Task & Submit & { card_type: 'multiple_interaction'; select_list: object[] })
