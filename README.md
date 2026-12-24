# wecom.js

在 Node.js 服务端调用企业微信 API，收发应用消息、推送群通知、查询通讯录、上传文件和处理回调。SDK 自带 TypeScript 类型，按客户端身份提供可用方法，并自动获取和缓存访问令牌。

[安装](#安装) · [自建应用](#自建应用) · [群机器人](#群机器人) · [选择客户端](#选择客户端) · [常用操作](#常用操作) · [接收回调](#接收回调) · [排查问题](#排查问题) · [接口索引](API.md)

## 安装

运行需要 **Node.js 22.0.0 或更高版本**，支持 ESM 和 CommonJS。稳定版发布后，可运行 `npm install wecom.js` 或 `pnpm add wecom.js`。安装预发布版可指定 `wecom.js@next`。

如需从源码构建，请按以下步骤安装。已有 `.tgz` 安装包可直接跳到第 2 步。

1. 在 SDK 仓库根目录打包。构建使用 Node.js 24 和 pnpm 12.3.4。

   ```sh
   pnpm install --frozen-lockfile
   pnpm build
   pnpm pack
   ```

2. 在**你的项目目录**安装，将路径替换为上一步生成的文件路径。

   ```sh
   npm install /path/to/wecom.js-0.1.0.tgz
   ```

   使用 pnpm 的项目可执行 `pnpm add /path/to/wecom.js-0.1.0.tgz`。

3. 在项目目录检查安装结果。输出应与所安装的版本一致，无需企业微信凭据。

   ```sh
   node -e "console.log(require('wecom.js/package.json').version)"
   ```

## 快速开始

给指定成员发通知，使用[自建应用](#自建应用)。已有群 Webhook 地址，可直接跳到[群机器人](#群机器人)。

把对应的 `.env` 和 `.mjs` 文件放在项目目录，替换示例值后执行。请将 `.env` 加入 `.gitignore`，密钥和 Webhook 地址只保存在服务端。

### 自建应用

在 `.env` 中配置企业 ID（CorpID）和该企业下自建应用的 Secret。按企业配置检查服务器出口 IP 是否在可信 IP 范围内。

```dotenv
WECOM_CORP_ID=你的企业ID
WECOM_CORP_SECRET=你的应用Secret
# 只验证凭据时可省略下一行
WECOM_USER_ID=zhangsan
```

#### 验证凭据或读取成员

将以下代码保存为 `read.mjs`。填写 `WECOM_USER_ID` 时，请使用应用有权读取的测试成员账号（`userid`）。此脚本不会发送消息。

```js
import WeCom, { APIError } from 'wecom.js'

const client = new WeCom()
const userid = process.env.WECOM_USER_ID?.trim()

try {
  if (userid) {
    const member = await client.users.get({ userid })
    console.log('成员读取成功，所属部门数', member.department?.length ?? '未返回')
  } else {
    await client.auth.getAccessToken()
    console.log('已获取访问令牌')
  }
} catch (error) {
  if (!(error instanceof APIError)) throw error
  console.error(error.operation, error.errcode, error.errmsg)
  process.exitCode = 1
}
```

```sh
node --env-file=.env read.mjs
```

看到 `已获取访问令牌` 表示凭据可用。看到 `成员读取成功` 表示该成员可读，姓名、部门等字段仍可能因权限而缺失。业务调用会自动获取令牌，无需手动传入 `access_token`。

#### 发送应用消息

在 `.env` 中指定一个应用可见的测试成员 `WECOM_USER_ID`，再添加同一应用的 AgentId，例如 `WECOM_AGENT_ID=1000002`。将以下代码保存为 `send.mjs`。运行后会向该成员发送一条通知，无需先调用 `users.get()`。

```js
import WeCom from 'wecom.js'

const client = new WeCom()
const agentid = Number(process.env.WECOM_AGENT_ID)
const touser = process.env.WECOM_USER_ID?.trim()
if (!Number.isSafeInteger(agentid) || agentid <= 0) throw new Error('请检查 WECOM_AGENT_ID')
if (!touser || touser === '@all' || touser.includes('|')) throw new Error('请指定一个测试成员')

const result = await client.messages.send({
  agentid,
  touser,
  msgtype: 'text',
  text: { content: '这是一条来自 wecom.js 的测试通知。' },
})

if (result.invaliduser || result.unlicenseduser) {
  console.error('请检查成员账号、应用可见范围和授权状态')
  process.exitCode = 1
} else {
  console.log('企业微信已接受发送请求')
}
```

```sh
node --env-file=.env send.mjs
```

运行后请在测试成员的企业微信中确认消息。批量发送时，即使请求成功，也要检查 `invaliduser`、`invalidparty`、`invalidtag` 和 `unlicenseduser`，只处理失败的接收方。若返回 `msgid`，可在权限和时限允许时调用 `await client.messages.recall({ msgid: result.msgid })` 撤回。

### 群机器人

只需要目标群的机器人 Webhook 中 `key` 参数的值。例如地址以 `/webhook/send?key=abc123` 结尾时，在 `.env` 中填写 `WECOM_WEBHOOK_KEY=abc123`。无需企业 ID、应用 Secret 或 AgentId。

将以下内容保存为 `webhook.mjs`。运行后会向该群发送一条消息，请先确认使用的是测试群。

```js
import { WebhookClient } from 'wecom.js'

const key = process.env.WECOM_WEBHOOK_KEY
if (!key) throw new Error('请配置 WECOM_WEBHOOK_KEY')

const webhook = new WebhookClient({ key })
await webhook.send({ msgtype: 'text', text: { content: '部署完成' } })
console.log('群通知请求已被接受')
```

```sh
node --env-file=.env webhook.mjs
```

## 选择客户端

在 [API 索引](API.md) 中搜索中文操作名、方法名或请求路径，再看“身份”列。例如搜索 `/cgi-bin/user/list_id` 会找到 `users.listIds()`，它只在通讯录同步客户端和第三方授权企业客户端上提供。点击操作名可查企业微信文档和权限要求。

| 使用场景             | 创建方式                                                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 企业自建应用         | `new WeCom()` 或 `new WeCom({ corpId, corpSecret })`                                                                   |
| 通讯录同步           | `WeCom.forContactSync({ corpId, corpSecret })`，传入通讯录同步密钥                                                     |
| 群机器人             | `new WebhookClient({ key })`，可调用 `send()` 和 `uploadMedia()`                                                       |
| 智能机器人           | `new BotClient({ botId, botSecret })`                                                                                  |
| 智能表格推送         | `new SheetWebhookClient({ key }).sendRecords(params)`                                                                  |
| 代开发应用           | `new CustomizedClient({ corpId, permanentCode })`                                                                      |
| 第三方套件与授权企业 | `new ThirdPartyClient({ suiteId, suiteSecret, suiteTicket })`，再用 `.forCorp({ authCorpId, permanentCode })` 绑定企业 |
| 服务商               | `new ProviderClient({ corpId, providerSecret })`，订单签名接口另需 `payKey`                                            |
| 上下游企业           | 在自建或代开发客户端上调用 `.forDownstream({ corpId, agentId, businessType })`                                         |
| 硬件型号与设备       | `new HardwareClient({ modelId, modelSecret, modelTicket })`，再用 `.forDevice({ deviceSn, deviceSecret })` 绑定设备    |

- 上表中的类均可从 `wecom.js` 具名导入。CommonJS 可用 `const { WeCom, WebhookClient } = require('wecom.js')`，将异步调用放在 `async` 函数中。
- 只有 `new WeCom()` 在省略凭据时自动读取 `WECOM_CORP_ID` 和 `WECOM_CORP_SECRET`。显式配置时两项须一起传入。其他环境变量由示例代码读取。
- 业务参数沿用企业微信字段名，如 `userid`、`agentid`、`media_id`。SDK 配置使用驼峰命名，如 `corpId`、`maxRetries`。TypeScript 可从包根导入 `MessageSendParams`、`UserGetResponse` 等类型。

## 常用操作

### 选择消息类型

`msgtype` 和正文对象的键名须一致，例如 `{ msgtype: 'markdown', markdown: { content: '**部署完成**' } }`。应用消息还要传入 `agentid`，并至少指定 `touser`、`toparty`、`totag` 之一。同一字段的多个接收方用 `|` 分隔。

| 场景                 | 支持的 `msgtype`                                                            |
| -------------------- | --------------------------------------------------------------------------- |
| 应用和群机器人均支持 | `text`、`markdown`、`image`、`voice`、`file`、`news`、`template_card`       |
| 仅应用消息           | `video`、`textcard`、`mpnews`、`miniprogram_notice`、`interactive_taskcard` |
| 仅群机器人           | `markdown_v2`                                                               |

文本最多 2048 字节，Markdown 最多 4096 字节，按 UTF-8 计算。应用图片使用 `image.media_id`，群机器人图片使用 `image.base64` 和 `image.md5`。两者都支持文字和图文模板卡片，应用还支持按钮、投票和多项选择。

### 上传和下载文件

```js
import WeCom from 'wecom.js'

const client = new WeCom()
const { media_id } = await client.media.upload({
  type: 'file',
  media: { filename: 'report.txt', data: Buffer.from('example') },
})
const { data, response } = await client.media.get({ media_id }).withResponse()
console.log(response.status, data.length) // 200 7
```

直接 `await client.media.get({ media_id })` 得到 `Buffer`。在 `await` 前调用 `.withResponse()` 可以从同一次请求中获取数据、HTTP 状态和筛选过的响应头。

- **发送文件**时，在应用消息中保留接收方和 `agentid`，将消息类型和正文换成 `{ msgtype: 'file', file: { media_id } }`。群机器人用自己的 `webhook.uploadMedia({ type: 'file', media })` 上传，再调用 `webhook.send()`。
- **上传**支持 `Buffer`、`Uint8Array`、`Blob`。使用 `Readable` 或 `ReadableStream` 时还要提供准确的字节数 `media.size`。临时素材和群机器人上传须大于 5 字节，文件最大 20 MiB，语音 2 MiB，应用图片和视频 10 MiB。语音需自行确认 AMR 格式和时长。
- **下载**单次文件响应上限为 32 MiB，普通 JSON 为 16 MiB。大文件可用 `for await (const part of client.media.downloadChunks({ media_id }))` 逐块读取。`chunkSize` 以字节为单位，默认和上限均为 20 MiB。服务端未按要求返回区间时会抛出异常。

### 分页读取成员 ID

使用企业 ID 和独立的[通讯录同步密钥](https://developer.work.weixin.qq.com/document/path/96067)。直接 `await directory.users.listIds({ limit: 100 })` 只取一页，返回 `dept_user` 和可选的 `next_cursor`。要自动翻页，将调用结果直接交给 `for await`。

```ts
import WeCom from 'wecom.js'

export async function countMembers(corpId: string, contactSyncSecret: string) {
  const directory = WeCom.forContactSync({ corpId, corpSecret: contactSyncSecret })
  const members = new Set<string>()
  for await (const { userid } of directory.users.listIds({ limit: 100 })) {
    members.add(userid) // 一名成员可能属于多个部门
  }
  return members.size
}
```

[第三方授权企业](https://developer.work.weixin.qq.com/document/path/96021)通过 `.forCorp()` 调用同一接口时，使用 `open_userid`。另一个支持自动翻页的方法是 `users.listMemberAuth()`，其余列表按各自协议传入分页字段。

## 接收回调

从 `wecom.js/callbacks` 导入 `Callback`。在服务启动时用企业 ID、回调配置中的 Token 和 43 位 EncodingAESKey 创建实例。下面的处理器收到文本消息后会被动回复。

```ts
import { Callback } from 'wecom.js/callbacks'

const callback = Callback.forCorp({
  corpId: process.env.WECOM_CORP_ID!,
  token: process.env.WECOM_CALLBACK_TOKEN!,
  encodingAESKey: process.env.WECOM_CALLBACK_AES_KEY!,
})

callback.on('message.text', ({ data }) => ({
  MsgType: 'text',
  Content: '收到消息 ' + data.MsgId,
}))
```

还需将回调地址接到 HTTP 服务。可直接参考[完整的 Request / Response 处理示例](examples/callback.ts)和[事件与回复索引](API.md#接收回调与被动回复)。

| 请求          | 处理方式                                                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| GET 验证地址  | 调用 `callback.verifyUrl({ msg_signature, timestamp, nonce, echostr })`，原样返回得到的字节                                                                                          |
| POST 接收消息 | 将 `msg_signature`、`timestamp`、`nonce` 组成 `query`，以原始请求体作为 `body`。调用 `await callback.dispatch({ query, body })`，将返回的 `status`、`headers`、`body` 写入 HTTP 响应 |

查询参数只解码一次，拒绝重复的同名参数。在 HTTP 层将请求体限制为 2 MiB，避免中间件提前解析或改写正文。只需验签、解密和解析事件时用 `callback.unwrap({ query, body })`。普通消息的去重由业务方处理。

<details>
<summary>第三方套件和硬件型号如何更新票据</summary>

- 将同一个 `MemoryTicketStore` 实例作为 `ticketStore` 传给 `Callback.forSuite({ suiteId, token, encodingAESKey, ticketStore })` 和 `ThirdPartyClient`，省略 `suiteTicket`。`dispatch()` 收到票据推送后会更新存储。型号回调使用 `Callback.forModel` 和 `HardwareClient`，同理省略 `modelTicket`。
- 也可以直接用字符串或异步函数提供 `suiteTicket` 或 `modelTicket`。跨进程共享票据时，实现 `TicketStore` 并按签发时间原子更新。
- 企业授权回调验证 ID 与推送 ID 不同时可指定 `verifyId`。个人主体第三方应用按协议显式配置 `personal: true`。型号票据成功应答默认为 HTTP 200 空正文，可用 `modelAck` 指定应答字节，接入前需联调确认。

</details>

## 排查问题

SDK 异常均继承 `WeComError`，可用 `error.operation` 定位失败的操作。**发送、创建或更新请求超时后，先核实业务结果，避免重复执行。**

| 现象或异常                      | 建议检查                                                                                                                        |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `ConfigurationError`            | 确认进程已加载 `.env`，企业 ID 与 Secret 成对配置，套件或型号票据仍有效                                                         |
| 找不到方法                      | 对照 [API 索引](API.md) 的“身份”列检查客户端。第三方套件要先用 `.forCorp()` 绑定企业才能调用企业接口                            |
| `RequestValidationError`        | 查看 `error.fields`，核对字段拼写、数据类型和消息正文，例如 `agentid` 应为数字                                                  |
| `APIError`                      | 即使 HTTP 状态为 200，非零 `errcode` 也会抛出异常。结合 `status`、`errcode` 和经过滤的 `errmsg` 排查应用权限、可见范围及可信 IP |
| `ResponseValidationError`       | 检查 `error.fields` 指向的响应字段、大小限制或文件分块区间                                                                      |
| `HTTPError` / `ConnectionError` | 前者查看 HTTP `status`，后者检查网络连接                                                                                        |
| `TimeoutError` / `AbortError`   | 前者表示超过总超时，后者表示调用方通过 `signal` 取消了请求                                                                      |
| `CallbackError`                 | 根据 `error.code` 核对回调配置、签名参数、接收方 ID 和原始请求体                                                                |

### 超时、重试和令牌缓存

```js
import WeCom from 'wecom.js'

const client = new WeCom({ timeout: 10_000, maxRetries: 0 })
const controller = new AbortController()
const member = await client.users.get(
  { userid: 'zhangsan' },
  { timeout: 5_000, maxRetries: 1, signal: controller.signal },
)
```

- 客户端默认总超时为 10 秒，包含等待令牌、重试间隔和读取响应的时间。单次请求可覆盖 `timeout`（毫秒）和 `maxRetries`，也可传入 `signal`。没有业务参数的方法直接将选项作为第一个参数。
- 默认不重试。上例最多额外尝试一次。只有明确标记为可重试的 GET 遇到网络连接错误或 HTTP 502、503、504 时才会重试。令牌失效时，SDK 按版本清除缓存，下次请求重新获取令牌，当前请求不会自动重发。
- 按应用身份复用客户端。同一客户端会合并相同身份的并发令牌请求。`client.auth.getAccessToken()` 返回 `Promise<string>`，与业务调用共用缓存。多进程可通过 `tokenStore` 注入共享的 `TokenStore`，实现 `get`、`set` 和原子操作 `deleteIfVersion`，并自行协调跨进程刷新。
- 日志可用 `onRequest` 记录操作名、尝试次数、HTTP 状态和耗时。自定义 `transport` 能接触凭据，只能使用可信实现。避免记录完整 URL、请求体、授权码或回调明文。

## 接口覆盖与示例

[接口索引](API.md) 收录 828 个出站操作、226 个回调分支和 11 种被动回复。覆盖范围来自离线测试，尚未使用真实企业或设备联调。上线前请核对所用接口的权限、限流和实际响应，尤其是索引中标为“参考契约”的操作。已知限制见[版本说明](CHANGELOG.md)。

SDK 保留响应中的未知扩展字段。超出 JavaScript 安全整数范围的十进制整数在扩展字段中保留为原始字符串，要求安全整数的字段会触发响应校验。

**按业务查找接口**

[通讯录与消息](API.md#b1) · [授权与机器人](API.md#b2) · [组织与应用](API.md#b3) · [客户与客服](API.md#b4) · [办公与行业](API.md#b5) · [文档与文件](API.md#b6) · [会议与通话](API.md#b7) · [服务与收款](API.md#b8) · [设备与安全](API.md#b9)

**仓库中的 TypeScript 示例**

[应用通知](examples/application.ts) · [群推送](examples/webhook.ts) · [素材上传下载](examples/media.ts) · [回调处理](examples/callback.ts)

## 开发与验证

在仓库根目录安装开发依赖后运行以下命令。普通测试使用模拟传输和本机回环服务，无需企业微信凭据。

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm test:types
pnpm api:check
pnpm build
pnpm test:pack
```

修改 `spec/` 中的操作和独立测试样例后，运行 `pnpm api:generate`，同时提交生成的资源类型、运行时定义和索引。构建、验证和运行无需 Python 仓库。

`test:pack` 使用 npm 在空目录安装归档和 Node 类型包，可能需要访问依赖仓库。设置 `WECOM_PACK_DIR=.` 可保留通过验证的安装包。`WECOM_TEST_NODES` 可指定额外的 Node 可执行文件路径，在 macOS 和 Linux 上用冒号分隔。

## 发布到 npm

[发布工作流](.github/workflows/release.yml) 使用 [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)。只有 `publish` 任务拥有 `id-token: write` 权限，通过 GitHub Actions 的 OIDC 身份获取短期发布凭据，无需在 GitHub Secrets 中保存 npm 令牌。

### 首次配置

配置前，`wecom.js` 必须已在 npm 上存在。若尚未创建，可由维护者按 [npm 暂存发布指南](https://docs.npmjs.com/staged-publishing/)初始化。注意，首次暂存新包会公开一个 `0.0.0-stage` 占位版本。

在 npm 的包设置中添加 GitHub Actions 作为可信发布者，仓库填写 `iDigimon/wecom.js`，工作流文件名填写 `release.yml`，环境名留空，允许直接执行 `npm publish`。也可使用已登录、启用双重验证且有该包写权限的账户，通过 [npm CLI 11.15.0 或更高版本](https://docs.npmjs.com/cli/v11/commands/npm-trust/)配置。

```sh
npm trust github wecom.js --repo iDigimon/wecom.js --file release.yml --allow-publish
```

新建的信任配置需要在两天内完成首次成功发布，过期后需重新配置。

### 发布版本

[发布 GitHub Release](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#release) 时触发工作流。单独推送标签或保存草稿不会发布。`v1.2.3` 和 `1.2.3` 都对应 npm 版本 `1.2.3`。工作流只修改构建目录中的 `package.json`，不向仓库回写版本号。

检查、构建和安装测试通过后，工作流将同一个 `.tgz` 发布到 npm。稳定版使用 `latest`。若标签包含预发布标识（如 `v1.2.3-rc.1`）或 Release 勾选了预发布，则使用 `next`。

## 许可证

[MIT](LICENSE)
