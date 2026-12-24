import { z } from 'zod'
import { CallbackError } from '../core/errors.js'
import { replyPermission, type CallbackEvent } from './events.js'
import { xml, type Fields } from './codec.js'

const text = z.string().min(1)
const bytes = (max: number) => text.refine((s) => Buffer.byteLength(s) <= max)
const key = bytes(1024)
const media = z.strictObject({ MediaId: text })
const details = { Title: bytes(128).optional(), Description: bytes(512).optional() }
const title = z.strictObject({ Title: z.string().optional(), Desc: z.string().optional() })
const action = z
  .strictObject({
    Type: z.literal([0, 1, 2]).optional(),
    Url: text.optional(),
    AppId: text.optional(),
    PagePath: z.string().optional(),
  })
  .refine((v) => (v.Type !== 1 || !!v.Url) && (v.Type !== 2 || !!v.AppId))
const choice = z.strictObject({ Id: text, Text: text, IsChecked: z.boolean().optional() })
const select = z.strictObject({
  QuestionKey: key,
  Title: z.string().optional(),
  SelectedId: z.string().optional(),
  OptionList: z.array(choice).min(1).max(10),
  Disable: z.boolean().optional(),
})
const submit = z.strictObject({ Key: key, Text: text.optional() })
const common = {
  MainTitle: title.optional(),
  Source: z
    .strictObject({
      IconUrl: z.string().optional(),
      Desc: z.string().optional(),
      DescColor: z.literal([0, 1, 2, 3]).optional(),
    })
    .optional(),
  ReplaceText: text.optional(),
}
const extra = {
  ActionMenu: z
    .strictObject({
      Desc: z.string().optional(),
      ActionList: z
        .array(z.strictObject({ Key: key, Text: text }))
        .min(1)
        .max(10)
        .refine((a) => new Set(a.map((x) => x.Key)).size === a.length),
    })
    .optional(),
  HorizontalContentList: z
    .array(z.record(z.string(), z.union([z.string(), z.number()])))
    .max(6)
    .optional(),
  QuoteArea: z.record(z.string(), z.union([z.string(), z.number()])).optional(),
  SubTitleText: z.string().optional(),
}
const notice = {
  ...common,
  ...extra,
  CardAction: action,
  JumpList: z
    .array(z.looseObject({ Title: text }))
    .max(3)
    .optional(),
}
const card = z.discriminatedUnion('CardType', [
  z
    .strictObject({
      ...notice,
      CardType: z.literal('text_notice'),
      EmphasisContent: title.optional(),
    })
    .refine((v) => !!(v.MainTitle?.Title || v.SubTitleText)),
  z
    .strictObject({
      ...notice,
      CardType: z.literal('news_notice'),
      CardImage: z.looseObject({ Url: text }).optional(),
      ImageTextArea: z.looseObject({ ImageUrl: text }).optional(),
      VerticalContentList: z.array(title).optional(),
    })
    .refine((v) => !!(v.CardImage || v.ImageTextArea)),
  z
    .strictObject({
      ...common,
      ...extra,
      CardType: z.literal('button_interaction'),
      ButtonList: z
        .array(z.strictObject({ Key: key, Text: text, Style: z.literal([1, 2, 3, 4]).optional() }))
        .min(1)
        .max(6)
        .optional(),
      ButtonSelection: select.optional(),
      CardAction: action.optional(),
    })
    .refine((v) => !!(v.ButtonList || v.ReplaceText)),
  z.strictObject({
    ...common,
    CardType: z.literal('vote_interaction'),
    CheckBox: z.strictObject({
      QuestionKey: key,
      Mode: z.literal([0, 1]).optional(),
      OptionList: z.array(choice).min(1).max(20),
      Disable: z.boolean().optional(),
    }),
    SubmitButton: submit,
  }),
  z.strictObject({
    ...common,
    CardType: z.literal('multiple_interaction'),
    SelectList: z.array(select).min(1).max(3),
    SubmitButton: submit,
  }),
])
const schema = z.discriminatedUnion('MsgType', [
  z.strictObject({ MsgType: z.literal('text'), Content: bytes(2048) }),
  z.strictObject({ MsgType: z.literal('image'), Image: media }),
  z.strictObject({ MsgType: z.literal('voice'), Voice: media }),
  z.strictObject({ MsgType: z.literal('video'), Video: media.extend(details) }),
  z.strictObject({
    MsgType: z.literal('news'),
    Articles: z
      .array(
        z.strictObject({ ...details, Title: bytes(128), Url: text, PicUrl: z.string().optional() }),
      )
      .min(1),
  }),
  z.strictObject({
    MsgType: z.literal('update_button'),
    Button: z.strictObject({ ReplaceName: text }),
  }),
  z.strictObject({ MsgType: z.literal('update_template_card'), TemplateCard: card }),
])
// z.input captures the field shapes. Mirror the cross-field checks in .refine() as well.
type Payload = z.input<typeof schema>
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
  const parsed = schema.safeParse(input)
  if (!parsed.success) throw new CallbackError('reply')
  const reply = parsed.data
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
