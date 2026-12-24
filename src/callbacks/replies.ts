import * as v from '../core/validation.js'
import { CallbackError } from '../core/errors.js'
import { replyPermission, type CallbackEvent } from './events.js'
import { xml, type Fields } from './codec.js'

const array =
  <T>(read: v.Reader<T>, min = 0, max = Infinity) =>
  (value: unknown) =>
    v.list(value, read, min, max)
const text = v.refine(v.string, (s) => s.length > 0)
const bytes = (max: number) => v.refine(text, (s) => Buffer.byteLength(s) <= max)
const key = bytes(1024)
const media = v.struct({ MediaId: text })
const title = v.struct({ 'Title?': v.string, 'Desc?': v.string })
const action = v.refine(
  v.struct({
    'Type?': v.literal(0, 1, 2),
    'Url?': text,
    'AppId?': text,
    'PagePath?': v.string,
  }),
  (item) => (item.Type !== 1 || !!item.Url) && (item.Type !== 2 || !!item.AppId),
)
const choice = v.struct({ Id: text, Text: text, 'IsChecked?': v.boolean })
const select = v.struct({
  QuestionKey: key,
  'Title?': v.string,
  'SelectedId?': v.string,
  OptionList: array(choice, 1, 10),
  'Disable?': v.boolean,
})
const submit = v.struct({ Key: key, 'Text?': text })
const common = {
  'MainTitle?': title,
  'Source?': v.struct({
    'IconUrl?': v.string,
    'Desc?': v.string,
    'DescColor?': v.literal(0, 1, 2, 3),
  }),
  'ReplaceText?': text,
}
const row = (x: unknown) =>
  v.record(x, (item) => (typeof item === 'string' ? item : v.number(item)))
const extra = {
  'ActionMenu?': v.struct({
    'Desc?': v.string,
    ActionList: v.refine(
      array(v.struct({ Key: key, Text: text }), 1, 10),
      (items) => new Set(items.map((item) => item.Key)).size === items.length,
    ),
  }),
  'HorizontalContentList?': array(row, 0, 6),
  'QuoteArea?': row,
  'SubTitleText?': v.string,
}
const notice = {
  ...common,
  ...extra,
  CardAction: action,
  'JumpList?': array(v.struct({ Title: text }, true), 0, 3),
}
const card = v.refine(
  v.tagged('CardType', {
    text_notice: { ...notice, 'EmphasisContent?': title },
    news_notice: {
      ...notice,
      'CardImage?': v.struct({ Url: text }, true),
      'ImageTextArea?': v.struct({ ImageUrl: text }, true),
      'VerticalContentList?': array(title),
    },
    button_interaction: {
      ...common,
      ...extra,
      'ButtonList?': array(
        v.struct({ Key: key, Text: text, 'Style?': v.literal(1, 2, 3, 4) }),
        1,
        6,
      ),
      'ButtonSelection?': select,
      'CardAction?': action,
    },
    vote_interaction: {
      ...common,
      CheckBox: v.struct({
        QuestionKey: key,
        'Mode?': v.literal(0, 1),
        OptionList: array(choice, 1, 20),
        'Disable?': v.boolean,
      }),
      SubmitButton: submit,
    },
    multiple_interaction: {
      ...common,
      SelectList: array(select, 1, 3),
      SubmitButton: submit,
    },
  }),
  (item) => {
    switch (item.CardType) {
      case 'text_notice':
        return !!(item.MainTitle?.Title || item.SubTitleText)
      case 'news_notice':
        return !!(item.CardImage || item.ImageTextArea)
      case 'button_interaction':
        return !!(item.ButtonList || item.ReplaceText)
      default:
        return true
    }
  },
)
const schema = v.tagged('MsgType', {
  text: { Content: bytes(2048) },
  image: { Image: media },
  voice: { Voice: media },
  video: { Video: v.struct({ MediaId: text, 'Title?': bytes(128), 'Description?': bytes(512) }) },
  news: {
    Articles: array(
      v.struct({ Title: bytes(128), 'Description?': bytes(512), Url: text, 'PicUrl?': v.string }),
      1,
    ),
  },
  update_button: { Button: v.struct({ ReplaceName: text }) },
  update_template_card: { TemplateCard: card },
})
// 字段类型来自读取函数，额外的联合类型描述卡片的跨字段约束。
type Payload = ReturnType<typeof schema>
type TemplateReply = Extract<Payload, { MsgType: 'update_template_card' }>
type ActionFields = { Type?: 0 } | { Type: 1; Url: string } | { Type: 2; AppId: string }
type CardFields =
  | ({ CardType: 'text_notice'; CardAction: ActionFields } & (
      { MainTitle: { Title: string } } | { SubTitleText: string }
    ))
  | ({ CardType: 'news_notice'; CardAction: ActionFields } & (
      { CardImage: object } | { ImageTextArea: object }
    ))
  | ({ CardType: 'button_interaction'; CardAction?: ActionFields } & (
      { ButtonList: object[] } | { ReplaceText: string }
    ))
  | { CardType: 'vote_interaction' | 'multiple_interaction' }

/** 被动回复正文，按 MsgType 选择内容。收发方和时间由 SDK 填写。 */
export type Reply = Exclude<Payload, TemplateReply> | (TemplateReply & { TemplateCard: CardFields })
export function renderReply(event: CallbackEvent, input: Reply) {
  let reply: Payload
  try {
    reply = schema(input)
  } catch {
    throw new CallbackError('reply')
  }
  const category = reply.MsgType.startsWith('update_') ? 'card' : 'message'
  if (replyPermission(event.type) !== category || !event.data.FromUserName)
    throw new CallbackError('reply')
  if (
    reply.MsgType === 'update_button' &&
    !['button_interaction', 'vote_interaction', 'multiple_interaction'].includes(
      String(event.data.CardType),
    )
  )
    throw new CallbackError('reply')
  const payload: Fields =
    reply.MsgType === 'news'
      ? { MsgType: 'news', ArticleCount: reply.Articles.length, Articles: { item: reply.Articles } }
      : reply
  return xml({
    ToUserName: event.data.FromUserName,
    FromUserName: event.data.ToUserName,
    CreateTime: Math.floor(Date.now() / 1000),
    ...payload,
  })
}
