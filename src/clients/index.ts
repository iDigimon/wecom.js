import { type Identity, type WithTicket, validateIdentity } from '../auth/identity.js'
import { Executor, operations, type ClientOptions } from '../core/execute.js'
import { ConfigurationError } from '../core/errors.js'
import type { CustomRequest } from '../core/custom-request.js'
import type { Operation, RequestOptions, Role, StatusResponse } from '../core/operation.js'
import { chunks, type DownloadOptions } from '../files/media.js'
import type { APIPromise } from '../core/api-promise.js'
import type * as API from '../generated/api.js'

type Node = {
  children: Map<string, Node>
  methods: Map<string, Operation>
  aliases: Map<string, string[]>
  enumerable: boolean
}
const node = (): Node => ({
  children: new Map(),
  methods: new Map(),
  aliases: new Map(),
  enumerable: false,
})
function branch(root: Node, path: string[], primary: boolean) {
  for (const part of path.slice(0, -1)) {
    let next = root.children.get(part)
    if (!next) {
      next = node()
      root.children.set(part, next)
    }
    if (primary) next.enumerable = true
    root = next
  }
  return root
}
const trees = new Map<Role, Node>()
function resources(role: Role) {
  const existing = trees.get(role)
  if (existing) return existing
  const root = node()
  for (const op of operations) {
    if (!op.roles.includes(role)) continue
    const path = op.name.split('.')
    branch(root, path, true).methods.set(path.at(-1)!, op)
    if (op.legacyName) {
      const old = op.legacyName.split('.')
      branch(root, old, false).aliases.set(old.at(-1)!, path)
    }
  }
  trees.set(role, root)
  return root
}
function bind(target: object, tree: Node, i: Identity, exec: Executor, root = target) {
  for (const [name, child] of tree.children) {
    let instance: object | undefined
    Object.defineProperty(target, name, {
      enumerable: child.enumerable,
      get() {
        return (instance ??= bind({}, child, i, exec, root))
      },
    })
  }
  // 兼容路径按需指向同一个函数，不重复枚举或创建业务请求。
  for (const [alias, path] of tree.aliases) {
    Object.defineProperty(target, alias, {
      get: () => path.reduce<object>((at, key) => Reflect.get(at, key), root),
    })
  }
  for (const [method, op] of tree.methods) {
    const noArgs = !op.upload && !Object.keys(op.body).length && !Object.keys(op.query).length
    const call = noArgs
      ? (options?: RequestOptions) => exec.call(i, op, {}, options)
      : (params: unknown, options?: RequestOptions) => exec.call(i, op, params, options)
    Object.defineProperty(target, method, { enumerable: true, value: call })
    if (op.id === 'media.get')
      Object.defineProperty(target, 'downloadChunks', {
        value: (p: DownloadOptions, opts?: RequestOptions) =>
          chunks((data, options) => exec.call(i, op, data, options) as APIPromise<Buffer>, p, opts),
      })
  }
  return target
}

/** 可复用当前身份调用自定义接口的客户端。 */
export interface RequestClient {
  /** 调用企业微信 JSON 接口。T 描述预期响应，未收录的接口只校验公共响应字段。 */
  request<T extends object = StatusResponse>(
    params: CustomRequest,
    options?: RequestOptions,
  ): APIPromise<T>
}

const state = new WeakMap<object, { i: Identity; exec: Executor }>()
function attach<T extends object>(
  target: T,
  identity: Identity,
  options: ClientOptions | Executor,
) {
  const i = validateIdentity(identity)
  const exec = options instanceof Executor ? options : new Executor(options)
  state.set(target, { i, exec })
  Object.defineProperty(target, 'request', {
    value: (params: CustomRequest, opts?: RequestOptions) => exec.request(i, params, opts),
  })
  bind(target, resources(i.role), i, exec)
  return target
}
/** 绑定下游企业及应用的配置。 */
export interface DownstreamOptions {
  /** 下游企业 ID。 */
  corpId: string
  /** 下游应用的正整数 ID。 */
  agentId: number
  /** 业务类型，默认 0。 */
  businessType?: 0 | 1
}
/** 通过上游客户端的 forDownstream 创建。 */
export interface DownstreamClient extends API.DownstreamClientResources, RequestClient {}
class Upstream {
  /** 绑定下游企业及应用，原客户端仍可继续使用。 */
  forDownstream({ corpId, agentId, businessType = 0 }: DownstreamOptions): DownstreamClient {
    if (
      typeof corpId !== 'string' ||
      !corpId.trim() ||
      !Number.isSafeInteger(agentId) ||
      agentId <= 0 ||
      ![0, 1].includes(businessType)
    )
      throw new ConfigurationError('downstream', 'Invalid binding')
    const { i, exec } = state.get(this)!
    return attach(
      {} as DownstreamClient,
      {
        role: 'downstream',
        upstream: i,
        target: { corpid: corpId, agentid: agentId, business_type: businessType },
      },
      exec,
    )
  }
}
type AppCredentials = {
  /** 企业 ID（CorpID）。 */
  corpId: string
  /** 自建应用使用应用密钥，forContactSync 使用独立的通讯录同步密钥。 */
  corpSecret: string
}
/** 自建应用配置。corpId 和 corpSecret 必须同时提供或同时省略。 */
export type WeComOptions = ClientOptions & (AppCredentials | { corpId?: never; corpSecret?: never })
/** 通讯录同步配置，须显式指定企业 ID 和通讯录同步密钥。 */
export type ContactSyncOptions = ClientOptions & AppCredentials
/** 使用 WeCom.forContactSync 创建，可通过 user.listId 分页读取成员 ID 并管理成员。 */
export interface ContactSyncClient extends API.ContactSyncClientResources, RequestClient {}
export interface WeCom extends API.WeComResources, RequestClient {}
/** 企业自建应用。未显式配置时，构造器读取 WECOM_CORP_ID 和 WECOM_CORP_SECRET。 */
export class WeCom extends Upstream {
  constructor(options: WeComOptions = {}) {
    super()
    const explicit = 'corpId' in options || 'corpSecret' in options
    attach(
      this,
      {
        role: 'self-built',
        corpId: (explicit ? options.corpId : process.env.WECOM_CORP_ID) ?? '',
        corpSecret: (explicit ? options.corpSecret : process.env.WECOM_CORP_SECRET) ?? '',
      },
      options,
    )
  }
  /** 使用独立的通讯录同步密钥管理成员、查询成员 ID 或完成二次验证。 */
  static forContactSync(options: ContactSyncOptions): ContactSyncClient {
    return attach(
      {} as ContactSyncClient,
      { role: 'contacts', corpId: options.corpId, corpSecret: options.corpSecret },
      options,
    )
  }
}
/** 代开发应用的企业 ID 和永久授权码。 */
export interface CustomizedOptions extends ClientOptions {
  corpId: string
  /** 企业授予代开发应用的永久授权码。 */
  permanentCode: string
}
export interface CustomizedClient extends API.CustomizedClientResources, RequestClient {}
/** 代开发应用客户端，可通过 forDownstream 绑定下游企业。 */
export class CustomizedClient extends Upstream {
  constructor(options: CustomizedOptions) {
    super()
    attach(
      this,
      { role: 'customized', corpId: options.corpId, permanentCode: options.permanentCode },
      options,
    )
  }
}
/** 通过第三方套件绑定企业所需的授权信息。 */
export interface AuthorizedOptions {
  /** 授权企业 ID。 */
  authCorpId: string
  /** 该企业授予当前套件的永久授权码。 */
  permanentCode: string
}
/** 使用 ThirdPartyClient.forCorp 创建的授权企业客户端。 */
export interface AuthorizedClient extends API.AuthorizedClientResources, RequestClient {}
export interface ThirdPartyClient extends API.ThirdPartyClientResources, RequestClient {}
/** 第三方套件配置。suiteTicket 和 ticketStore 必须且只能提供一项。 */
export type ThirdPartyOptions = ClientOptions & {
  /** 第三方应用的套件 ID。 */
  suiteId: string
  /** 与 suiteId 对应的套件密钥。 */
  suiteSecret: string
} & WithTicket<'suiteTicket'>
/** 第三方应用套件。调用企业接口前先用 forCorp 绑定授权企业。 */
export class ThirdPartyClient {
  constructor(options: ThirdPartyOptions) {
    const { suiteId, suiteSecret } = options
    attach(
      this,
      {
        role: 'suite',
        suiteId,
        suiteSecret,
        ...('ticketStore' in options
          ? { ticketStore: options.ticketStore }
          : { suiteTicket: options.suiteTicket }),
      },
      options,
    )
  }
  /** 使用当前套件绑定一个授权企业，复用套件令牌。 */
  forCorp({ authCorpId, permanentCode }: AuthorizedOptions): AuthorizedClient {
    const { i, exec } = state.get(this)!
    return attach(
      {} as AuthorizedClient,
      { ...i, role: 'third-party', authCorpId, permanentCode },
      exec,
    )
  }
}
/** 服务商凭据与可选的订单签名密钥。 */
export interface ProviderOptions extends ClientOptions {
  /** 服务商企业 ID。 */
  corpId: string
  /** 服务商密钥。 */
  providerSecret: string
  /** 调用需要签名的收款订单接口时必填。 */
  payKey?: string
}
export interface ProviderClient extends API.ProviderClientResources, RequestClient {}
/** 服务商客户端，按需为收款订单签名。 */
export class ProviderClient {
  constructor(options: ProviderOptions) {
    const { corpId, providerSecret, payKey } = options
    attach(
      this,
      { role: 'provider', corpId, providerSecret, ...(payKey ? { payKey } : {}) },
      options,
    )
  }
}
/** 智能机器人 ID 和密钥。 */
export interface BotOptions extends ClientOptions {
  botId: string
  botSecret: string
}
export interface BotClient extends API.BotClientResources, RequestClient {}
/** 智能机器人客户端。群机器人 Webhook 请使用 WebhookClient。 */
export class BotClient {
  constructor(options: BotOptions) {
    const { botId, botSecret } = options
    attach(this, { role: 'bot', botId, botSecret }, options)
  }
}
/** 当前硬件型号下的设备序列号和密钥。 */
export interface DeviceOptions {
  deviceSn: string
  deviceSecret: string
}
/** 通过 HardwareClient.forDevice 创建的单台设备客户端。 */
export interface DeviceClient extends API.DeviceClientResources, RequestClient {}
export interface HardwareClient extends API.HardwareClientResources, RequestClient {}
/** 硬件型号配置。modelTicket 和 ticketStore 必须且只能提供一项。 */
export type HardwareOptions = ClientOptions & {
  /** 硬件型号 ID。 */
  modelId: string
  /** 当前型号的密钥。 */
  modelSecret: string
} & WithTicket<'modelTicket'>
/** 硬件型号客户端。调用设备接口前先用 forDevice 绑定设备。 */
export class HardwareClient {
  constructor(options: HardwareOptions) {
    const { modelId, modelSecret } = options
    attach(
      this,
      {
        role: 'hardware',
        modelId,
        modelSecret,
        ...('ticketStore' in options
          ? { ticketStore: options.ticketStore }
          : { modelTicket: options.modelTicket }),
      },
      options,
    )
  }
  /** 绑定设备并复用型号凭据和缓存。 */
  forDevice({ deviceSn, deviceSecret }: DeviceOptions): DeviceClient {
    const { i, exec } = state.get(this)!
    return attach({} as DeviceClient, { ...i, role: 'device', deviceSn, deviceSecret }, exec)
  }
}
/** 群机器人推送配置。 */
export interface WebhookOptions extends ClientOptions {
  /** 群机器人 Webhook 地址中 key 参数的值，请勿传入完整地址。 */
  key: string
}
export interface WebhookClient extends API.WebhookClientResources, RequestClient {}
/** 群机器人，可发送消息和上传素材。 */
export class WebhookClient {
  constructor(options: WebhookOptions) {
    attach(this, { role: 'webhook', key: options.key }, options)
  }
}
/** 智能表格推送配置。 */
export interface SheetWebhookOptions extends ClientOptions {
  /** 智能表格 Webhook 地址中 key 参数的值。 */
  key: string
}
export interface SheetWebhookClient extends API.SheetWebhookClientResources, RequestClient {}
/** 智能表格 Webhook 客户端，使用 weDoc.smartSheet.upsertByWebhook 添加或更新记录。 */
export class SheetWebhookClient {
  constructor(options: SheetWebhookOptions) {
    attach(this, { role: 'sheet', key: options.key }, options)
  }
}
