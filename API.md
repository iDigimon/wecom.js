# 企业微信接口索引

[使用说明](README.md) · [按业务查找](#按业务查找) · [接收回调与被动回复](#接收回调与被动回复)

51 个一级模块 · 144 个资源文件 · 828 条出站路由 · 226 个回调分支 · 11 种回复

方法列省略实例前缀，点击操作名查看企业微信文档。兼容方法已标记为废弃，请迁移到同一行“方法”列中的新路径。两者共用参数、返回类型和身份限制。身份列为 SDK 入口，实际权限由企业微信决定。AuthorizedClient、DeviceClient、DownstreamClient 和 ContactSyncClient 由对应的工厂方法创建。

2026-12-24 复核。官方正文抽查 45 条，文档存档路径和请求方法匹配 782 条，仍需参考契约确认请求方法 1 条。存档匹配仅表明路径和请求方法一致。各身份的权限、条件字段及实际返回内容须以企业微信为准。均未做真实账号联调。

## 按业务查找

| 业务 | 模块 | 接口数 |
| --- | --- | ---: |
| [通讯录与应用消息](#通讯录与应用消息) | [通讯录成员](#user)、[部门](#department)、[通讯录同步](#contactsync)、[通讯录导出](#contactexport)、[个人聊天](#chat)、[应用群聊](#appchat)、[应用消息](#message)、[素材](#media)、[群机器人](#webhook) | 54 |
| [身份与授权](#身份与授权) | [应用凭据与用户身份](#auth)、[签名票据](#ticket)、[服务商与第三方应用](#service)、[上下游与企业互联](#corpgroup)、[智能机器人](#aibot)、[智能硬件](#openhw)、[小程序登录](#miniprogram) | 114 |
| [企业与应用管理](#企业与应用管理) | [应用管理](#agent)、[企业信息](#corp)、[通讯录查看权限](#contactrule)、[标识转换](#idconvert)、[通讯录标签](#tag)、[应用菜单](#menu) | 41 |
| [客户联系与客服](#客户联系与客服) | [客户联系](#externalcontact)、[微信客服](#kf)、[数据与智能专区](#chatdata)、[会话内容存档](#msgaudit) | 149 |
| [办公与行业应用](#办公与行业应用) | [审批、日程与办公](#oa)、[打卡](#checkin)、[员工花名册](#hr)、[家校沟通](#school)、[健康上报](#health)、[网格与上报](#report)、[企业邮箱](#exmail)、[待办](#todo) | 158 |
| [文档与存储](#文档与存储) | [文档与智能表格](#wedoc)、[微盘](#wedrive)、[文件内容存档](#docdata) | 106 |
| [会议与通话](#会议与通话) | [会议与网络研讨会](#meeting)、[直播](#living)、[公费电话](#dial)、[紧急语音通知](#pstncc) | 118 |
| [服务与收款](#服务与收款) | [高级接口](#advancedapi)、[高级功能申请](#advancedfeature)、[电子发票](#card)、[接口许可](#license)、[对外收款](#externalpay)、[小程序收款](#miniapppay)、[服务商收款](#paytool) | 60 |
| [设备与安全](#设备与安全) | [门禁与考勤数据](#devicedata)、[硬件参数与打卡](#hardware)、[企业安全](#security) | 28 |

## 通讯录与应用消息

### user

**资源文件** [`user.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/user.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [登录二次验证](https://developer.work.weixin.qq.com/document/path/90203) | `user.authSucc()` | `GET /cgi-bin/user/authsucc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.authSuccess()` |
| [批量删除成员](https://developer.work.weixin.qq.com/document/path/90199) [第三方](https://developer.work.weixin.qq.com/document/path/90335) | `user.batchDelete()` | `POST /cgi-bin/user/batchdelete` | ContactSyncClient、AuthorizedClient | 官方抽查 | `users.batchDelete()` |
| [查询成员用户是否已授权](https://developer.work.weixin.qq.com/document/path/94514) | `user.checkMemberAuth()` | `POST /cgi-bin/user/check_member_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.checkMemberAuth()` |
| [userid转openid](https://developer.work.weixin.qq.com/document/path/90202) | `user.convertToOpenId()` | `POST /cgi-bin/user/convert_to_openid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.convertToOpenId()` |
| [openid转userid](https://developer.work.weixin.qq.com/document/path/90202) | `user.convertToUserId()` | `POST /cgi-bin/user/convert_to_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.convertToUserId()` |
| [创建成员](https://developer.work.weixin.qq.com/document/path/90195) [第三方](https://developer.work.weixin.qq.com/document/path/90331) | `user.create()` | `POST /cgi-bin/user/create` | ContactSyncClient、AuthorizedClient | 官方抽查 | `users.create()` |
| [删除成员](https://developer.work.weixin.qq.com/document/path/90198) [第三方](https://developer.work.weixin.qq.com/document/path/90334) | `user.delete()` | `GET /cgi-bin/user/delete` | ContactSyncClient、AuthorizedClient | 官方抽查 | `users.delete()` |
| [读取成员](https://developer.work.weixin.qq.com/document/path/90196) | `user.get()` | `GET /cgi-bin/user/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 | `users.get()` |
| [手机号获取userid](https://developer.work.weixin.qq.com/document/path/95402) | `user.getUserId()` | `POST /cgi-bin/user/getuserid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.getIdByMobile()` |
| [邮箱获取userid](https://developer.work.weixin.qq.com/document/path/95895) | `user.getUserIdByEmail()` | `POST /cgi-bin/user/get_userid_by_email` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.getIdByEmail()` |
| [通过授权码获取企业成员身份](https://developer.work.weixin.qq.com/document/path/91193) | `user.getUserInfo()` | `GET /cgi-bin/user/getuserinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.getUserInfo()` |
| [邀请成员](https://developer.work.weixin.qq.com/document/path/90975) | `user.invite()` | `POST /cgi-bin/batch/invite` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `batches.invite()` |
| [获取部门成员详情](https://developer.work.weixin.qq.com/document/path/90201) | `user.list()` | `GET /cgi-bin/user/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.list()` |
| [获取成员ID列表](https://developer.work.weixin.qq.com/document/path/96067) [第三方](https://developer.work.weixin.qq.com/document/path/96021) | `user.listId()` | `POST /cgi-bin/user/list_id` | ContactSyncClient、AuthorizedClient | 官方抽查 | `users.listIds()` |
| [获取成员授权列表](https://developer.work.weixin.qq.com/document/path/94513) | `user.listMemberAuth()` | `POST /cgi-bin/user/list_member_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.listMemberAuth()` |
| [获取选人ticket对应的用户](https://developer.work.weixin.qq.com/document/path/94894) | `user.listSelectedTicketUser()` | `POST /cgi-bin/user/list_selected_ticket_user` | AuthorizedClient | 官方抽查 | `users.listSelectedTicketUsers()` |
| [将服务商或机器人的密文成员 ID 转为企业 userid](https://developer.work.weixin.qq.com/document/path/95884) | `user.openUserIdToUserId()` | `POST /cgi-bin/batch/openuserid_to_userid` | WeCom、DownstreamClient | 存档匹配 | `batches.openUserIdToUserId()` |
| [获取部门成员](https://developer.work.weixin.qq.com/document/path/90200) | `user.simpleList()` | `GET /cgi-bin/user/simplelist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `users.simpleList()` |
| [使用二次验证](https://developer.work.weixin.qq.com/document/path/99500) | `user.tfaSucc()` | `POST /cgi-bin/user/tfa_succ` | WeCom、ContactSyncClient | 官方抽查 | `users.tfaSuccess()` |
| [更新成员](https://developer.work.weixin.qq.com/document/path/90197) [第三方](https://developer.work.weixin.qq.com/document/path/90333) | `user.update()` | `POST /cgi-bin/user/update` | ContactSyncClient、AuthorizedClient | 官方抽查 | `users.update()` |
| [将企业 userid 转为服务商的 open_userid](https://developer.work.weixin.qq.com/document/path/96516) | `user.userIdToOpenUserId()` | `POST /cgi-bin/batch/userid_to_openuserid` | CustomizedClient、AuthorizedClient | 存档匹配 | `batches.userIdToOpenUserId()` |

### department

**资源文件** [`department.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/department.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [创建部门](https://developer.work.weixin.qq.com/document/path/90205) | `department.create()` | `POST /cgi-bin/department/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `departments.create()` |
| [删除部门](https://developer.work.weixin.qq.com/document/path/90207) | `department.delete()` | `GET /cgi-bin/department/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `departments.delete()` |
| [获取单个部门详情](https://developer.work.weixin.qq.com/document/path/95351) | `department.get()` | `GET /cgi-bin/department/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `departments.get()` |
| [获取部门列表](https://developer.work.weixin.qq.com/document/path/90208) | `department.list()` | `GET /cgi-bin/department/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `departments.list()` |
| [获取子部门ID列表](https://developer.work.weixin.qq.com/document/path/95350) | `department.simpleList()` | `GET /cgi-bin/department/simplelist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `departments.simpleList()` |
| [更新部门](https://developer.work.weixin.qq.com/document/path/90206) | `department.update()` | `POST /cgi-bin/department/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `departments.update()` |

### contactSync

**资源文件** [`contact_sync.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/contact_sync.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [设置通讯录同步完成](https://developer.work.weixin.qq.com/document/path/90584) | `contactSync.finishContactSync()` | `GET /cgi-bin/sync/contact_sync_success` | ProviderClient | 存档匹配 | `sync.contactSyncSuccess()` |
| [获取异步任务结果](https://developer.work.weixin.qq.com/document/path/90983) | `contactSync.getResult()` | `GET /cgi-bin/batch/getresult` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `batches.getResult()` |
| [全量覆盖部门](https://developer.work.weixin.qq.com/document/path/90982) | `contactSync.replaceParty()` | `POST /cgi-bin/batch/replaceparty` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `batches.replaceParty()` |
| [全量覆盖成员](https://developer.work.weixin.qq.com/document/path/90981) | `contactSync.replaceUser()` | `POST /cgi-bin/batch/replaceuser` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `batches.replaceUser()` |
| [增量更新成员](https://developer.work.weixin.qq.com/document/path/90980) | `contactSync.syncUser()` | `POST /cgi-bin/batch/syncuser` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `batches.syncUser()` |

### contactExport

**资源文件** [`contact_export.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/contact_export.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [导出部门](https://developer.work.weixin.qq.com/document/path/94852) | `contactExport.exportDepartment()` | `POST /cgi-bin/export/department` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `exports.department()` |
| [导出成员](https://developer.work.weixin.qq.com/document/path/94849) | `contactExport.exportSimpleUser()` | `POST /cgi-bin/export/simple_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `exports.simpleUser()` |
| [导出标签成员](https://developer.work.weixin.qq.com/document/path/94853) | `contactExport.exportTagUser()` | `POST /cgi-bin/export/taguser` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `exports.tagUser()` |
| [导出成员详情](https://developer.work.weixin.qq.com/document/path/94851) | `contactExport.exportUser()` | `POST /cgi-bin/export/user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `exports.user()` |
| [获取导出结果](https://developer.work.weixin.qq.com/document/path/94854) | `contactExport.getResult()` | `GET /cgi-bin/export/get_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `exports.getResult()` |

### chat

**资源文件** [`chat.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/chat.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [打开个人聊天窗口schema](https://developer.work.weixin.qq.com/document/path/94345) | `chat.getLaunchCode()` | `POST /cgi-bin/get_launch_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `auth.getLaunchCode()` |

### appChat

**资源文件** [`app_chat.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/app_chat.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [创建群聊会话](https://developer.work.weixin.qq.com/document/path/90245) | `appChat.create()` | `POST /cgi-bin/appchat/create` | WeCom | 官方抽查 | `appChats.create()` |
| [获取群聊会话](https://developer.work.weixin.qq.com/document/path/98914) | `appChat.get()` | `GET /cgi-bin/appchat/get` | WeCom | 官方抽查 | `appChats.get()` |
| [应用推送消息](https://developer.work.weixin.qq.com/document/path/90248) | `appChat.send()` | `POST /cgi-bin/appchat/send` | WeCom | 官方抽查 | `appChats.send()` |
| [修改群聊会话](https://developer.work.weixin.qq.com/document/path/98913) | `appChat.update()` | `POST /cgi-bin/appchat/update` | WeCom | 官方抽查 | `appChats.update()` |

### message

**资源文件** [`message.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/message.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [撤回应用消息](https://developer.work.weixin.qq.com/document/path/94867) | `message.recall()` | `POST /cgi-bin/message/recall` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `messages.recall()` |
| [向指定成员、部门或标签发送应用消息](https://developer.work.weixin.qq.com/document/path/90236) | `message.send()` | `POST /cgi-bin/message/send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 | `messages.send()` |
| [更新模版卡片消息](https://developer.work.weixin.qq.com/document/path/94888) | `message.updateTemplateCard()` | `POST /cgi-bin/message/update_template_card` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `messages.updateTemplateCard()` |

### media

**资源文件** [`media.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/media.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [下载指定的临时素材](https://developer.work.weixin.qq.com/document/path/90254) | `media.get()` | `GET /cgi-bin/media/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 | — |
| [获取高清语音素材](https://developer.work.weixin.qq.com/document/path/90255) | `media.getJsSdk()` | `GET /cgi-bin/media/get/jssdk` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询异步任务结果](https://developer.work.weixin.qq.com/document/path/96219) | `media.getUploadByUrlResult()` | `POST /cgi-bin/media/get_upload_by_url_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [上传临时素材](https://developer.work.weixin.qq.com/document/path/90253) | `media.upload()` | `POST /cgi-bin/media/upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 | — |
| [上传附件资源](https://developer.work.weixin.qq.com/document/path/95098) | `media.uploadAttachment()` | `POST /cgi-bin/media/upload_attachment` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [生成异步上传任务](https://developer.work.weixin.qq.com/document/path/96219) | `media.uploadByUrl()` | `POST /cgi-bin/media/upload_by_url` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [上传图片](https://developer.work.weixin.qq.com/document/path/90256) | `media.uploadImg()` | `POST /cgi-bin/media/uploadimg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `media.uploadImage()` |

### webhook

**资源文件** [`webhook.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/webhook.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [通过群机器人 Webhook 发送消息](https://developer.work.weixin.qq.com/document/path/99110) | `webhook.send()` | `POST /cgi-bin/webhook/send` | WebhookClient | 官方抽查 | `send()` |
| [为群机器人上传临时文件或语音素材](https://developer.work.weixin.qq.com/document/path/99110) | `webhook.uploadMedia()` | `POST /cgi-bin/webhook/upload_media` | WebhookClient | 存档匹配 | `uploadMedia()` |

## 身份与授权

### auth

**资源文件** [`auth.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/auth.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取用户二次验证信息](https://developer.work.weixin.qq.com/document/path/99499) | `auth.getTfaInfo()` | `POST /cgi-bin/auth/get_tfa_info` | WeCom、ContactSyncClient | 官方抽查 | — |
| [获取当前企业应用的接口调用凭据](https://developer.work.weixin.qq.com/document/path/91039) | `auth.getToken()` | `GET /cgi-bin/gettoken` | WeCom、CustomizedClient、ContactSyncClient | 官方抽查 | `auth.getAccessToken()` |
| [获取访问用户敏感信息](https://developer.work.weixin.qq.com/document/path/95833) | `auth.getUserDetail()` | `POST /cgi-bin/auth/getuserdetail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取访问用户身份](https://developer.work.weixin.qq.com/document/path/91023) | `auth.getUserInfo()` | `GET /cgi-bin/auth/getuserinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |

### ticket

**资源文件** [`ticket.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/ticket.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [按类型获取应用 JS-SDK 或微信卡券签名票据](https://developer.work.weixin.qq.com/document/path/90506) | `ticket.get()` | `GET /cgi-bin/ticket/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tickets.get()` |
| [获取企业的 JS-SDK 签名票据](https://developer.work.weixin.qq.com/document/path/90506) | `ticket.getJsApiTicket()` | `GET /cgi-bin/get_jsapi_ticket` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `auth.getJsApiTicket()` |

### service

**资源文件** [`service/agent.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/agent.ts)、[`service/auth.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/auth.ts)、[`service/contact.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/contact.ts)、[`service/customer_acquisition.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/customer_acquisition.ts)、[`service/device.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/device.ts)、[`service/external_contact.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/external_contact.ts)、[`service/media.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/media.ts)、[`service/mini_program.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/mini_program.ts)、[`service/order.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/order.ts)、[`service/register.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/register.ts)、[`service/school.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/school.ts)、[`service/user.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/service/user.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取应用的管理员列表](https://developer.work.weixin.qq.com/document/path/90791) | `service.agent.getAdminList()` | `POST /cgi-bin/service/get_admin_list` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getAdminList()` |
| [获取应用二维码](https://developer.work.weixin.qq.com/document/path/95430) | `service.agent.getAppQrCode()` | `POST /cgi-bin/service/get_app_qrcode` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getAppQrCode()` |
| [安装第三方应用](https://developer.work.weixin.qq.com/document/path/92823) | `service.auth.batchAuth()` | `POST /cgi-bin/service/batch_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `service.batchAuth()` |
| [取消授权通讯录应用](https://developer.work.weixin.qq.com/document/path/92824) | `service.auth.delContactAuth()` | `GET /cgi-bin/service/del_contact_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `service.delContactAuth()` |
| [查询授权企业的应用授权信息](https://developer.work.weixin.qq.com/document/path/90604) | `service.auth.getAuthInfo()` | `POST /cgi-bin/service/get_auth_info` | AuthorizedClient | 存档匹配 | `service.getAuthInfo()` |
| [查询授权企业的应用授权信息](https://developer.work.weixin.qq.com/document/path/100779) | `service.auth.getAuthInfoV2()` | `POST /cgi-bin/service/v2/get_auth_info` | AuthorizedClient | 存档匹配 | `service.v2.getAuthInfo()` |
| [获取第三方应用在授权企业的调用凭据](https://developer.work.weixin.qq.com/document/path/90605) | `service.auth.getCorpToken()` | `POST /cgi-bin/service/get_corp_token` | AuthorizedClient | 存档匹配 | `auth.getAccessToken()` |
| [获取带参授权链接](https://developer.work.weixin.qq.com/document/path/98744) | `service.auth.getCustomizedAuthUrl()` | `POST /cgi-bin/service/get_customized_auth_url` | ProviderClient | 存档匹配 | `service.getCustomizedAuthUrl()` |
| [获取企业永久授权码](https://developer.work.weixin.qq.com/document/path/90603) | `service.auth.getPermanentCode()` | `POST /cgi-bin/service/get_permanent_code` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getPermanentCode()` |
| [用临时授权码换取企业永久授权码及授权信息](https://developer.work.weixin.qq.com/document/path/100776) | `service.auth.getPermanentCodeV2()` | `POST /cgi-bin/service/v2/get_permanent_code` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.v2.getPermanentCode()` |
| [获取预授权码](https://developer.work.weixin.qq.com/document/path/90601) | `service.auth.getPreAuthCode()` | `GET /cgi-bin/service/get_pre_auth_code` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getPreAuthCode()` |
| [获取服务商的接口调用凭据](https://developer.work.weixin.qq.com/document/path/91200) | `service.auth.getProviderToken()` | `POST /cgi-bin/service/get_provider_token` | ProviderClient | 存档匹配 | `auth.getProviderAccessToken()` |
| [获取第三方应用或代开发模板的调用凭据](https://developer.work.weixin.qq.com/document/path/90600) | `service.auth.getSuiteToken()` | `POST /cgi-bin/service/get_suite_token` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `auth.getSuiteAccessToken()` |
| [获取访问用户敏感信息](https://developer.work.weixin.qq.com/document/path/91122) | `service.auth.getUserDetail3rd()` | `POST /cgi-bin/service/auth/getuserdetail3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 | — |
| [获取访问用户身份](https://developer.work.weixin.qq.com/document/path/91121) | `service.auth.getUserInfo3rd()` | `GET /cgi-bin/service/auth/getuserinfo3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 | — |
| [设置授权配置](https://developer.work.weixin.qq.com/document/path/90602) | `service.auth.setSessionInfo()` | `POST /cgi-bin/service/set_session_info` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.setSessionInfo()` |
| [通讯录批量搜索](https://developer.work.weixin.qq.com/document/path/91844) | `service.contact.batchSearch()` | `POST /cgi-bin/service/contact/batchsearch` | ProviderClient | 存档匹配 | — |
| [corpid转换](https://developer.work.weixin.qq.com/document/path/96516) | `service.contact.corpIdToOpenCorpId()` | `POST /cgi-bin/service/corpid_to_opencorpid` | ProviderClient | 存档匹配 | `service.corpIdToOpenCorpId()` |
| [代开发应用设置迁移完成](https://developer.work.weixin.qq.com/document/path/96518) | `service.contact.finishOpenIdMigration()` | `POST /cgi-bin/service/finish_openid_migration` | ProviderClient | 存档匹配 | `service.finishOpenIdMigration()` |
| [获取异步任务结果](https://developer.work.weixin.qq.com/document/path/91882) | `service.contact.getResult()` | `GET /cgi-bin/service/batch/getresult` | ProviderClient | 存档匹配 | `service.batch.getResult()` |
| [异步通讯录id转译](https://developer.work.weixin.qq.com/document/path/91846) | `service.contact.idTranslate()` | `POST /cgi-bin/service/contact/id_translate` | ProviderClient | 存档匹配 | — |
| [通讯录单个搜索](https://developer.work.weixin.qq.com/document/path/91844) | `service.contact.search()` | `POST /cgi-bin/service/contact/search` | ProviderClient | 存档匹配 | — |
| [通讯录userid排序](https://developer.work.weixin.qq.com/document/path/92093) | `service.contact.sort()` | `POST /cgi-bin/service/contact/sort` | ProviderClient | 存档匹配 | — |
| [批量将成员 userid 转为服务商的 open_userid](https://developer.work.weixin.qq.com/document/path/97062) | `service.contact.userIdToOpenUserId()` | `POST /cgi-bin/service/batch/userid_to_openuserid` | ProviderClient | 存档匹配 | `service.batch.userIdToOpenUserId()` |
| [获取代支付流水](https://developer.work.weixin.qq.com/document/path/99602) | `service.customerAcquisition.getBillList()` | `POST /cgi-bin/service/customer_acquisition/get_bill_list` | ThirdPartyClient、AuthorizedClient | 存档匹配 | — |
| [添加设备实例](https://developer.work.weixin.qq.com/document/path/90626) | `service.device.addDevice()` | `POST /cgi-bin/service/add_device` | ProviderClient | 存档匹配 | `service.addDevice()` |
| [删除设备实例](https://developer.work.weixin.qq.com/document/path/92770) | `service.device.delDevice()` | `POST /cgi-bin/service/del_device` | ProviderClient | 存档匹配 | `service.delDevice()` |
| [上传设备日志](https://developer.work.weixin.qq.com/document/path/91475) | `service.device.fetchDeviceLog()` | `POST /cgi-bin/service/fetch_device_log` | ProviderClient | 存档匹配 | `service.fetchDeviceLog()` |
| [查询设备绑定信息](https://developer.work.weixin.qq.com/document/path/90753) | `service.device.getDeviceAuthInfo()` | `POST /cgi-bin/service/get_device_auth_info` | ProviderClient | 存档匹配 | `service.getDeviceAuthInfo()` |
| [获取设备列表](https://developer.work.weixin.qq.com/document/path/91346) | `service.device.listDevice()` | `POST /cgi-bin/service/list_device` | ProviderClient | 存档匹配 | `service.listDevice()` |
| [重置设备SecretNo](https://developer.work.weixin.qq.com/document/path/90631) | `service.device.resetSecretNo()` | `POST /cgi-bin/service/reset_secret_no` | ProviderClient | 存档匹配 | `service.resetSecretNo()` |
| [设置打印机支持状态](https://developer.work.weixin.qq.com/document/path/92782) | `service.device.setPrinterSupportState()` | `POST /cgi-bin/service/set_printer_support_state` | ProviderClient | 存档匹配 | `service.setPrinterSupportState()` |
| [设置迁移完成](https://developer.work.weixin.qq.com/document/path/96516) | `service.externalContact.finishExternalUserIdMigration()` | `POST /cgi-bin/service/externalcontact/finish_external_userid_migration` | ProviderClient | 存档匹配 | — |
| [服务商上传临时素材](https://developer.work.weixin.qq.com/document/path/99310) | `service.media.upload()` | `POST /cgi-bin/service/media/upload` | ProviderClient | 存档匹配 | — |
| [用小程序临时登录码换取用户身份和会话密钥](https://developer.work.weixin.qq.com/document/path/92423) | `service.miniProgram.jsCodeToSession()` | `GET /cgi-bin/service/miniprogram/jscode2session` | ThirdPartyClient、AuthorizedClient | 参考契约 | — |
| [充值账户余额查询](https://developer.work.weixin.qq.com/document/path/100137) | `service.order.getAccountBalance()` | `GET /cgi-bin/service/get_account_balance` | ProviderClient | 存档匹配 | `service.getAccountBalance()` |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/91909) | `service.order.getOrder()` | `POST /cgi-bin/service/get_order` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getOrder()` |
| [获取订单列表](https://developer.work.weixin.qq.com/document/path/91910) | `service.order.getOrderList()` | `POST /cgi-bin/service/get_order_list` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getOrderList()` |
| [延长试用期](https://developer.work.weixin.qq.com/document/path/91913) | `service.order.prolongTry()` | `POST /cgi-bin/service/prolong_try` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.prolongTry()` |
| [获取注册码](https://developer.work.weixin.qq.com/document/path/90581) | `service.register.getRegisterCode()` | `POST /cgi-bin/service/get_register_code` | ProviderClient | 存档匹配 | `service.getRegisterCode()` |
| [查询注册状态](https://developer.work.weixin.qq.com/document/path/90582) | `service.register.getRegisterInfo()` | `POST /cgi-bin/service/get_register_info` | ProviderClient | 存档匹配 | `service.getRegisterInfo()` |
| [获取家校访问用户身份](https://developer.work.weixin.qq.com/document/path/95790) | `service.school.getUserInfo3rd()` | `GET /cgi-bin/service/school/getuserinfo3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 | — |
| [设置企业相关配置](https://developer.work.weixin.qq.com/document/path/92821) | `service.school.setSchoolConfig()` | `POST /cgi-bin/service/set_school_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `service.setSchoolConfig()` |
| [获取登录服务商网站的用户信息](https://developer.work.weixin.qq.com/document/path/91125) | `service.user.getLoginInfo()` | `POST /cgi-bin/service/get_login_info` | ProviderClient | 存档匹配 | `service.getLoginInfo()` |
| [获取访问用户身份](https://developer.work.weixin.qq.com/document/path/91711) | `service.user.getUserInfo3rd()` | `GET /cgi-bin/service/getuserinfo3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 | `service.getUserInfo3rd()` |

### corpGroup

**资源文件** [`corp_group/corp.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/corp_group/corp.ts)、[`corp_group/corp_group.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/corp_group/corp_group.ts)、[`corp_group/rule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/corp_group/rule.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取企业上下游通讯录下的企业信息](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroup.corp.getChainCorpInfo()` | `POST /cgi-bin/corpgroup/corp/get_chain_corpinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.getChainCorpInfo()` |
| [获取企业上下游通讯录分组下的企业详情列表](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroup.corp.getChainCorpInfoList()` | `POST /cgi-bin/corpgroup/corp/get_chain_corpinfo_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.getChainCorpInfoList()` |
| [获取上下游通讯录分组](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroup.corp.getChainGroup()` | `POST /cgi-bin/corpgroup/corp/get_chain_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.getChainGroup()` |
| [获取上下游列表](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroup.corp.getChainList()` | `GET /cgi-bin/corpgroup/corp/get_chain_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.getChainList()` |
| [查询成员自定义id](https://developer.work.weixin.qq.com/document/path/97441) | `corpGroup.corp.getChainUserCustomId()` | `POST /cgi-bin/corpgroup/corp/get_chain_user_custom_id` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.getChainUserCustomId()` |
| [获取下级/下游企业的access_token](https://developer.work.weixin.qq.com/document/path/93359) | `corpGroup.corp.getToken()` | `POST /cgi-bin/corpgroup/corp/gettoken` | WeCom、CustomizedClient | 存档匹配 | `auth.getDownstreamAccessToken()` |
| [获取应用共享信息](https://developer.work.weixin.qq.com/document/path/93403) | `corpGroup.corp.listAppShareInfo()` | `POST /cgi-bin/corpgroup/corp/list_app_share_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.listAppShareInfo()` |
| [移除企业](https://developer.work.weixin.qq.com/document/path/95822) | `corpGroup.corp.removeCorp()` | `POST /cgi-bin/corpgroup/corp/remove_corp` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.corp.removeCorp()` |
| [external_userid查询pending_id](https://developer.work.weixin.qq.com/document/path/97357) | `corpGroup.externalUserIdToPendingId()` | `POST /cgi-bin/corpgroup/batch/external_userid_to_pending_id` | WeCom、CustomizedClient、DownstreamClient | 官方抽查 | `corpGroups.batch.externalUserIdToPendingId()` |
| [获取下级企业加入的上下游](https://developer.work.weixin.qq.com/document/path/97442) | `corpGroup.getCorpSharedChainList()` | `POST /cgi-bin/corpgroup/get_corp_shared_chain_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.getCorpSharedChainList()` |
| [获取异步任务结果](https://developer.work.weixin.qq.com/document/path/95823) | `corpGroup.getResult()` | `GET /cgi-bin/corpgroup/getresult` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.getResult()` |
| [批量导入上下游联系人](https://developer.work.weixin.qq.com/document/path/95821) | `corpGroup.importChainContact()` | `POST /cgi-bin/corpgroup/import_chain_contact` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.importChainContact()` |
| [将 unionid 转换为上下游已添加客户的 external_userid](https://developer.work.weixin.qq.com/document/path/95818) | `corpGroup.unionIdToExternalUserId()` | `POST /cgi-bin/corpgroup/unionid_to_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.unionIdToExternalUserId()` |
| [unionid查询pending_id](https://developer.work.weixin.qq.com/document/path/97357) | `corpGroup.unionIdToPendingId()` | `POST /cgi-bin/corpgroup/unionid_to_pending_id` | WeCom、CustomizedClient | 官方抽查 | `corpGroups.unionIdToPendingId()` |
| [新增对接规则](https://developer.work.weixin.qq.com/document/path/95634) | `corpGroup.rule.addRule()` | `POST /cgi-bin/corpgroup/rule/add_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.rule.addRule()` |
| [删除对接规则](https://developer.work.weixin.qq.com/document/path/95632) | `corpGroup.rule.deleteRule()` | `POST /cgi-bin/corpgroup/rule/delete_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.rule.deleteRule()` |
| [获取对接规则详情](https://developer.work.weixin.qq.com/document/path/95633) | `corpGroup.rule.getRuleInfo()` | `POST /cgi-bin/corpgroup/rule/get_rule_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.rule.getRuleInfo()` |
| [获取对接规则id列表](https://developer.work.weixin.qq.com/document/path/95631) | `corpGroup.rule.listIds()` | `POST /cgi-bin/corpgroup/rule/list_ids` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.rule.listIds()` |
| [更新对接规则](https://developer.work.weixin.qq.com/document/path/95635) | `corpGroup.rule.modifyRule()` | `POST /cgi-bin/corpgroup/rule/modify_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corpGroups.rule.modifyRule()` |

### aiBot

**资源文件** [`ai_bot/ai_bot.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/ai_bot/ai_bot.ts)、[`ai_bot/topic.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/ai_bot/topic.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [查询群聊同步开关](https://developer.work.weixin.qq.com/document/path/101948) | `aiBot.getCompatSync()` | `GET /cgi-bin/aibot/get_compat_sync` | BotClient | 存档匹配 | `bot.getCompatSync()` |
| [获取调用凭证](https://developer.work.weixin.qq.com/document/path/101910) | `aiBot.getToken()` | `POST /cgi-bin/aibot/get_token` | BotClient | 存档匹配 | `auth.getBotAccessToken()` |
| [使用响应码主动回复机器人消息](https://developer.work.weixin.qq.com/document/path/101138) | `aiBot.reply()` | `POST /cgi-bin/aibot/response` | BotClient | 存档匹配 | `bot.response()` |
| [修改群聊同步开关](https://developer.work.weixin.qq.com/document/path/101948) | `aiBot.setCompatSync()` | `POST /cgi-bin/aibot/set_compat_sync` | BotClient | 存档匹配 | `bot.setCompatSync()` |
| [上传分片](https://developer.work.weixin.qq.com/document/path/101917) | `aiBot.uploadMediaChunk()` | `POST /cgi-bin/aibot/upload_media_chunk` | BotClient | 存档匹配 | `bot.uploadMediaChunk()` |
| [完成上传](https://developer.work.weixin.qq.com/document/path/101917) | `aiBot.uploadMediaFinish()` | `POST /cgi-bin/aibot/upload_media_finish` | BotClient | 存档匹配 | `bot.uploadMediaFinish()` |
| [上传初始化](https://developer.work.weixin.qq.com/document/path/101917) | `aiBot.uploadMediaInit()` | `POST /cgi-bin/aibot/upload_media_init` | BotClient | 存档匹配 | `bot.uploadMediaInit()` |
| [编辑帖子/评论](https://developer.work.weixin.qq.com/document/path/101924) | `aiBot.topic.edit()` | `POST /cgi-bin/aibot/topic/edit` | BotClient | 存档匹配 | `bot.topic.edit()` |
| [获取聊天记录内容](https://developer.work.weixin.qq.com/document/path/101959) | `aiBot.topic.getChatRecord()` | `POST /cgi-bin/aibot/topic/get_chat_record` | BotClient | 存档匹配 | `bot.topic.getChatRecord()` |
| [获取指定的帖子列表和内容](https://developer.work.weixin.qq.com/document/path/101913) | `aiBot.topic.getPostList()` | `POST /cgi-bin/aibot/topic/get_post_list` | BotClient | 存档匹配 | `bot.topic.getPostList()` |
| [获取指定的评论列表和内容](https://developer.work.weixin.qq.com/document/path/101913) | `aiBot.topic.getReplyList()` | `POST /cgi-bin/aibot/topic/get_reply_list` | BotClient | 存档匹配 | `bot.topic.getReplyList()` |
| [获取搜索结果详情](https://developer.work.weixin.qq.com/document/path/101923) | `aiBot.topic.getSearchResult()` | `POST /cgi-bin/aibot/topic/get_search_result` | BotClient | 存档匹配 | `bot.topic.getSearchResult()` |
| [获取频道列表](https://developer.work.weixin.qq.com/document/path/101925) | `aiBot.topic.getTopicList()` | `POST /cgi-bin/aibot/topic/get_topic_list` | BotClient | 存档匹配 | `bot.topic.getTopicList()` |
| [获取频道成员列表](https://developer.work.weixin.qq.com/document/path/101925) | `aiBot.topic.getTopicMemberList()` | `POST /cgi-bin/aibot/topic/get_topic_member_list` | BotClient | 存档匹配 | `bot.topic.getTopicMemberList()` |
| [贴表情/取消贴表情](https://developer.work.weixin.qq.com/document/path/101915) | `aiBot.topic.postEmoji()` | `POST /cgi-bin/aibot/topic/post_emoji` | BotClient | 存档匹配 | `bot.topic.postEmoji()` |
| [撤回帖子/评论](https://developer.work.weixin.qq.com/document/path/101924) | `aiBot.topic.recall()` | `POST /cgi-bin/aibot/topic/recall` | BotClient | 存档匹配 | `bot.topic.recall()` |
| [搜索频道列表](https://developer.work.weixin.qq.com/document/path/101923) | `aiBot.topic.search()` | `POST /cgi-bin/aibot/topic/search` | BotClient | 存档匹配 | `bot.topic.search()` |
| [发送帖子](https://developer.work.weixin.qq.com/document/path/101924) | `aiBot.topic.sendPost()` | `POST /cgi-bin/aibot/topic/send_post` | BotClient | 存档匹配 | `bot.topic.sendPost()` |
| [发送评论](https://developer.work.weixin.qq.com/document/path/101915) | `aiBot.topic.sendReply()` | `POST /cgi-bin/aibot/topic/send_reply` | BotClient | 存档匹配 | `bot.topic.sendReply()` |

### openHw

**资源文件** [`open_hw/device.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/open_hw/device.ts)、[`open_hw/model.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/open_hw/model.ts)、[`open_hw/printer.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/open_hw/printer.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取设备身份识别二维码](https://developer.work.weixin.qq.com/document/path/98024) | `openHw.device.genIdDynamicQrCode()` | `POST /cgi-bin/openhw/device/gen_id_dynamic_qrcode` | HardwareClient、DeviceClient | 存档匹配 | `hardware.device.genIdDynamicQrCode()` |
| [获取设备管理二维码](https://developer.work.weixin.qq.com/document/path/98023) | `openHw.device.genLoginQrCode()` | `POST /cgi-bin/openhw/device/gen_login_qrcode` | DeviceClient | 存档匹配 | `hardware.device.genLoginQrCode()` |
| [获取设备详情](https://developer.work.weixin.qq.com/document/path/95982) | `openHw.device.getDeviceDetail()` | `POST /cgi-bin/openhw/device/get_device_detail` | HardwareClient、DeviceClient | 存档匹配 | `hardware.device.getDeviceDetail()` |
| [获取设备授权密钥](https://developer.work.weixin.qq.com/document/path/95993) | `openHw.device.getDeviceSecret()` | `POST /cgi-bin/openhw/get_device_secret` | HardwareClient、DeviceClient | 存档匹配 | `hardware.getDeviceSecret()` |
| [获取设备调用凭证](https://developer.work.weixin.qq.com/document/path/96022) | `openHw.device.getDeviceToken()` | `POST /cgi-bin/openhw/get_device_token` | DeviceClient | 存档匹配 | `auth.getDeviceAccessToken()` |
| [获取设备中指定成员的信息](https://developer.work.weixin.qq.com/document/path/96037) | `openHw.device.getUserInfoByIds()` | `POST /cgi-bin/openhw/device/get_userinfo_by_ids` | DeviceClient | 存档匹配 | `hardware.device.getUserInfoByIds()` |
| [全量获取设备成员列表](https://developer.work.weixin.qq.com/document/path/95984) | `openHw.device.getUserInfoByPage()` | `POST /cgi-bin/openhw/device/get_userinfo_by_page` | DeviceClient | 存档匹配 | `hardware.device.getUserInfoByPage()` |
| [上报门禁通行记录](https://developer.work.weixin.qq.com/document/path/95997) | `openHw.device.reportAccessData()` | `POST /cgi-bin/openhw/device/report_access_data` | DeviceClient | 存档匹配 | `hardware.device.reportAccessData()` |
| [上报成员识别信息变化结果](https://developer.work.weixin.qq.com/document/path/96000) | `openHw.device.reportBioInfoResult()` | `POST /cgi-bin/openhw/device/report_bio_info_result` | DeviceClient | 存档匹配 | `hardware.device.reportBioInfoResult()` |
| [上报考勤打卡记录](https://developer.work.weixin.qq.com/document/path/95985) | `openHw.device.reportCheckInData()` | `POST /cgi-bin/openhw/device/report_checkin_data` | DeviceClient | 存档匹配 | `hardware.device.reportCheckInData()` |
| [更新设备状态](https://developer.work.weixin.qq.com/document/path/95983) | `openHw.device.reportDeviceStatus()` | `POST /cgi-bin/openhw/device/report_device_status` | DeviceClient | 存档匹配 | `hardware.device.reportDeviceStatus()` |
| [上报设备固件升级结果](https://developer.work.weixin.qq.com/document/path/95999) | `openHw.device.reportFirmwareUpgradeResult()` | `POST /cgi-bin/openhw/device/report_firmware_upgrade_result` | DeviceClient | 存档匹配 | `hardware.device.reportFirmwareUpgradeResult()` |
| [上报远程开门结果](https://developer.work.weixin.qq.com/document/path/96048) | `openHw.device.reportRemoteOpenResult()` | `POST /cgi-bin/openhw/device/report_remote_open_result` | DeviceClient | 存档匹配 | `hardware.device.reportRemoteOpenResult()` |
| [上报体温检测记录](https://developer.work.weixin.qq.com/document/path/95986) | `openHw.device.reportTemperatureData()` | `POST /cgi-bin/openhw/device/report_temperature_data` | DeviceClient | 存档匹配 | `hardware.device.reportTemperatureData()` |
| [获取设备型号调用凭证](https://developer.work.weixin.qq.com/document/path/95992) | `openHw.model.getModelToken()` | `POST /cgi-bin/openhw/get_model_token` | HardwareClient、DeviceClient | 存档匹配 | `auth.getModelAccessToken()` |
| [录入设备](https://developer.work.weixin.qq.com/document/path/95980) | `openHw.model.registerSn()` | `POST /cgi-bin/openhw/model/register_sn` | HardwareClient、DeviceClient | 存档匹配 | `hardware.model.registerSn()` |
| [删除设备](https://developer.work.weixin.qq.com/document/path/95981) | `openHw.model.unregisterSn()` | `POST /cgi-bin/openhw/model/unregister_sn` | HardwareClient、DeviceClient | 存档匹配 | `hardware.model.unregisterSn()` |
| [获取打印文件](https://developer.work.weixin.qq.com/document/path/96408) | `openHw.printer.getPrinterJobDownloadUrl()` | `POST /cgi-bin/openhw/device/get_printer_job_download_url` | DeviceClient | 存档匹配 | `hardware.device.getPrinterJobDownloadUrl()` |
| [获取打印任务列表](https://developer.work.weixin.qq.com/document/path/96407) | `openHw.printer.getPrinterJobList()` | `POST /cgi-bin/openhw/device/get_printer_job_list` | DeviceClient | 存档匹配 | `hardware.device.getPrinterJobList()` |
| [上传扫描文件](https://developer.work.weixin.qq.com/document/path/96410) | `openHw.printer.pushScanFile()` | `POST /cgi-bin/openhw/device/push_scan_file` | DeviceClient | 存档匹配 | `hardware.device.pushScanFile()` |
| [上报打印任务状态](https://developer.work.weixin.qq.com/document/path/96409) | `openHw.printer.reportPrinterJobStatus()` | `POST /cgi-bin/openhw/device/report_printer_job_status` | DeviceClient | 存档匹配 | `hardware.device.reportPrinterJobStatus()` |
| [上报打印机状态变更](https://developer.work.weixin.qq.com/document/path/96411) | `openHw.printer.reportPrinterStatus()` | `POST /cgi-bin/openhw/device/report_printer_status` | DeviceClient | 存档匹配 | `hardware.device.reportPrinterStatus()` |
| [返回转码后的打印文件](https://developer.work.weixin.qq.com/document/path/96412) | `openHw.printer.setPrinterJobTransResult()` | `POST /cgi-bin/openhw/device/set_printer_job_trans_result` | DeviceClient | 存档匹配 | `hardware.device.setPrinterJobTransResult()` |

### miniProgram

**资源文件** [`mini_program.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/mini_program.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [用小程序临时登录码换取用户身份和会话密钥](https://developer.work.weixin.qq.com/document/path/91507) | `miniProgram.jsCodeToSession()` | `GET /cgi-bin/miniprogram/jscode2session` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `miniPrograms.jsCodeToSession()` |
| [获取下级/下游企业小程序session](https://developer.work.weixin.qq.com/document/path/93355) | `miniProgram.transferSession()` | `POST /cgi-bin/miniprogram/transfer_session` | DownstreamClient | 存档匹配 | `miniPrograms.transferSession()` |

## 企业与应用管理

### agent

**资源文件** [`agent/agent.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/agent/agent.ts)、[`agent/group.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/agent/group.ts)、[`agent/workbench.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/agent/workbench.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [自建应用迁移成代开发应用](https://developer.work.weixin.qq.com/document/path/99617) | `agent.claimCustomizedApp()` | `POST /cgi-bin/agent/claim_customized_app` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.claimCustomizedApp()` |
| [删除应用](https://developer.work.weixin.qq.com/document/path/92827) | `agent.delete()` | `POST /cgi-bin/agent/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.delete()` |
| [获取指定的应用详情](https://developer.work.weixin.qq.com/document/path/90227) | `agent.get()` | `GET /cgi-bin/agent/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.get()` |
| [获取应用管理员列表](https://developer.work.weixin.qq.com/document/path/100073) | `agent.getAdminList()` | `POST /cgi-bin/agent/get_admin_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.getAdminList()` |
| [获取应用权限详情](https://developer.work.weixin.qq.com/document/path/99052) | `agent.getPermissions()` | `POST /cgi-bin/agent/get_permissions` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.getPermissions()` |
| [获取access_token对应的应用列表](https://developer.work.weixin.qq.com/document/path/90227) | `agent.list()` | `GET /cgi-bin/agent/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.list()` |
| [自建应用迁移成代开发自建应用](https://developer.work.weixin.qq.com/document/path/96072) | `agent.migrateToCustomizedApp()` | `POST /cgi-bin/agent/migrate_to_customized_app` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.migrateToCustomizedApp()` |
| [设置应用](https://developer.work.weixin.qq.com/document/path/90228) | `agent.set()` | `POST /cgi-bin/agent/set` | WeCom、DownstreamClient | 存档匹配 | `agents.set()` |
| [设置授权应用可见范围](https://developer.work.weixin.qq.com/document/path/90583) | `agent.setScope()` | `POST /cgi-bin/agent/set_scope` | ProviderClient | 存档匹配 | `agents.setScope()` |
| [获取企业应用分组列表](https://developer.work.weixin.qq.com/document/path/92820) | `agent.group.listGroup()` | `GET /cgi-bin/agent/list_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.listGroup()` |
| [批量设置分组](https://developer.work.weixin.qq.com/document/path/92820) | `agent.group.replaceGroup()` | `POST /cgi-bin/agent/replace_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.replaceGroup()` |
| [批量设置应用在用户工作台展示的数据](https://developer.work.weixin.qq.com/document/path/92535) | `agent.workbench.batchSetWorkbenchData()` | `POST /cgi-bin/agent/batch_set_workbench_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.batchSetWorkbenchData()` |
| [获取应用在用户工作台展示的数据](https://developer.work.weixin.qq.com/document/path/92535) | `agent.workbench.getWorkbenchData()` | `POST /cgi-bin/agent/get_workbench_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.getWorkbenchData()` |
| [获取应用在工作台展示的模版](https://developer.work.weixin.qq.com/document/path/92535) | `agent.workbench.getWorkbenchTemplate()` | `POST /cgi-bin/agent/get_workbench_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.getWorkbenchTemplate()` |
| [设置应用在用户工作台展示的数据](https://developer.work.weixin.qq.com/document/path/92535) | `agent.workbench.setWorkbenchData()` | `POST /cgi-bin/agent/set_workbench_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.setWorkbenchData()` |
| [设置应用在工作台展示的模版](https://developer.work.weixin.qq.com/document/path/92535) | `agent.workbench.setWorkbenchTemplate()` | `POST /cgi-bin/agent/set_workbench_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `agents.setWorkbenchTemplate()` |

### corp

**资源文件** [`corp.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/corp.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取接口高频调用凭据](https://developer.work.weixin.qq.com/document/path/96168) | `corp.applyMassCallTicket()` | `GET /cgi-bin/corp/apply_mass_call_ticket` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corporations.applyMassCallTicket()` |
| [获取加入企业二维码](https://developer.work.weixin.qq.com/document/path/91714) | `corp.getJoinQrCode()` | `GET /cgi-bin/corp/get_join_qrcode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corporations.getJoinQrCode()` |
| [代开发应用查询迁移状态](https://developer.work.weixin.qq.com/document/path/96518) | `corp.getOpenIdMigration()` | `POST /cgi-bin/corp/get_openid_migration` | CustomizedClient、AuthorizedClient | 存档匹配 | `corporations.getOpenIdMigration()` |

### contactRule

**资源文件** [`contact_rule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/contact_rule.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [创建规则](https://developer.work.weixin.qq.com/document/path/101536) | `contactRule.create()` | `POST /cgi-bin/contactrule/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `contactRules.create()` |
| [删除规则](https://developer.work.weixin.qq.com/document/path/101540) | `contactRule.delete()` | `POST /cgi-bin/contactrule/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `contactRules.delete()` |
| [读取规则列表](https://developer.work.weixin.qq.com/document/path/101537) | `contactRule.list()` | `POST /cgi-bin/contactrule/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `contactRules.list()` |
| [修改规则](https://developer.work.weixin.qq.com/document/path/101539) | `contactRule.update()` | `POST /cgi-bin/contactrule/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `contactRules.update()` |

### idConvert

**资源文件** [`id_convert.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/id_convert.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [申请群ID的升级](https://developer.work.weixin.qq.com/document/path/99601) | `idConvert.applyToUpgradeChatId()` | `POST /cgi-bin/idconvert/apply_to_upgrade_chatid` | CustomizedClient | 存档匹配 | — |
| [批量转换升级后的客户群 ID](https://developer.work.weixin.qq.com/document/path/99601) | `idConvert.convertChatId()` | `POST /cgi-bin/idconvert/chatid` | CustomizedClient | 存档匹配 | `idConvert.chatId()` |
| [客户标签ID的转换](https://developer.work.weixin.qq.com/document/path/96169) | `idConvert.convertExternalTagId()` | `POST /cgi-bin/idconvert/external_tagid` | CustomizedClient、AuthorizedClient | 存档匹配 | `idConvert.externalTagId()` |
| [微信客服ID的转换](https://developer.work.weixin.qq.com/document/path/97064) | `idConvert.convertOpenKfId()` | `POST /cgi-bin/idconvert/open_kfid` | CustomizedClient、AuthorizedClient | 存档匹配 | `idConvert.openKfId()` |
| [tmp_external_userid的转换](https://developer.work.weixin.qq.com/document/path/98729) | `idConvert.convertTmpExternalUserId()` | `POST /cgi-bin/idconvert/convert_tmp_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [external_userid查询pending_id](https://developer.work.weixin.qq.com/document/path/95900) | `idConvert.externalUserIdToPendingId()` | `POST /cgi-bin/idconvert/batch/external_userid_to_pending_id` | CustomizedClient、AuthorizedClient | 存档匹配 | `idConvert.batch.externalUserIdToPendingId()` |
| [unionid转换为第三方external_userid](https://developer.work.weixin.qq.com/document/path/95900) | `idConvert.unionIdToExternalUserId()` | `POST /cgi-bin/idconvert/unionid_to_external_userid` | CustomizedClient、AuthorizedClient | 存档匹配 | — |
| [为代开发模板新授权的企业升级群 ID](https://developer.work.weixin.qq.com/document/path/99601) | `idConvert.upgradeChatIdForNewCorp()` | `GET /cgi-bin/idconvert/upgrade_chatid_for_new_corp` | ThirdPartyClient、AuthorizedClient | 存档匹配 | — |

### tag

**资源文件** [`tag.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/tag.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [增加标签成员](https://developer.work.weixin.qq.com/document/path/90214) | `tag.addTagUsers()` | `POST /cgi-bin/tag/addtagusers` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.addTagUsers()` |
| [创建标签](https://developer.work.weixin.qq.com/document/path/90210) | `tag.create()` | `POST /cgi-bin/tag/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.create()` |
| [删除标签成员](https://developer.work.weixin.qq.com/document/path/90215) | `tag.delTagUsers()` | `POST /cgi-bin/tag/deltagusers` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.delTagUsers()` |
| [删除标签](https://developer.work.weixin.qq.com/document/path/90212) | `tag.delete()` | `GET /cgi-bin/tag/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.delete()` |
| [获取标签成员](https://developer.work.weixin.qq.com/document/path/90213) | `tag.get()` | `GET /cgi-bin/tag/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.get()` |
| [获取标签列表](https://developer.work.weixin.qq.com/document/path/90216) | `tag.list()` | `GET /cgi-bin/tag/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.list()` |
| [更新标签名字](https://developer.work.weixin.qq.com/document/path/90211) | `tag.update()` | `POST /cgi-bin/tag/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `tags.update()` |

### menu

**资源文件** [`menu.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/menu.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [创建菜单](https://developer.work.weixin.qq.com/document/path/90231) | `menu.create()` | `POST /cgi-bin/menu/create` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `menus.create()` |
| [删除菜单](https://developer.work.weixin.qq.com/document/path/90233) | `menu.delete()` | `GET /cgi-bin/menu/delete` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `menus.delete()` |
| [获取菜单](https://developer.work.weixin.qq.com/document/path/90232) | `menu.get()` | `GET /cgi-bin/menu/get` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `menus.get()` |

## 客户联系与客服

### externalContact

**资源文件** [`external_contact/contact_way.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/contact_way.ts)、[`external_contact/customer.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/customer.ts)、[`external_contact/customer_acquisition.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/customer_acquisition.ts)、[`external_contact/customer_strategy.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/customer_strategy.ts)、[`external_contact/group_chat.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/group_chat.ts)、[`external_contact/group_message.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/group_message.ts)、[`external_contact/group_welcome_template.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/group_welcome_template.ts)、[`external_contact/intercept_rule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/intercept_rule.ts)、[`external_contact/moment.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/moment.ts)、[`external_contact/moment_strategy.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/moment_strategy.ts)、[`external_contact/product.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/product.ts)、[`external_contact/resigned.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/resigned.ts)、[`external_contact/tag.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_contact/tag.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [配置客户联系「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContact.contactWay.addContactWay()` | `POST /cgi-bin/externalcontact/add_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addContactWay()` |
| [结束临时会话](https://developer.work.weixin.qq.com/document/path/92228) | `externalContact.contactWay.closeTempChat()` | `POST /cgi-bin/externalcontact/close_temp_chat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.closeTempChat()` |
| [删除企业已配置的「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContact.contactWay.delContactWay()` | `POST /cgi-bin/externalcontact/del_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.delContactWay()` |
| [获取企业已配置的「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContact.contactWay.getContactWay()` | `POST /cgi-bin/externalcontact/get_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getContactWay()` |
| [获取企业已配置的「联系我」列表](https://developer.work.weixin.qq.com/document/path/92228) | `externalContact.contactWay.listContactWay()` | `POST /cgi-bin/externalcontact/list_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.listContactWay()` |
| [更新企业已配置的「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContact.contactWay.updateContactWay()` | `POST /cgi-bin/externalcontact/update_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.updateContactWay()` |
| [批量获取客户详情](https://developer.work.weixin.qq.com/document/path/92994) | `externalContact.customer.batchGetByUser()` | `POST /cgi-bin/externalcontact/batch/get_by_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.batch.getByUser()` |
| [手机号转外部联系人ID](https://developer.work.weixin.qq.com/document/path/92506) | `externalContact.customer.batchToExternalUserId()` | `POST /cgi-bin/externalcontact/batch_to_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.batchToExternalUserId()` |
| [检查用户是否配置了客户联系功能使用权限](https://developer.work.weixin.qq.com/document/path/96312) | `externalContact.customer.checkFollowUser()` | `POST /cgi-bin/externalcontact/check_follow_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.checkFollowUser()` |
| [获取已服务的外部联系人](https://developer.work.weixin.qq.com/document/path/99434) | `externalContact.customer.contactList()` | `POST /cgi-bin/externalcontact/contact_list` | WeCom、DownstreamClient | 存档匹配 | `externalContacts.contactList()` |
| [外部联系人openid转换](https://developer.work.weixin.qq.com/document/path/92323) | `externalContact.customer.convertToOpenId()` | `POST /cgi-bin/externalcontact/convert_to_openid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.convertToOpenId()` |
| [external_userid转换](https://developer.work.weixin.qq.com/document/path/95884) | `externalContact.customer.fromServiceExternalUserId()` | `POST /cgi-bin/externalcontact/from_service_external_userid` | WeCom、DownstreamClient | 存档匹配 | `externalContacts.fromServiceExternalUserId()` |
| [获取客户详情](https://developer.work.weixin.qq.com/document/path/92114) | `externalContact.customer.get()` | `GET /cgi-bin/externalcontact/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.get()` |
| [获取配置了客户联系功能的成员列表](https://developer.work.weixin.qq.com/document/path/92571) | `externalContact.customer.getFollowUserList()` | `GET /cgi-bin/externalcontact/get_follow_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getFollowUserList()` |
| [转换external_userid](https://developer.work.weixin.qq.com/document/path/96516) | `externalContact.customer.getNewExternalUserId()` | `POST /cgi-bin/externalcontact/get_new_external_userid` | CustomizedClient、AuthorizedClient | 存档匹配 | `externalContacts.getNewExternalUserId()` |
| [查询客户接替状态](https://developer.work.weixin.qq.com/document/path/94088) | `externalContact.customer.getTransferResult()` | `POST /cgi-bin/externalcontact/transfer_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.transferResult()` |
| [获取待分配的离职成员列表](https://developer.work.weixin.qq.com/document/path/92124) | `externalContact.customer.getUnassignedList()` | `POST /cgi-bin/externalcontact/get_unassigned_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getUnassignedList()` |
| [获取「联系客户统计」数据](https://developer.work.weixin.qq.com/document/path/92132) | `externalContact.customer.getUserBehaviorData()` | `POST /cgi-bin/externalcontact/get_user_behavior_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getUserBehaviorData()` |
| [获取客户列表](https://developer.work.weixin.qq.com/document/path/92113) | `externalContact.customer.list()` | `GET /cgi-bin/externalcontact/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.list()` |
| [修改客户备注信息](https://developer.work.weixin.qq.com/document/path/92115) | `externalContact.customer.remark()` | `POST /cgi-bin/externalcontact/remark` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.remark()` |
| [发送新客户欢迎语](https://developer.work.weixin.qq.com/document/path/92137) | `externalContact.customer.sendWelcomeMsg()` | `POST /cgi-bin/externalcontact/send_welcome_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.sendWelcomeMsg()` |
| [代开发应用external_userid转换](https://developer.work.weixin.qq.com/document/path/95195) | `externalContact.customer.toServiceExternalUserId()` | `POST /cgi-bin/externalcontact/to_service_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.toServiceExternalUserId()` |
| [离职成员的外部联系人再分配](https://developer.work.weixin.qq.com/document/path/92304) | `externalContact.customer.transfer()` | `POST /cgi-bin/externalcontact/transfer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.transfer()` |
| [分配在职成员的客户](https://developer.work.weixin.qq.com/document/path/92125) | `externalContact.customer.transferCustomer()` | `POST /cgi-bin/externalcontact/transfer_customer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.transferCustomer()` |
| [创建获客链接](https://developer.work.weixin.qq.com/document/path/97297) | `externalContact.customerAcquisition.createLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/create_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.createLink()` |
| [生成代支付key](https://developer.work.weixin.qq.com/document/path/99603) | `externalContact.customerAcquisition.createOnceKey()` | `POST /cgi-bin/externalcontact/customer_acquisition/create_once_key` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.createOnceKey()` |
| [删除获客链接](https://developer.work.weixin.qq.com/document/path/97297) | `externalContact.customerAcquisition.deleteLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/delete_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.deleteLink()` |
| [获取获客链接详情](https://developer.work.weixin.qq.com/document/path/97297) | `externalContact.customerAcquisition.get()` | `POST /cgi-bin/externalcontact/customer_acquisition/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.get()` |
| [获取成员多次收消息详情](https://developer.work.weixin.qq.com/document/path/100130) | `externalContact.customerAcquisition.getChatInfo()` | `POST /cgi-bin/externalcontact/customer_acquisition/get_chat_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.getChatInfo()` |
| [获取组件授权信息](https://developer.work.weixin.qq.com/document/path/99610) | `externalContact.customerAcquisition.getCompAuthInfo()` | `POST /cgi-bin/externalcontact/customer_acquisition/get_comp_auth_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.getCompAuthInfo()` |
| [获取由获客链接添加的客户信息](https://developer.work.weixin.qq.com/document/path/97298) | `externalContact.customerAcquisition.getCustomer()` | `POST /cgi-bin/externalcontact/customer_acquisition/customer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.customer()` |
| [获取客户可建联成员](https://developer.work.weixin.qq.com/document/path/101146) | `externalContact.customerAcquisition.getPermit()` | `GET /cgi-bin/externalcontact/customer_acquisition_app/get_permit` | AuthorizedClient | 存档匹配 | `externalContacts.customerAcquisitionApp.getPermit()` |
| [查询剩余使用量](https://developer.work.weixin.qq.com/document/path/97375) | `externalContact.customerAcquisition.getQuota()` | `GET /cgi-bin/externalcontact/customer_acquisition_quota` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisitionQuota()` |
| [查询链接使用详情](https://developer.work.weixin.qq.com/document/path/97375) | `externalContact.customerAcquisition.getStatistic()` | `POST /cgi-bin/externalcontact/customer_acquisition/statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.statistic()` |
| [获取获客链接列表](https://developer.work.weixin.qq.com/document/path/97297) | `externalContact.customerAcquisition.listLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/list_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.listLink()` |
| [编辑获客链接](https://developer.work.weixin.qq.com/document/path/97297) | `externalContact.customerAcquisition.updateLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/update_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerAcquisition.updateLink()` |
| [创建新的规则组](https://developer.work.weixin.qq.com/document/path/94883) | `externalContact.customerStrategy.create()` | `POST /cgi-bin/externalcontact/customer_strategy/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerStrategy.create()` |
| [删除规则组](https://developer.work.weixin.qq.com/document/path/94883) | `externalContact.customerStrategy.delete()` | `POST /cgi-bin/externalcontact/customer_strategy/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerStrategy.delete()` |
| [编辑规则组及其管理范围](https://developer.work.weixin.qq.com/document/path/94883) | `externalContact.customerStrategy.edit()` | `POST /cgi-bin/externalcontact/customer_strategy/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerStrategy.edit()` |
| [获取规则组详情](https://developer.work.weixin.qq.com/document/path/94883) | `externalContact.customerStrategy.get()` | `POST /cgi-bin/externalcontact/customer_strategy/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerStrategy.get()` |
| [获取规则组管理范围](https://developer.work.weixin.qq.com/document/path/94883) | `externalContact.customerStrategy.getRange()` | `POST /cgi-bin/externalcontact/customer_strategy/get_range` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerStrategy.getRange()` |
| [获取规则组列表](https://developer.work.weixin.qq.com/document/path/94883) | `externalContact.customerStrategy.list()` | `POST /cgi-bin/externalcontact/customer_strategy/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.customerStrategy.list()` |
| [配置客户群进群方式](https://developer.work.weixin.qq.com/document/path/92229) | `externalContact.groupChat.addJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/add_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.addJoinWay()` |
| [删除客户群进群方式配置](https://developer.work.weixin.qq.com/document/path/92229) | `externalContact.groupChat.delJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/del_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.delJoinWay()` |
| [获取客户群详情](https://developer.work.weixin.qq.com/document/path/92122) | `externalContact.groupChat.get()` | `POST /cgi-bin/externalcontact/groupchat/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.get()` |
| [获取客户群进群方式配置](https://developer.work.weixin.qq.com/document/path/92229) | `externalContact.groupChat.getJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/get_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.getJoinWay()` |
| [转换客户群成员external_userid](https://developer.work.weixin.qq.com/document/path/96516) | `externalContact.groupChat.getNewExternalUserId()` | `POST /cgi-bin/externalcontact/groupchat/get_new_external_userid` | CustomizedClient、AuthorizedClient | 存档匹配 | `externalContacts.groupChats.getNewExternalUserId()` |
| [获取群模板列表](https://developer.work.weixin.qq.com/document/path/92229) | `externalContact.groupChat.getRoomTemplateList()` | `POST /cgi-bin/externalcontact/groupchat/get_room_template_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.getRoomTemplateList()` |
| [按群主聚合的方式](https://developer.work.weixin.qq.com/document/path/92133) | `externalContact.groupChat.getStatistic()` | `POST /cgi-bin/externalcontact/groupchat/statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.statistic()` |
| [按自然日聚合的方式](https://developer.work.weixin.qq.com/document/path/92133) | `externalContact.groupChat.getStatisticGroupByDay()` | `POST /cgi-bin/externalcontact/groupchat/statistic_group_by_day` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.statisticGroupByDay()` |
| [获取客户群列表](https://developer.work.weixin.qq.com/document/path/92120) | `externalContact.groupChat.list()` | `POST /cgi-bin/externalcontact/groupchat/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.list()` |
| [分配在职成员的客户群](https://developer.work.weixin.qq.com/document/path/95703) | `externalContact.groupChat.onJobTransfer()` | `POST /cgi-bin/externalcontact/groupchat/onjob_transfer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.onJobTransfer()` |
| [客户群opengid转换](https://developer.work.weixin.qq.com/document/path/94822) | `externalContact.groupChat.openGidToChatId()` | `POST /cgi-bin/externalcontact/opengid_to_chatid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.openGidToChatId()` |
| [分配离职成员的客户群](https://developer.work.weixin.qq.com/document/path/92127) | `externalContact.groupChat.transfer()` | `POST /cgi-bin/externalcontact/groupchat/transfer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.transfer()` |
| [更新客户群进群方式配置](https://developer.work.weixin.qq.com/document/path/92229) | `externalContact.groupChat.updateJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/update_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupChats.updateJoinWay()` |
| [创建企业群发](https://developer.work.weixin.qq.com/document/path/92135) | `externalContact.groupMessage.addMsgTemplate()` | `POST /cgi-bin/externalcontact/add_msg_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addMsgTemplate()` |
| [停止企业群发](https://developer.work.weixin.qq.com/document/path/97611) | `externalContact.groupMessage.cancelGroupMsgSend()` | `POST /cgi-bin/externalcontact/cancel_groupmsg_send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.cancelGroupMsgSend()` |
| [获取群发记录列表](https://developer.work.weixin.qq.com/document/path/93338) | `externalContact.groupMessage.getGroupMsgListV2()` | `POST /cgi-bin/externalcontact/get_groupmsg_list_v2` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getGroupMsgListV2()` |
| [获取企业群发成员执行结果](https://developer.work.weixin.qq.com/document/path/93338) | `externalContact.groupMessage.getGroupMsgSendResult()` | `POST /cgi-bin/externalcontact/get_groupmsg_send_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getGroupMsgSendResult()` |
| [获取群发成员发送任务列表](https://developer.work.weixin.qq.com/document/path/93338) | `externalContact.groupMessage.getGroupMsgTask()` | `POST /cgi-bin/externalcontact/get_groupmsg_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getGroupMsgTask()` |
| [提醒成员群发](https://developer.work.weixin.qq.com/document/path/97610) | `externalContact.groupMessage.remindGroupMsgSend()` | `POST /cgi-bin/externalcontact/remind_groupmsg_send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.remindGroupMsgSend()` |
| [添加入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContact.groupWelcomeTemplate.add()` | `POST /cgi-bin/externalcontact/group_welcome_template/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupWelcomeTemplate.add()` |
| [删除入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContact.groupWelcomeTemplate.delete()` | `POST /cgi-bin/externalcontact/group_welcome_template/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupWelcomeTemplate.delete()` |
| [编辑入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContact.groupWelcomeTemplate.edit()` | `POST /cgi-bin/externalcontact/group_welcome_template/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupWelcomeTemplate.edit()` |
| [获取入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContact.groupWelcomeTemplate.get()` | `POST /cgi-bin/externalcontact/group_welcome_template/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.groupWelcomeTemplate.get()` |
| [新建敏感词规则](https://developer.work.weixin.qq.com/document/path/95097) | `externalContact.interceptRule.addInterceptRule()` | `POST /cgi-bin/externalcontact/add_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addInterceptRule()` |
| [删除敏感词规则](https://developer.work.weixin.qq.com/document/path/95097) | `externalContact.interceptRule.delInterceptRule()` | `POST /cgi-bin/externalcontact/del_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.delInterceptRule()` |
| [获取敏感词规则详情](https://developer.work.weixin.qq.com/document/path/95097) | `externalContact.interceptRule.getInterceptRule()` | `POST /cgi-bin/externalcontact/get_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getInterceptRule()` |
| [获取敏感词规则列表](https://developer.work.weixin.qq.com/document/path/95097) | `externalContact.interceptRule.getInterceptRuleList()` | `GET /cgi-bin/externalcontact/get_intercept_rule_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getInterceptRuleList()` |
| [修改敏感词规则](https://developer.work.weixin.qq.com/document/path/95097) | `externalContact.interceptRule.updateInterceptRule()` | `POST /cgi-bin/externalcontact/update_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.updateInterceptRule()` |
| [创建发表任务](https://developer.work.weixin.qq.com/document/path/95094) | `externalContact.moment.addMomentTask()` | `POST /cgi-bin/externalcontact/add_moment_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addMomentTask()` |
| [停止发表企业朋友圈](https://developer.work.weixin.qq.com/document/path/97612) | `externalContact.moment.cancelMomentTask()` | `POST /cgi-bin/externalcontact/cancel_moment_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.cancelMomentTask()` |
| [获取客户朋友圈的互动数据](https://developer.work.weixin.qq.com/document/path/93333) | `externalContact.moment.getMomentComments()` | `POST /cgi-bin/externalcontact/get_moment_comments` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getMomentComments()` |
| [获取客户朋友圈发表时选择的可见范围](https://developer.work.weixin.qq.com/document/path/93333) | `externalContact.moment.getMomentCustomerList()` | `POST /cgi-bin/externalcontact/get_moment_customer_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getMomentCustomerList()` |
| [获取企业全部的发表列表](https://developer.work.weixin.qq.com/document/path/93333) | `externalContact.moment.getMomentList()` | `POST /cgi-bin/externalcontact/get_moment_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getMomentList()` |
| [获取客户朋友圈发表后的可见客户列表](https://developer.work.weixin.qq.com/document/path/93333) | `externalContact.moment.getMomentSendResult()` | `POST /cgi-bin/externalcontact/get_moment_send_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getMomentSendResult()` |
| [获取客户朋友圈企业发表的列表](https://developer.work.weixin.qq.com/document/path/93333) | `externalContact.moment.getMomentTask()` | `POST /cgi-bin/externalcontact/get_moment_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getMomentTask()` |
| [获取任务创建结果](https://developer.work.weixin.qq.com/document/path/95094) | `externalContact.moment.getMomentTaskResult()` | `GET /cgi-bin/externalcontact/get_moment_task_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getMomentTaskResult()` |
| [创建新的规则组](https://developer.work.weixin.qq.com/document/path/94890) | `externalContact.momentStrategy.create()` | `POST /cgi-bin/externalcontact/moment_strategy/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.momentStrategy.create()` |
| [删除规则组](https://developer.work.weixin.qq.com/document/path/94890) | `externalContact.momentStrategy.delete()` | `POST /cgi-bin/externalcontact/moment_strategy/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.momentStrategy.delete()` |
| [编辑规则组及其管理范围](https://developer.work.weixin.qq.com/document/path/94890) | `externalContact.momentStrategy.edit()` | `POST /cgi-bin/externalcontact/moment_strategy/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.momentStrategy.edit()` |
| [获取规则组详情](https://developer.work.weixin.qq.com/document/path/94890) | `externalContact.momentStrategy.get()` | `POST /cgi-bin/externalcontact/moment_strategy/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.momentStrategy.get()` |
| [获取规则组管理范围](https://developer.work.weixin.qq.com/document/path/94890) | `externalContact.momentStrategy.getRange()` | `POST /cgi-bin/externalcontact/moment_strategy/get_range` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.momentStrategy.getRange()` |
| [获取规则组列表](https://developer.work.weixin.qq.com/document/path/94890) | `externalContact.momentStrategy.list()` | `POST /cgi-bin/externalcontact/moment_strategy/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.momentStrategy.list()` |
| [创建商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContact.product.addProductAlbum()` | `POST /cgi-bin/externalcontact/add_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addProductAlbum()` |
| [删除商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContact.product.deleteProductAlbum()` | `POST /cgi-bin/externalcontact/delete_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.deleteProductAlbum()` |
| [获取商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContact.product.getProductAlbum()` | `POST /cgi-bin/externalcontact/get_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getProductAlbum()` |
| [获取商品图册列表](https://developer.work.weixin.qq.com/document/path/95096) | `externalContact.product.getProductAlbumList()` | `POST /cgi-bin/externalcontact/get_product_album_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getProductAlbumList()` |
| [编辑商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContact.product.updateProductAlbum()` | `POST /cgi-bin/externalcontact/update_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.updateProductAlbum()` |
| [查询客户接替状态](https://developer.work.weixin.qq.com/document/path/94082) | `externalContact.resigned.getTransferResult()` | `POST /cgi-bin/externalcontact/resigned/transfer_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.resigned.transferResult()` |
| [分配离职成员的客户](https://developer.work.weixin.qq.com/document/path/94081) | `externalContact.resigned.transferCustomer()` | `POST /cgi-bin/externalcontact/resigned/transfer_customer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.resigned.transferCustomer()` |
| [添加企业客户或班级标签](https://developer.work.weixin.qq.com/document/path/92305) | `externalContact.tag.addCorpTag()` | `POST /cgi-bin/externalcontact/add_corp_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addCorpTag()` |
| [为指定规则组创建企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContact.tag.addStrategyTag()` | `POST /cgi-bin/externalcontact/add_strategy_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addStrategyTag()` |
| [删除企业客户或班级标签](https://developer.work.weixin.qq.com/document/path/92305) | `externalContact.tag.delCorpTag()` | `POST /cgi-bin/externalcontact/del_corp_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.delCorpTag()` |
| [删除指定规则组下的企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContact.tag.delStrategyTag()` | `POST /cgi-bin/externalcontact/del_strategy_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.delStrategyTag()` |
| [编辑企业客户或班级标签](https://developer.work.weixin.qq.com/document/path/92305) | `externalContact.tag.editCorpTag()` | `POST /cgi-bin/externalcontact/edit_corp_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.editCorpTag()` |
| [编辑指定规则组下的企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContact.tag.editStrategyTag()` | `POST /cgi-bin/externalcontact/edit_strategy_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.editStrategyTag()` |
| [获取企业客户或班级标签库](https://developer.work.weixin.qq.com/document/path/92305) | `externalContact.tag.getCorpTagList()` | `POST /cgi-bin/externalcontact/get_corp_tag_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getCorpTagList()` |
| [获取指定规则组下的企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContact.tag.getStrategyTagList()` | `POST /cgi-bin/externalcontact/get_strategy_tag_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getStrategyTagList()` |
| [编辑客户企业标签](https://developer.work.weixin.qq.com/document/path/92118) | `externalContact.tag.markTag()` | `POST /cgi-bin/externalcontact/mark_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.markTag()` |

### kf

**资源文件** [`kf/account.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/account.ts)、[`kf/customer.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/customer.ts)、[`kf/knowledge.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/knowledge.ts)、[`kf/message.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/message.ts)、[`kf/service_state.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/service_state.ts)、[`kf/servicer.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/servicer.ts)、[`kf/statistics.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/kf/statistics.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [添加客服账号](https://developer.work.weixin.qq.com/document/path/94662) | `kf.account.add()` | `POST /cgi-bin/kf/account/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.account.add()` |
| [获取客服账号链接](https://developer.work.weixin.qq.com/document/path/94751) | `kf.account.addContactWay()` | `POST /cgi-bin/kf/add_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.addContactWay()` |
| [删除客服账号](https://developer.work.weixin.qq.com/document/path/94663) | `kf.account.delete()` | `POST /cgi-bin/kf/account/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.account.delete()` |
| [获取客服账号列表](https://developer.work.weixin.qq.com/document/path/94661) | `kf.account.list()` | `POST /cgi-bin/kf/account/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.account.list()` |
| [修改客服账号](https://developer.work.weixin.qq.com/document/path/94664) | `kf.account.update()` | `POST /cgi-bin/kf/account/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.account.update()` |
| [获取客户基础信息](https://developer.work.weixin.qq.com/document/path/95159) | `kf.customer.batchGet()` | `POST /cgi-bin/kf/customer/batchget` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.customer.batchGet()` |
| [为客户取消推荐](https://developer.work.weixin.qq.com/document/path/94674) | `kf.customer.cancelUpgradeService()` | `POST /cgi-bin/kf/customer/cancel_upgrade_service` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.customer.cancelUpgradeService()` |
| [获取配置的专员与客户群](https://developer.work.weixin.qq.com/document/path/94674) | `kf.customer.getUpgradeServiceConfig()` | `GET /cgi-bin/kf/customer/get_upgrade_service_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.customer.getUpgradeServiceConfig()` |
| [为客户升级为专员或客户群服务](https://developer.work.weixin.qq.com/document/path/94674) | `kf.customer.upgradeService()` | `POST /cgi-bin/kf/customer/upgrade_service` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.customer.upgradeService()` |
| [添加分组](https://developer.work.weixin.qq.com/document/path/95971) | `kf.knowledge.addGroup()` | `POST /cgi-bin/kf/knowledge/add_group` | WeCom | 官方抽查 | `customerService.knowledge.addGroup()` |
| [添加问答](https://developer.work.weixin.qq.com/document/path/95972) | `kf.knowledge.addIntent()` | `POST /cgi-bin/kf/knowledge/add_intent` | WeCom | 官方抽查 | `customerService.knowledge.addIntent()` |
| [删除分组](https://developer.work.weixin.qq.com/document/path/95971) | `kf.knowledge.delGroup()` | `POST /cgi-bin/kf/knowledge/del_group` | WeCom | 官方抽查 | `customerService.knowledge.delGroup()` |
| [删除问答](https://developer.work.weixin.qq.com/document/path/95972) | `kf.knowledge.delIntent()` | `POST /cgi-bin/kf/knowledge/del_intent` | WeCom | 官方抽查 | `customerService.knowledge.delIntent()` |
| [获取分组列表](https://developer.work.weixin.qq.com/document/path/95971) | `kf.knowledge.listGroup()` | `POST /cgi-bin/kf/knowledge/list_group` | WeCom | 官方抽查 | `customerService.knowledge.listGroup()` |
| [获取问答列表](https://developer.work.weixin.qq.com/document/path/95972) | `kf.knowledge.listIntent()` | `POST /cgi-bin/kf/knowledge/list_intent` | WeCom | 官方抽查 | `customerService.knowledge.listIntent()` |
| [修改分组](https://developer.work.weixin.qq.com/document/path/95971) | `kf.knowledge.modGroup()` | `POST /cgi-bin/kf/knowledge/mod_group` | WeCom | 官方抽查 | `customerService.knowledge.modGroup()` |
| [修改问答](https://developer.work.weixin.qq.com/document/path/95972) | `kf.knowledge.modIntent()` | `POST /cgi-bin/kf/knowledge/mod_intent` | WeCom | 官方抽查 | `customerService.knowledge.modIntent()` |
| [撤回消息](https://developer.work.weixin.qq.com/document/path/96020) | `kf.message.recallMsg()` | `POST /cgi-bin/kf/recall_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.recallMsg()` |
| [发送消息](https://developer.work.weixin.qq.com/document/path/94744) | `kf.message.sendMsg()` | `POST /cgi-bin/kf/send_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.sendMsg()` |
| [发送欢迎语等事件响应消息](https://developer.work.weixin.qq.com/document/path/95122) | `kf.message.sendMsgOnEvent()` | `POST /cgi-bin/kf/send_msg_on_event` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.sendMsgOnEvent()` |
| [接收消息和事件](https://developer.work.weixin.qq.com/document/path/94745) | `kf.message.syncMsg()` | `POST /cgi-bin/kf/sync_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.syncMsg()` |
| [获取会话状态](https://developer.work.weixin.qq.com/document/path/94669) | `kf.serviceState.get()` | `POST /cgi-bin/kf/service_state/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.serviceState.get()` |
| [变更会话状态](https://developer.work.weixin.qq.com/document/path/94669) | `kf.serviceState.trans()` | `POST /cgi-bin/kf/service_state/trans` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.serviceState.trans()` |
| [添加接待人员](https://developer.work.weixin.qq.com/document/path/94646) | `kf.servicer.add()` | `POST /cgi-bin/kf/servicer/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.servicer.add()` |
| [删除接待人员](https://developer.work.weixin.qq.com/document/path/94647) | `kf.servicer.delete()` | `POST /cgi-bin/kf/servicer/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.servicer.delete()` |
| [获取接待人员列表](https://developer.work.weixin.qq.com/document/path/94645) | `kf.servicer.list()` | `GET /cgi-bin/kf/servicer/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.servicer.list()` |
| [获取「客户数据统计」企业汇总数据](https://developer.work.weixin.qq.com/document/path/95489) | `kf.statistics.getCorpStatistic()` | `POST /cgi-bin/kf/get_corp_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.getCorpStatistic()` |
| [获取「客户数据统计」接待人员明细数据](https://developer.work.weixin.qq.com/document/path/95490) | `kf.statistics.getServicerStatistic()` | `POST /cgi-bin/kf/get_servicer_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.getServicerStatistic()` |
| [获取客服数据统计](https://developer.work.weixin.qq.com/document/path/99367) | `kf.statistics.getStatistic()` | `POST /cgi-bin/kf/get_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `customerService.getStatistic()` |

### chatData

**资源文件** [`chat_data.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/chat_data.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取专区调试模式状态](https://developer.work.weixin.qq.com/document/path/100113) | `chatData.checkDebugMode()` | `POST /cgi-bin/chatdata/check_debug_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [关闭专区调试模式](https://developer.work.weixin.qq.com/document/path/100088) | `chatData.closeDebugMode()` | `POST /cgi-bin/chatdata/close_debug_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [创建专区程序调用任务](https://developer.work.weixin.qq.com/document/path/99966) | `chatData.createAsyncProgramTask()` | `POST /cgi-bin/chatdata/async_program_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `chatData.asyncProgramTask()` |
| [获取专区程序任务结果](https://developer.work.weixin.qq.com/document/path/99966) | `chatData.getAsyncProgramResult()` | `POST /cgi-bin/chatdata/async_program_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `chatData.asyncProgramResult()` |
| [获取会话存档授权成员列表](https://developer.work.weixin.qq.com/document/path/99962) | `chatData.getAuthUserList()` | `POST /cgi-bin/chatdata/get_auth_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取数据与智能专区授权信息](https://developer.work.weixin.qq.com/document/path/100244) | `chatData.getCorpAuthInfo()` | `POST /cgi-bin/chatdata/get_corp_auth_info` | CustomizedClient、AuthorizedClient | 存档匹配 | — |
| [获取成员会话组件敏感信息隐藏配置](https://developer.work.weixin.qq.com/document/path/100139) | `chatData.getHideSensitiveInfoConfig()` | `POST /cgi-bin/chatdata/get_hide_sensitiveinfo_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取当前日志打印级别](https://developer.work.weixin.qq.com/document/path/100108) | `chatData.getLogLevel()` | `POST /cgi-bin/chatdata/get_log_level` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [开启专区调试模式](https://developer.work.weixin.qq.com/document/path/100087) | `chatData.openDebugMode()` | `POST /cgi-bin/chatdata/open_debug_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置成员会话组件敏感信息隐藏配置](https://developer.work.weixin.qq.com/document/path/100139) | `chatData.setHideSensitiveInfoConfig()` | `POST /cgi-bin/chatdata/set_hide_sensitiveinfo_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置日志打印级别](https://developer.work.weixin.qq.com/document/path/100108) | `chatData.setLogLevel()` | `POST /cgi-bin/chatdata/set_log_level` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置公钥](https://developer.work.weixin.qq.com/document/path/99961) | `chatData.setPublicKey()` | `POST /cgi-bin/chatdata/set_public_key` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置专区接收回调事件](https://developer.work.weixin.qq.com/document/path/99963) | `chatData.setReceiveCallback()` | `POST /cgi-bin/chatdata/set_receive_callback` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [应用同步调用专区程序](https://developer.work.weixin.qq.com/document/path/99965) | `chatData.syncCallProgram()` | `POST /cgi-bin/chatdata/sync_call_program` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [上传临时文件到专区](https://developer.work.weixin.qq.com/document/path/100174) | `chatData.uploadMedia()` | `POST /cgi-bin/chatdata/upload_media` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |

### msgAudit

**资源文件** [`msg_audit/msg_audit.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/msg_audit/msg_audit.ts)、[`msg_audit/group_chat.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/msg_audit/group_chat.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [查询群聊中外部成员的会话存档同意情况](https://developer.work.weixin.qq.com/document/path/91782) | `msgAudit.checkRoomAgree()` | `POST /cgi-bin/msgaudit/check_room_agree` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询单聊中外部成员的会话存档同意情况](https://developer.work.weixin.qq.com/document/path/91782) | `msgAudit.checkSingleAgree()` | `POST /cgi-bin/msgaudit/check_single_agree` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取会话内容存档开启成员列表](https://developer.work.weixin.qq.com/document/path/91614) | `msgAudit.getPermitUserList()` | `POST /cgi-bin/msgaudit/get_permit_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取会话内容](https://developer.work.weixin.qq.com/document/path/91774) | `msgAudit.getRobotInfo()` | `GET /cgi-bin/msgaudit/get_robot_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取会话内容存档内部群信息](https://developer.work.weixin.qq.com/document/path/92951) | `msgAudit.groupChat.get()` | `POST /cgi-bin/msgaudit/groupchat/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `msgAudit.groupChats.get()` |

## 办公与行业应用

### oa

**资源文件** [`oa/approval.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/oa/approval.ts)、[`oa/calendar.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/oa/calendar.ts)、[`oa/journal.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/oa/journal.ts)、[`oa/meeting_room.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/oa/meeting_room.ts)、[`oa/schedule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/oa/schedule.ts)、[`oa/vacation.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/oa/vacation.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [提交审批申请](https://developer.work.weixin.qq.com/document/path/91853) | `oa.approval.applyEvent()` | `POST /cgi-bin/oa/applyevent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `oa.applyEvent()` |
| [复制/更新模板到企业](https://developer.work.weixin.qq.com/document/path/92630) | `oa.approval.copyTemplate()` | `POST /cgi-bin/oa/approval/copytemplate` | AuthorizedClient | 存档匹配 | — |
| [创建审批模板](https://developer.work.weixin.qq.com/document/path/97437) | `oa.approval.createTemplate()` | `POST /cgi-bin/oa/approval/create_template` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | — |
| [获取审批数据（旧）](https://developer.work.weixin.qq.com/document/path/91530) | `oa.approval.getApprovalData()` | `POST /cgi-bin/corp/getapprovaldata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corporations.getApprovalData()` |
| [获取审批申请详情](https://developer.work.weixin.qq.com/document/path/91983) | `oa.approval.getApprovalDetail()` | `POST /cgi-bin/oa/getapprovaldetail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `oa.getApprovalDetail()` |
| [批量获取审批单号](https://developer.work.weixin.qq.com/document/path/91816) | `oa.approval.getApprovalInfo()` | `POST /cgi-bin/oa/getapprovalinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `oa.getApprovalInfo()` |
| [查询应用审批单的当前状态](https://developer.work.weixin.qq.com/document/path/90269) | `oa.approval.getOpenApprovalData()` | `POST /cgi-bin/corp/getopenapprovaldata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `corporations.getOpenApprovalData()` |
| [获取审批模板详情](https://developer.work.weixin.qq.com/document/path/91982) | `oa.approval.getTemplateDetail()` | `POST /cgi-bin/oa/gettemplatedetail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `oa.getTemplateDetail()` |
| [更新审批模板](https://developer.work.weixin.qq.com/document/path/97438) | `oa.approval.updateTemplate()` | `POST /cgi-bin/oa/approval/update_template` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | — |
| [创建日历](https://developer.work.weixin.qq.com/document/path/92618) | `oa.calendar.add()` | `POST /cgi-bin/oa/calendar/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除日历](https://developer.work.weixin.qq.com/document/path/92620) | `oa.calendar.delete()` | `POST /cgi-bin/oa/calendar/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取日历](https://developer.work.weixin.qq.com/document/path/92621) | `oa.calendar.get()` | `POST /cgi-bin/oa/calendar/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更新日历](https://developer.work.weixin.qq.com/document/path/92619) | `oa.calendar.update()` | `POST /cgi-bin/oa/calendar/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [下载微盘文件](https://developer.work.weixin.qq.com/document/path/98021) | `oa.journal.downloadWeDriveFile()` | `POST /cgi-bin/oa/journal/download_wedrive_file` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取汇报记录详情](https://developer.work.weixin.qq.com/document/path/93394) | `oa.journal.getRecordDetail()` | `POST /cgi-bin/oa/journal/get_record_detail` | WeCom、DownstreamClient | 存档匹配 | — |
| [批量获取汇报记录单号](https://developer.work.weixin.qq.com/document/path/93393) | `oa.journal.getRecordList()` | `POST /cgi-bin/oa/journal/get_record_list` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取汇报统计数据](https://developer.work.weixin.qq.com/document/path/93395) | `oa.journal.getStatList()` | `POST /cgi-bin/oa/journal/get_stat_list` | WeCom、DownstreamClient | 存档匹配 | — |
| [添加会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.add()` | `POST /cgi-bin/oa/meetingroom/add` | WeCom | 官方抽查 | — |
| [预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.book()` | `POST /cgi-bin/oa/meetingroom/book` | WeCom | 官方抽查 | — |
| [通过会议预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.bookByMeeting()` | `POST /cgi-bin/oa/meetingroom/book_by_meeting` | WeCom | 官方抽查 | — |
| [通过日程预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.bookBySchedule()` | `POST /cgi-bin/oa/meetingroom/book_by_schedule` | WeCom | 官方抽查 | — |
| [取消预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.cancelBook()` | `POST /cgi-bin/oa/meetingroom/cancel_book` | WeCom | 官方抽查 | — |
| [删除会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.delete()` | `POST /cgi-bin/oa/meetingroom/del` | WeCom | 官方抽查 | — |
| [编辑会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.edit()` | `POST /cgi-bin/oa/meetingroom/edit` | WeCom | 官方抽查 | — |
| [根据会议室预定ID查询预定详情](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.getBookingDetail()` | `POST /cgi-bin/oa/meetingroom/bookinfo/get` | WeCom | 官方抽查 | `oa.meetingRoom.bookInfo.get()` |
| [查询会议室的预定信息](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.getBookingInfo()` | `POST /cgi-bin/oa/meetingroom/get_booking_info` | WeCom | 官方抽查 | — |
| [查询会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.list()` | `POST /cgi-bin/oa/meetingroom/list` | WeCom | 官方抽查 | — |
| [创建日程](https://developer.work.weixin.qq.com/document/path/92622) | `oa.schedule.add()` | `POST /cgi-bin/oa/schedule/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [新增日程参与者](https://developer.work.weixin.qq.com/document/path/97721) | `oa.schedule.addAttendees()` | `POST /cgi-bin/oa/schedule/add_attendees` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除日程参与者](https://developer.work.weixin.qq.com/document/path/97722) | `oa.schedule.delAttendees()` | `POST /cgi-bin/oa/schedule/del_attendees` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [取消日程](https://developer.work.weixin.qq.com/document/path/92625) | `oa.schedule.delete()` | `POST /cgi-bin/oa/schedule/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取日程](https://developer.work.weixin.qq.com/document/path/92624) | `oa.schedule.get()` | `POST /cgi-bin/oa/schedule/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取日历下的日程列表](https://developer.work.weixin.qq.com/document/path/92626) | `oa.schedule.getByCalendar()` | `POST /cgi-bin/oa/schedule/get_by_calendar` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更新日程](https://developer.work.weixin.qq.com/document/path/92623) | `oa.schedule.update()` | `POST /cgi-bin/oa/schedule/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取企业假期管理配置](https://developer.work.weixin.qq.com/document/path/93375) | `oa.vacation.getCorpConf()` | `GET /cgi-bin/oa/vacation/getcorpconf` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取成员假期余额](https://developer.work.weixin.qq.com/document/path/93376) | `oa.vacation.getUserVacationQuota()` | `POST /cgi-bin/oa/vacation/getuservacationquota` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [修改成员假期余额](https://developer.work.weixin.qq.com/document/path/93377) | `oa.vacation.setOneUserQuota()` | `POST /cgi-bin/oa/vacation/setoneuserquota` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |

### checkIn

**资源文件** [`check_in/record.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/check_in/record.ts)、[`check_in/rule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/check_in/rule.ts)、[`check_in/schedule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/check_in/schedule.ts)、[`check_in/user.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/check_in/user.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [添加打卡记录](https://developer.work.weixin.qq.com/document/path/99647) | `checkIn.record.addCheckInRecord()` | `POST /cgi-bin/checkin/add_checkin_record` | WeCom、DownstreamClient | 存档匹配 | `checkIn.addCheckInRecord()` |
| [获取打卡记录数据](https://developer.work.weixin.qq.com/document/path/90262) | `checkIn.record.getCheckInData()` | `POST /cgi-bin/checkin/getcheckindata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `checkIn.getCheckInData()` |
| [获取打卡日报数据](https://developer.work.weixin.qq.com/document/path/93374) | `checkIn.record.getCheckInDayData()` | `POST /cgi-bin/checkin/getcheckin_daydata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `checkIn.getCheckInDayData()` |
| [获取打卡月报数据](https://developer.work.weixin.qq.com/document/path/93387) | `checkIn.record.getCheckInMonthData()` | `POST /cgi-bin/checkin/getcheckin_monthdata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `checkIn.getCheckInMonthData()` |
| [为打卡人员补卡](https://developer.work.weixin.qq.com/document/path/95803) | `checkIn.record.punchCorrection()` | `POST /cgi-bin/checkin/punch_correction` | WeCom、DownstreamClient | 存档匹配 | `checkIn.punchCorrection()` |
| [创建打卡规则](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.rule.addCheckInOption()` | `POST /cgi-bin/checkin/add_checkin_option` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `checkIn.addCheckInOption()` |
| [清空打卡规则数组元素](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.rule.clearCheckInOptionArrayField()` | `POST /cgi-bin/checkin/clear_checkin_option_array_field` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `checkIn.clearCheckInOptionArrayField()` |
| [删除打卡规则](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.rule.delCheckInOption()` | `POST /cgi-bin/checkin/del_checkin_option` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `checkIn.delCheckInOption()` |
| [获取员工打卡规则](https://developer.work.weixin.qq.com/document/path/90263) | `checkIn.rule.getCheckInOption()` | `POST /cgi-bin/checkin/getcheckinoption` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `checkIn.getCheckInOption()` |
| [获取企业所有打卡规则](https://developer.work.weixin.qq.com/document/path/93384) | `checkIn.rule.getCorpCheckInOption()` | `POST /cgi-bin/checkin/getcorpcheckinoption` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `checkIn.getCorpCheckInOption()` |
| [修改打卡规则](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.rule.updateCheckInOption()` | `POST /cgi-bin/checkin/update_checkin_option` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `checkIn.updateCheckInOption()` |
| [获取打卡人员排班信息](https://developer.work.weixin.qq.com/document/path/93380) | `checkIn.schedule.getCheckInScheduleList()` | `POST /cgi-bin/checkin/getcheckinschedulist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `checkIn.getCheckInScheduleList()` |
| [为打卡人员排班](https://developer.work.weixin.qq.com/document/path/93385) | `checkIn.schedule.setCheckInScheduleList()` | `POST /cgi-bin/checkin/setcheckinschedulist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `checkIn.setCheckInScheduleList()` |
| [录入打卡人员人脸信息](https://developer.work.weixin.qq.com/document/path/93378) | `checkIn.user.addCheckInUserFace()` | `POST /cgi-bin/checkin/addcheckinuserface` | WeCom、DownstreamClient | 存档匹配 | `checkIn.addCheckInUserFace()` |

### hr

**资源文件** [`hr.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/hr.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取员工字段配置](https://developer.work.weixin.qq.com/document/path/99131) | `hr.getFields()` | `GET /cgi-bin/hr/get_fields` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取员工花名册信息](https://developer.work.weixin.qq.com/document/path/99132) | `hr.getStaffInfo()` | `POST /cgi-bin/hr/get_staff_info` | WeCom、DownstreamClient | 存档匹配 | — |
| [更新员工花名册信息](https://developer.work.weixin.qq.com/document/path/99133) | `hr.updateStaffInfo()` | `POST /cgi-bin/hr/update_staff_info` | WeCom、DownstreamClient | 存档匹配 | — |

### school

**资源文件** [`school/agent.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/agent.ts)、[`school/department.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/department.ts)、[`school/follow_rule.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/follow_rule.ts)、[`school/school.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/school.ts)、[`school/living.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/living.ts)、[`school/notification.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/notification.ts)、[`school/parent.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/parent.ts)、[`school/payment.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/payment.ts)、[`school/student.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/student.ts)、[`school/user.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/school/user.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取可使用的家长范围](https://developer.work.weixin.qq.com/document/path/94895) | `school.agent.getAllowScope()` | `GET /cgi-bin/school/agent/get_allow_scope` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置家长可使用的应用](https://developer.work.weixin.qq.com/document/path/92822) | `school.agent.setParentVisibleAgent()` | `POST /cgi-bin/school/set_parent_visible_agent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.setParentVisibleAgent()` |
| [创建部门](https://developer.work.weixin.qq.com/document/path/92340) | `school.department.create()` | `POST /cgi-bin/school/department/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除部门](https://developer.work.weixin.qq.com/document/path/92342) | `school.department.delete()` | `GET /cgi-bin/school/department/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取部门列表](https://developer.work.weixin.qq.com/document/path/92343) | `school.department.list()` | `GET /cgi-bin/school/department/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更新部门](https://developer.work.weixin.qq.com/document/path/92341) | `school.department.update()` | `POST /cgi-bin/school/department/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [添加规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `school.followRule.addFollowRule()` | `POST /cgi-bin/externalcontact/add_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addFollowRule()` |
| [删除规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `school.followRule.delFollowRule()` | `POST /cgi-bin/externalcontact/del_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.delFollowRule()` |
| [编辑规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `school.followRule.editFollowRule()` | `POST /cgi-bin/externalcontact/edit_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.editFollowRule()` |
| [获取家长可添加老师的规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `school.followRule.listFollowRule()` | `GET /cgi-bin/externalcontact/list_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.listFollowRule()` |
| [获取创建方式](https://developer.work.weixin.qq.com/document/path/92430) | `school.getChatCreateMode()` | `GET /cgi-bin/school/get_chat_create_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取「老师可查看班级」的模式](https://developer.work.weixin.qq.com/document/path/92652) | `school.getTeacherViewMode()` | `GET /cgi-bin/school/get_teacher_view_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置家校通讯录自动同步模式](https://developer.work.weixin.qq.com/document/path/92345) | `school.setArchSyncMode()` | `POST /cgi-bin/school/set_arch_sync_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置创建方式](https://developer.work.weixin.qq.com/document/path/92430) | `school.setChatCreateMode()` | `POST /cgi-bin/school/set_chat_create_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置「老师可查看班级」的模式](https://developer.work.weixin.qq.com/document/path/92652) | `school.setTeacherViewMode()` | `POST /cgi-bin/school/set_teacher_view_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [修改自动升年级的配置](https://developer.work.weixin.qq.com/document/path/92949) | `school.setUpgradeInfo()` | `POST /cgi-bin/school/set_upgrade_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取直播详情](https://developer.work.weixin.qq.com/document/path/93740) | `school.living.getLivingInfo()` | `GET /cgi-bin/school/living/get_living_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取未观看直播统计](https://developer.work.weixin.qq.com/document/path/93742) | `school.living.getUnwatchStat()` | `POST /cgi-bin/school/living/get_unwatch_stat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取未观看直播统计V2](https://developer.work.weixin.qq.com/document/path/95795) | `school.living.getUnwatchStatV2()` | `POST /cgi-bin/school/living/get_unwatch_stat_v2` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取观看直播统计](https://developer.work.weixin.qq.com/document/path/93741) | `school.living.getWatchStat()` | `POST /cgi-bin/school/living/get_watch_stat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取观看直播统计V2](https://developer.work.weixin.qq.com/document/path/95793) | `school.living.getWatchStatV2()` | `POST /cgi-bin/school/living/get_watch_stat_v2` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [批量导入家长](https://developer.work.weixin.qq.com/document/path/92310) | `school.notification.addPendingSubsciber()` | `POST /cgi-bin/externalcontact/add_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.addPendingSubsciber()` |
| [批量删除家长](https://developer.work.weixin.qq.com/document/path/92310) | `school.notification.delPendingSubsciber()` | `POST /cgi-bin/externalcontact/del_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.delPendingSubsciber()` |
| [编辑已关注「学校通知」的家长](https://developer.work.weixin.qq.com/document/path/92308) | `school.notification.editSubscriber()` | `POST /cgi-bin/externalcontact/edit_subscriber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.editSubscriber()` |
| [获取家长信息](https://developer.work.weixin.qq.com/document/path/92310) | `school.notification.getPendingSubsciber()` | `POST /cgi-bin/externalcontact/get_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getPendingSubsciber()` |
| [获取关注「学校通知」的模式](https://developer.work.weixin.qq.com/document/path/92318) | `school.notification.getSubscribeMode()` | `GET /cgi-bin/externalcontact/get_subscribe_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getSubscribeMode()` |
| [获取「学校通知」二维码](https://developer.work.weixin.qq.com/document/path/92320) | `school.notification.getSubscribeQrCode()` | `GET /cgi-bin/externalcontact/get_subscribe_qr_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.getSubscribeQrCode()` |
| [获取家长列表](https://developer.work.weixin.qq.com/document/path/92310) | `school.notification.listPendingSubsciber()` | `POST /cgi-bin/externalcontact/list_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.listPendingSubsciber()` |
| [获取已关注「学校通知」的家长列表](https://developer.work.weixin.qq.com/document/path/92288) | `school.notification.listSubscriber()` | `POST /cgi-bin/externalcontact/list_subscriber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.listSubscriber()` |
| [移除已关注「学校通知」的家长](https://developer.work.weixin.qq.com/document/path/92309) | `school.notification.removeSubscriber()` | `POST /cgi-bin/externalcontact/remove_subscriber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.removeSubscriber()` |
| [发送「学校通知」](https://developer.work.weixin.qq.com/document/path/91609) | `school.notification.send()` | `POST /cgi-bin/externalcontact/message/send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.message.send()` |
| [设置关注「学校通知」的模式](https://developer.work.weixin.qq.com/document/path/92318) | `school.notification.setSubscribeMode()` | `POST /cgi-bin/externalcontact/set_subscribe_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.setSubscribeMode()` |
| [修改家长信息](https://developer.work.weixin.qq.com/document/path/92310) | `school.notification.updatePendingSubsciber()` | `POST /cgi-bin/externalcontact/update_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `externalContacts.updatePendingSubsciber()` |
| [批量创建家长](https://developer.work.weixin.qq.com/document/path/92334) | `school.parent.batchCreateParent()` | `POST /cgi-bin/school/user/batch_create_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.batchCreateParent()` |
| [批量删除家长](https://developer.work.weixin.qq.com/document/path/92335) | `school.parent.batchDeleteParent()` | `POST /cgi-bin/school/user/batch_delete_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.batchDeleteParent()` |
| [批量更新家长](https://developer.work.weixin.qq.com/document/path/92336) | `school.parent.batchUpdateParent()` | `POST /cgi-bin/school/user/batch_update_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.batchUpdateParent()` |
| [创建家长](https://developer.work.weixin.qq.com/document/path/92331) | `school.parent.createParent()` | `POST /cgi-bin/school/user/create_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.createParent()` |
| [删除家长](https://developer.work.weixin.qq.com/document/path/92332) | `school.parent.deleteParent()` | `GET /cgi-bin/school/user/delete_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.deleteParent()` |
| [获取部门家长详情](https://developer.work.weixin.qq.com/document/path/92446) | `school.parent.listParent()` | `GET /cgi-bin/school/user/list_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.listParent()` |
| [更新家长](https://developer.work.weixin.qq.com/document/path/92333) | `school.parent.updateParent()` | `POST /cgi-bin/school/user/update_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.updateParent()` |
| [获取学生付款结果](https://developer.work.weixin.qq.com/document/path/94470) | `school.payment.getPaymentResult()` | `POST /cgi-bin/school/get_payment_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.getPaymentResult()` |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/94471) | `school.payment.getTrade()` | `POST /cgi-bin/school/get_trade` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.getTrade()` |
| [批量创建学生](https://developer.work.weixin.qq.com/document/path/92328) | `school.student.batchCreateStudent()` | `POST /cgi-bin/school/user/batch_create_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.batchCreateStudent()` |
| [批量删除学生](https://developer.work.weixin.qq.com/document/path/92329) | `school.student.batchDeleteStudent()` | `POST /cgi-bin/school/user/batch_delete_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.batchDeleteStudent()` |
| [批量更新学生](https://developer.work.weixin.qq.com/document/path/92330) | `school.student.batchUpdateStudent()` | `POST /cgi-bin/school/user/batch_update_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.batchUpdateStudent()` |
| [创建学生](https://developer.work.weixin.qq.com/document/path/92325) | `school.student.createStudent()` | `POST /cgi-bin/school/user/create_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.createStudent()` |
| [删除学生](https://developer.work.weixin.qq.com/document/path/92326) | `school.student.deleteStudent()` | `GET /cgi-bin/school/user/delete_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.deleteStudent()` |
| [获取部门学生详情](https://developer.work.weixin.qq.com/document/path/92338) | `school.student.list()` | `GET /cgi-bin/school/user/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.list()` |
| [更新学生](https://developer.work.weixin.qq.com/document/path/92327) | `school.student.updateStudent()` | `POST /cgi-bin/school/user/update_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.user.updateStudent()` |
| [读取学生或家长](https://developer.work.weixin.qq.com/document/path/92337) | `school.user.get()` | `GET /cgi-bin/school/user/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取企业成员健康码](https://developer.work.weixin.qq.com/document/path/96794) | `school.user.getHealthQrCode()` | `POST /cgi-bin/school/user/get_health_qrcode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取企业成员健康信息](https://developer.work.weixin.qq.com/document/path/96793) | `school.user.getTeacherCustomizeHealthInfo()` | `POST /cgi-bin/school/user/get_teacher_customize_health_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取家校访问用户身份](https://developer.work.weixin.qq.com/document/path/95791) | `school.user.getUserInfo()` | `GET /cgi-bin/school/getuserinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `school.getUserInfo()` |

### health

**资源文件** [`health.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/health.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取健康上报使用统计](https://developer.work.weixin.qq.com/document/path/93676) | `health.getHealthReportStat()` | `POST /cgi-bin/health/get_health_report_stat` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取用户填写答案](https://developer.work.weixin.qq.com/document/path/93679) | `health.getReportAnswer()` | `POST /cgi-bin/health/get_report_answer` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取健康上报任务ID列表](https://developer.work.weixin.qq.com/document/path/93677) | `health.getReportJobIds()` | `POST /cgi-bin/health/get_report_jobids` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取健康上报任务详情](https://developer.work.weixin.qq.com/document/path/93678) | `health.getReportJobInfo()` | `POST /cgi-bin/health/get_report_job_info` | WeCom、DownstreamClient | 存档匹配 | — |

### report

**资源文件** [`report/grid.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/report/grid.ts)、[`report/patrol.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/report/patrol.ts)、[`report/resident.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/report/resident.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [添加网格](https://developer.work.weixin.qq.com/document/path/94478) | `report.grid.add()` | `POST /cgi-bin/report/grid/add` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.add()` |
| [添加事件类别](https://developer.work.weixin.qq.com/document/path/94536) | `report.grid.addCata()` | `POST /cgi-bin/report/grid/add_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.addCata()` |
| [删除网格](https://developer.work.weixin.qq.com/document/path/94480) | `report.grid.delete()` | `POST /cgi-bin/report/grid/delete` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.delete()` |
| [删除事件类别](https://developer.work.weixin.qq.com/document/path/94538) | `report.grid.deleteCata()` | `POST /cgi-bin/report/grid/delete_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.deleteCata()` |
| [获取用户负责及参与的网格列表](https://developer.work.weixin.qq.com/document/path/94482) | `report.grid.getUserGridInfo()` | `POST /cgi-bin/report/grid/get_user_grid_info` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.getUserGridInfo()` |
| [获取网格列表](https://developer.work.weixin.qq.com/document/path/94481) | `report.grid.list()` | `POST /cgi-bin/report/grid/list` | WeCom、DownstreamClient | 存档匹配 | `reports.grid.list()` |
| [获取事件类别列表](https://developer.work.weixin.qq.com/document/path/94540) | `report.grid.listCata()` | `POST /cgi-bin/report/grid/list_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.listCata()` |
| [编辑网格](https://developer.work.weixin.qq.com/document/path/94479) | `report.grid.update()` | `POST /cgi-bin/report/grid/update` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.update()` |
| [修改事件类别](https://developer.work.weixin.qq.com/document/path/94537) | `report.grid.updateCata()` | `POST /cgi-bin/report/grid/update_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 | `reports.grid.updateCata()` |
| [获取上报事件分类统计](https://developer.work.weixin.qq.com/document/path/93534) | `report.patrol.getCategoryStatistic()` | `POST /cgi-bin/report/patrol/category_statistic` | WeCom、DownstreamClient | 存档匹配 | `reports.patrol.categoryStatistic()` |
| [获取单位巡查上报数据统计](https://developer.work.weixin.qq.com/document/path/93532) | `report.patrol.getCorpStatus()` | `POST /cgi-bin/report/patrol/get_corp_status` | WeCom、DownstreamClient | 存档匹配 | `reports.patrol.getCorpStatus()` |
| [获取配置的网格及网格负责人](https://developer.work.weixin.qq.com/document/path/93531) | `report.patrol.getGridInfo()` | `GET /cgi-bin/report/patrol/get_grid_info` | WeCom、DownstreamClient | 存档匹配 | `reports.patrol.getGridInfo()` |
| [获取巡查上报的事件详情信息](https://developer.work.weixin.qq.com/document/path/93535) | `report.patrol.getOrderInfo()` | `POST /cgi-bin/report/patrol/get_order_info` | WeCom、DownstreamClient | 存档匹配 | `reports.patrol.getOrderInfo()` |
| [获取巡查上报事件列表](https://developer.work.weixin.qq.com/document/path/93536) | `report.patrol.getOrderList()` | `POST /cgi-bin/report/patrol/get_order_list` | WeCom、DownstreamClient | 存档匹配 | `reports.patrol.getOrderList()` |
| [获取个人巡查上报数据统计](https://developer.work.weixin.qq.com/document/path/93533) | `report.patrol.getUserStatus()` | `POST /cgi-bin/report/patrol/get_user_status` | WeCom、DownstreamClient | 存档匹配 | `reports.patrol.getUserStatus()` |
| [获取上报事件分类统计](https://developer.work.weixin.qq.com/document/path/93517) | `report.resident.getCategoryStatistic()` | `POST /cgi-bin/report/resident/category_statistic` | WeCom、DownstreamClient | 存档匹配 | `reports.resident.categoryStatistic()` |
| [获取单位居民上报数据统计](https://developer.work.weixin.qq.com/document/path/93515) | `report.resident.getCorpStatus()` | `POST /cgi-bin/report/resident/get_corp_status` | WeCom、DownstreamClient | 存档匹配 | `reports.resident.getCorpStatus()` |
| [获取配置的网格及网格负责人](https://developer.work.weixin.qq.com/document/path/93514) | `report.resident.getGridInfo()` | `GET /cgi-bin/report/resident/get_grid_info` | WeCom、DownstreamClient | 存档匹配 | `reports.resident.getGridInfo()` |
| [获取居民上报的事件详情信息](https://developer.work.weixin.qq.com/document/path/93519) | `report.resident.getOrderInfo()` | `POST /cgi-bin/report/resident/get_order_info` | WeCom、DownstreamClient | 存档匹配 | `reports.resident.getOrderInfo()` |
| [获取居民上报事件列表](https://developer.work.weixin.qq.com/document/path/93518) | `report.resident.getOrderList()` | `POST /cgi-bin/report/resident/get_order_list` | WeCom、DownstreamClient | 存档匹配 | `reports.resident.getOrderList()` |
| [获取个人居民上报数据统计](https://developer.work.weixin.qq.com/document/path/93516) | `report.resident.getUserStatus()` | `POST /cgi-bin/report/resident/get_user_status` | WeCom、DownstreamClient | 存档匹配 | `reports.resident.getUserStatus()` |

### exmail

**资源文件** [`exmail/account.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/account.ts)、[`exmail/app.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/app.ts)、[`exmail/group.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/group.ts)、[`exmail/mail.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/mail.ts)、[`exmail/public_mail.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/public_mail.ts)、[`exmail/user_option.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/user_option.ts)、[`exmail/vip.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/exmail/vip.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [禁用/启用邮箱账号](https://developer.work.weixin.qq.com/document/path/95512) | `exmail.account.actEmail()` | `POST /cgi-bin/exmail/account/act_email` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [发送普通邮件](https://developer.work.weixin.qq.com/document/path/97445) | `exmail.app.composeSend()` | `POST /cgi-bin/exmail/app/compose_send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询应用邮箱账号](https://developer.work.weixin.qq.com/document/path/97991) | `exmail.app.getEmailAlias()` | `POST /cgi-bin/exmail/app/get_email_alias` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取收件箱邮件列表](https://developer.work.weixin.qq.com/document/path/97369) | `exmail.app.getMailList()` | `POST /cgi-bin/exmail/app/get_mail_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取邮件内容](https://developer.work.weixin.qq.com/document/path/97979) | `exmail.app.readMail()` | `POST /cgi-bin/exmail/app/read_mail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更新应用邮箱账号](https://developer.work.weixin.qq.com/document/path/97373) | `exmail.app.updateEmailAlias()` | `POST /cgi-bin/exmail/app/update_email_alias` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [创建邮件群组](https://developer.work.weixin.qq.com/document/path/95510) | `exmail.group.create()` | `POST /cgi-bin/exmail/group/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除邮件群组](https://developer.work.weixin.qq.com/document/path/97996) | `exmail.group.delete()` | `POST /cgi-bin/exmail/group/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取邮件群组详情](https://developer.work.weixin.qq.com/document/path/97997) | `exmail.group.get()` | `GET /cgi-bin/exmail/group/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [模糊搜索邮件群组](https://developer.work.weixin.qq.com/document/path/97998) | `exmail.group.search()` | `GET /cgi-bin/exmail/group/search` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更新邮件群组](https://developer.work.weixin.qq.com/document/path/97995) | `exmail.group.update()` | `POST /cgi-bin/exmail/group/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取邮件未读数](https://developer.work.weixin.qq.com/document/path/95514) | `exmail.mail.getNewCount()` | `POST /cgi-bin/exmail/mail/get_newcount` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [创建公共邮箱](https://developer.work.weixin.qq.com/document/path/95511) | `exmail.publicMail.create()` | `POST /cgi-bin/exmail/publicmail/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除公共邮箱](https://developer.work.weixin.qq.com/document/path/98001) | `exmail.publicMail.delete()` | `POST /cgi-bin/exmail/publicmail/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除客户端专用密码](https://developer.work.weixin.qq.com/document/path/100184) | `exmail.publicMail.deleteAuthCode()` | `POST /cgi-bin/exmail/publicmail/delete_auth_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取公共邮箱详情](https://developer.work.weixin.qq.com/document/path/98002) | `exmail.publicMail.get()` | `POST /cgi-bin/exmail/publicmail/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取客户端专用密码列表](https://developer.work.weixin.qq.com/document/path/100183) | `exmail.publicMail.getAuthCodeList()` | `POST /cgi-bin/exmail/publicmail/get_auth_code_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [模糊搜索公共邮箱](https://developer.work.weixin.qq.com/document/path/98003) | `exmail.publicMail.search()` | `GET /cgi-bin/exmail/publicmail/search` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更新公共邮箱](https://developer.work.weixin.qq.com/document/path/98000) | `exmail.publicMail.update()` | `POST /cgi-bin/exmail/publicmail/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取用户功能属性](https://developer.work.weixin.qq.com/document/path/95513) | `exmail.userOption.get()` | `POST /cgi-bin/exmail/useroption/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [更改用户功能属性](https://developer.work.weixin.qq.com/document/path/98008) | `exmail.userOption.update()` | `POST /cgi-bin/exmail/useroption/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99316) | `exmail.vip.batchAdd()` | `POST /cgi-bin/exmail/vip/batch_add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99317) | `exmail.vip.batchDel()` | `POST /cgi-bin/exmail/vip/batch_del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99318) | `exmail.vip.list()` | `POST /cgi-bin/exmail/vip/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |

### todo

**资源文件** [`todo.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/todo.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取待办详情](https://developer.work.weixin.qq.com/document/path/101524) | `todo.get()` | `POST /cgi-bin/todo/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `todos.get()` |
| [更新待办状态](https://developer.work.weixin.qq.com/document/path/101534) | `todo.update()` | `POST /cgi-bin/todo/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `todos.update()` |

## 文档与存储

### weDoc

**资源文件** [`we_doc/document.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/document.ts)、[`we_doc/file.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/file.ts)、[`we_doc/form.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/form.ts)、[`we_doc/smart_doc.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/smart_doc.ts)、[`we_doc/smart_sheet/smart_sheet.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/smart_sheet/smart_sheet.ts)、[`we_doc/smart_sheet/content_priv.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/smart_sheet/content_priv.ts)、[`we_doc/smart_sheet/group_chat.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/smart_sheet/group_chat.ts)、[`we_doc/spreadsheet.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/spreadsheet.ts)、[`we_doc/vip.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_doc/vip.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [编辑文档内容](https://developer.work.weixin.qq.com/document/path/97626) | `weDoc.document.batchUpdate()` | `POST /cgi-bin/wedoc/document/batch_update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.document.batchUpdate()` |
| [新建文档](https://developer.work.weixin.qq.com/document/path/97460) | `weDoc.document.createDoc()` | `POST /cgi-bin/wedoc/create_doc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.createDoc()` |
| [删除文档](https://developer.work.weixin.qq.com/document/path/97735) | `weDoc.document.delDoc()` | `POST /cgi-bin/wedoc/del_doc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.delDoc()` |
| [获取文档权限信息](https://developer.work.weixin.qq.com/document/path/97461) | `weDoc.document.docGetAuth()` | `POST /cgi-bin/wedoc/doc_get_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.docGetAuth()` |
| [分享文档](https://developer.work.weixin.qq.com/document/path/97733) | `weDoc.document.docShare()` | `POST /cgi-bin/wedoc/doc_share` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.docShare()` |
| [获取文档数据](https://developer.work.weixin.qq.com/document/path/101161) | `weDoc.document.get()` | `POST /cgi-bin/wedoc/document/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.document.get()` |
| [获取文档基础信息](https://developer.work.weixin.qq.com/document/path/97734) | `weDoc.document.getDocBaseInfo()` | `POST /cgi-bin/wedoc/get_doc_base_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.getDocBaseInfo()` |
| [修改文档加入规则](https://developer.work.weixin.qq.com/document/path/97778) | `weDoc.document.modDocJoinRule()` | `POST /cgi-bin/wedoc/mod_doc_join_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.modDocJoinRule()` |
| [修改文档成员与权限](https://developer.work.weixin.qq.com/document/path/97781) | `weDoc.document.modDocMember()` | `POST /cgi-bin/wedoc/mod_doc_member` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.modDocMember()` |
| [修改文档安全设置](https://developer.work.weixin.qq.com/document/path/97782) | `weDoc.document.modDocSaftySetting()` | `POST /cgi-bin/wedoc/mod_doc_safty_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.modDocSaftySetting()` |
| [重命名文档](https://developer.work.weixin.qq.com/document/path/97736) | `weDoc.document.renameDoc()` | `POST /cgi-bin/wedoc/rename_doc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.renameDoc()` |
| [上传文档文件](https://developer.work.weixin.qq.com/document/path/101870) | `weDoc.file.fileUpload()` | `POST /cgi-bin/wedoc/file_upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.fileUpload()` |
| [分块上传完成](https://developer.work.weixin.qq.com/document/path/101871) | `weDoc.file.fileUploadFinish()` | `POST /cgi-bin/wedoc/file_upload_finish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.fileUploadFinish()` |
| [分块上传初始化](https://developer.work.weixin.qq.com/document/path/101871) | `weDoc.file.fileUploadInit()` | `POST /cgi-bin/wedoc/file_upload_init` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.fileUploadInit()` |
| [分块上传文件](https://developer.work.weixin.qq.com/document/path/101871) | `weDoc.file.fileUploadPart()` | `POST /cgi-bin/wedoc/file_upload_part` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.fileUploadPart()` |
| [上传文档图片](https://developer.work.weixin.qq.com/document/path/99933) | `weDoc.file.imageUpload()` | `POST /cgi-bin/wedoc/image_upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.imageUpload()` |
| [创建收集表](https://developer.work.weixin.qq.com/document/path/97462) | `weDoc.form.createForm()` | `POST /cgi-bin/wedoc/create_form` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.createForm()` |
| [读取收集表答案](https://developer.work.weixin.qq.com/document/path/97819) | `weDoc.form.getFormAnswer()` | `POST /cgi-bin/wedoc/get_form_answer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.getFormAnswer()` |
| [获取收集表信息](https://developer.work.weixin.qq.com/document/path/97817) | `weDoc.form.getFormInfo()` | `POST /cgi-bin/wedoc/get_form_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.getFormInfo()` |
| [收集表的统计信息查询](https://developer.work.weixin.qq.com/document/path/97818) | `weDoc.form.getFormStatistic()` | `POST /cgi-bin/wedoc/get_form_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.getFormStatistic()` |
| [编辑收集表](https://developer.work.weixin.qq.com/document/path/97816) | `weDoc.form.modifyForm()` | `POST /cgi-bin/wedoc/modify_form` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.modifyForm()` |
| [添加内容块](https://developer.work.weixin.qq.com/document/path/101623) | `weDoc.smartDoc.addBlocks()` | `POST /cgi-bin/wedoc/smartdoc/add_blocks` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.addBlocks()` |
| [添加页面](https://developer.work.weixin.qq.com/document/path/101620) | `weDoc.smartDoc.addPage()` | `POST /cgi-bin/wedoc/smartdoc/add_page` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.addPage()` |
| [添加数据表](https://developer.work.weixin.qq.com/document/path/101629) | `weDoc.smartDoc.addSmartSheet()` | `POST /cgi-bin/wedoc/smartdoc/add_smartsheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.addSmartSheet()` |
| [取消发布智能文档](https://developer.work.weixin.qq.com/document/path/101617) | `weDoc.smartDoc.cancelPublish()` | `POST /cgi-bin/wedoc/smartdoc/cancel_publish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.cancelPublish()` |
| [删除内容块](https://developer.work.weixin.qq.com/document/path/101625) | `weDoc.smartDoc.deleteBlocks()` | `POST /cgi-bin/wedoc/smartdoc/delete_blocks` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.deleteBlocks()` |
| [删除页面](https://developer.work.weixin.qq.com/document/path/101622) | `weDoc.smartDoc.deletePage()` | `POST /cgi-bin/wedoc/smartdoc/delete_page` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.deletePage()` |
| [删除数据表](https://developer.work.weixin.qq.com/document/path/101630) | `weDoc.smartDoc.deleteSmartSheet()` | `POST /cgi-bin/wedoc/smartdoc/delete_smartsheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.deleteSmartSheet()` |
| [提交导出任务](https://developer.work.weixin.qq.com/document/path/101627) | `weDoc.smartDoc.exportTask()` | `POST /cgi-bin/wedoc/smartdoc/export_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.exportTask()` |
| [获取内容块列表](https://developer.work.weixin.qq.com/document/path/101626) | `weDoc.smartDoc.getBlockList()` | `POST /cgi-bin/wedoc/smartdoc/get_block_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.getBlockList()` |
| [查询任务结果](https://developer.work.weixin.qq.com/document/path/101627) | `weDoc.smartDoc.getExportResult()` | `POST /cgi-bin/wedoc/smartdoc/get_export_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.getExportResult()` |
| [获取页面结构](https://developer.work.weixin.qq.com/document/path/101619) | `weDoc.smartDoc.getPageHierarchy()` | `POST /cgi-bin/wedoc/smartdoc/get_page_hierarchy` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.getPageHierarchy()` |
| [获取数据源](https://developer.work.weixin.qq.com/document/path/101628) | `weDoc.smartDoc.getSmartSheetInfo()` | `POST /cgi-bin/wedoc/smartdoc/get_smartsheet_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.getSmartSheetInfo()` |
| [发布智能文档](https://developer.work.weixin.qq.com/document/path/101616) | `weDoc.smartDoc.publish()` | `POST /cgi-bin/wedoc/smartdoc/publish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.publish()` |
| [修改发布页可查看范围](https://developer.work.weixin.qq.com/document/path/101618) | `weDoc.smartDoc.setPublishSetting()` | `POST /cgi-bin/wedoc/smartdoc/publish_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.publishSetting()` |
| [更新内容块](https://developer.work.weixin.qq.com/document/path/101624) | `weDoc.smartDoc.updateBlocks()` | `POST /cgi-bin/wedoc/smartdoc/update_blocks` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.updateBlocks()` |
| [更新页面](https://developer.work.weixin.qq.com/document/path/101621) | `weDoc.smartDoc.updatePage()` | `POST /cgi-bin/wedoc/smartdoc/update_page` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.updatePage()` |
| [更新数据表](https://developer.work.weixin.qq.com/document/path/101631) | `weDoc.smartDoc.updateSmartSheet()` | `POST /cgi-bin/wedoc/smartdoc/update_smartsheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartDoc.updateSmartSheet()` |
| [添加编组](https://developer.work.weixin.qq.com/document/path/101100) | `weDoc.smartSheet.addFieldGroup()` | `POST /cgi-bin/wedoc/smartsheet/add_field_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.addFieldGroup()` |
| [添加字段](https://developer.work.weixin.qq.com/document/path/99904) | `weDoc.smartSheet.addFields()` | `POST /cgi-bin/wedoc/smartsheet/add_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.addFields()` |
| [添加记录](https://developer.work.weixin.qq.com/document/path/99907) | `weDoc.smartSheet.addRecords()` | `POST /cgi-bin/wedoc/smartsheet/add_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.addRecords()` |
| [添加子表](https://developer.work.weixin.qq.com/document/path/99896) | `weDoc.smartSheet.addSheet()` | `POST /cgi-bin/wedoc/smartsheet/add_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.addSheet()` |
| [添加视图](https://developer.work.weixin.qq.com/document/path/99900) | `weDoc.smartSheet.addView()` | `POST /cgi-bin/wedoc/smartsheet/add_view` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.addView()` |
| [删除编组](https://developer.work.weixin.qq.com/document/path/101102) | `weDoc.smartSheet.deleteFieldGroups()` | `POST /cgi-bin/wedoc/smartsheet/delete_field_groups` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.deleteFieldGroups()` |
| [删除字段](https://developer.work.weixin.qq.com/document/path/99905) | `weDoc.smartSheet.deleteFields()` | `POST /cgi-bin/wedoc/smartsheet/delete_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.deleteFields()` |
| [删除记录](https://developer.work.weixin.qq.com/document/path/99908) | `weDoc.smartSheet.deleteRecords()` | `POST /cgi-bin/wedoc/smartsheet/delete_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.deleteRecords()` |
| [删除子表](https://developer.work.weixin.qq.com/document/path/99899) | `weDoc.smartSheet.deleteSheet()` | `POST /cgi-bin/wedoc/smartsheet/delete_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.deleteSheet()` |
| [删除视图](https://developer.work.weixin.qq.com/document/path/99901) | `weDoc.smartSheet.deleteViews()` | `POST /cgi-bin/wedoc/smartsheet/delete_views` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.deleteViews()` |
| [获取编组](https://developer.work.weixin.qq.com/document/path/101103) | `weDoc.smartSheet.getFieldGroups()` | `POST /cgi-bin/wedoc/smartsheet/get_field_groups` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.getFieldGroups()` |
| [查询字段](https://developer.work.weixin.qq.com/document/path/101157) | `weDoc.smartSheet.getFields()` | `POST /cgi-bin/wedoc/smartsheet/get_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.getFields()` |
| [查询记录](https://developer.work.weixin.qq.com/document/path/101158) | `weDoc.smartSheet.getRecords()` | `POST /cgi-bin/wedoc/smartsheet/get_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.getRecords()` |
| [查询子表](https://developer.work.weixin.qq.com/document/path/101154) | `weDoc.smartSheet.getSheet()` | `POST /cgi-bin/wedoc/smartsheet/get_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.getSheet()` |
| [查询视图](https://developer.work.weixin.qq.com/document/path/101155) | `weDoc.smartSheet.getViews()` | `POST /cgi-bin/wedoc/smartsheet/get_views` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.getViews()` |
| [更新编组](https://developer.work.weixin.qq.com/document/path/101101) | `weDoc.smartSheet.updateFieldGroup()` | `POST /cgi-bin/wedoc/smartsheet/update_field_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.updateFieldGroup()` |
| [更新字段](https://developer.work.weixin.qq.com/document/path/99906) | `weDoc.smartSheet.updateFields()` | `POST /cgi-bin/wedoc/smartsheet/update_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.updateFields()` |
| [更新记录](https://developer.work.weixin.qq.com/document/path/99909) | `weDoc.smartSheet.updateRecords()` | `POST /cgi-bin/wedoc/smartsheet/update_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.updateRecords()` |
| [更新子表](https://developer.work.weixin.qq.com/document/path/99898) | `weDoc.smartSheet.updateSheet()` | `POST /cgi-bin/wedoc/smartsheet/update_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.updateSheet()` |
| [更新视图](https://developer.work.weixin.qq.com/document/path/99902) | `weDoc.smartSheet.updateView()` | `POST /cgi-bin/wedoc/smartsheet/update_view` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.updateView()` |
| [通过 Webhook 添加或更新智能表格记录](https://developer.work.weixin.qq.com/document/path/101240) | `weDoc.smartSheet.upsertByWebhook()` | `POST /cgi-bin/wedoc/smartsheet/webhook` | SheetWebhookClient | 存档匹配 | `sendRecords()` |
| [新增智能表格指定成员额外权限](https://developer.work.weixin.qq.com/document/path/99935) | `weDoc.smartSheet.contentPriv.createRule()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/create_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.contentPriv.createRule()` |
| [删除智能表格指定成员额外权限](https://developer.work.weixin.qq.com/document/path/99935) | `weDoc.smartSheet.contentPriv.deleteRule()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/delete_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.contentPriv.deleteRule()` |
| [查询智能表格子表权限](https://developer.work.weixin.qq.com/document/path/99935) | `weDoc.smartSheet.contentPriv.getSheetPriv()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/get_sheet_priv` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.contentPriv.getSheetPriv()` |
| [更新智能表格指定成员额外权限](https://developer.work.weixin.qq.com/document/path/99935) | `weDoc.smartSheet.contentPriv.modRuleMember()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/mod_rule_member` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.contentPriv.modRuleMember()` |
| [更新智能表格子表权限](https://developer.work.weixin.qq.com/document/path/99935) | `weDoc.smartSheet.contentPriv.updateSheetPriv()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/update_sheet_priv` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.smartSheet.contentPriv.updateSheetPriv()` |
| [获取群聊会话](https://developer.work.weixin.qq.com/document/path/101028) | `weDoc.smartSheet.groupChat.get()` | `POST /cgi-bin/wedoc/smartsheet/groupchat/get` | WeCom、DownstreamClient | 存档匹配 | `docs.smartSheet.groupChats.get()` |
| [获取群聊列表](https://developer.work.weixin.qq.com/document/path/100989) | `weDoc.smartSheet.groupChat.list()` | `POST /cgi-bin/wedoc/smartsheet/groupchat/list` | WeCom、DownstreamClient | 存档匹配 | `docs.smartSheet.groupChats.list()` |
| [修改群聊会话](https://developer.work.weixin.qq.com/document/path/101029) | `weDoc.smartSheet.groupChat.update()` | `POST /cgi-bin/wedoc/smartsheet/groupchat/update` | WeCom、DownstreamClient | 存档匹配 | `docs.smartSheet.groupChats.update()` |
| [编辑表格内容](https://developer.work.weixin.qq.com/document/path/101168) | `weDoc.spreadsheet.batchUpdate()` | `POST /cgi-bin/wedoc/spreadsheet/batch_update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.spreadsheet.batchUpdate()` |
| [获取表格行列信息](https://developer.work.weixin.qq.com/document/path/97711) | `weDoc.spreadsheet.getSheetProperties()` | `POST /cgi-bin/wedoc/spreadsheet/get_sheet_properties` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.spreadsheet.getSheetProperties()` |
| [获取表格数据](https://developer.work.weixin.qq.com/document/path/97661) | `weDoc.spreadsheet.getSheetRangeData()` | `POST /cgi-bin/wedoc/spreadsheet/get_sheet_range_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `docs.spreadsheet.getSheetRangeData()` |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99516) | `weDoc.vip.batchAdd()` | `POST /cgi-bin/wedoc/vip/batch_add` | WeCom、DownstreamClient | 存档匹配 | `docs.vip.batchAdd()` |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99517) | `weDoc.vip.batchDel()` | `POST /cgi-bin/wedoc/vip/batch_del` | WeCom、DownstreamClient | 存档匹配 | `docs.vip.batchDel()` |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99518) | `weDoc.vip.list()` | `POST /cgi-bin/wedoc/vip/list` | WeCom、DownstreamClient | 存档匹配 | `docs.vip.list()` |

### weDrive

**资源文件** [`we_drive/file.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_drive/file.ts)、[`we_drive/space.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_drive/space.ts)、[`we_drive/vip.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/we_drive/vip.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [新增指定人](https://developer.work.weixin.qq.com/document/path/93039) | `weDrive.file.fileAclAdd()` | `POST /cgi-bin/wedrive/file_acl_add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileAclAdd()` |
| [删除指定人](https://developer.work.weixin.qq.com/document/path/93040) | `weDrive.file.fileAclDel()` | `POST /cgi-bin/wedrive/file_acl_del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileAclDel()` |
| [新建文件/微文档](https://developer.work.weixin.qq.com/document/path/93034) | `weDrive.file.fileCreate()` | `POST /cgi-bin/wedrive/file_create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileCreate()` |
| [删除文件](https://developer.work.weixin.qq.com/document/path/93037) | `weDrive.file.fileDelete()` | `POST /cgi-bin/wedrive/file_delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileDelete()` |
| [下载文件](https://developer.work.weixin.qq.com/document/path/93033) | `weDrive.file.fileDownload()` | `POST /cgi-bin/wedrive/file_download` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileDownload()` |
| [获取文件列表](https://developer.work.weixin.qq.com/document/path/93031) | `weDrive.file.fileList()` | `POST /cgi-bin/wedrive/file_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileList()` |
| [移动文件](https://developer.work.weixin.qq.com/document/path/93036) | `weDrive.file.fileMove()` | `POST /cgi-bin/wedrive/file_move` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileMove()` |
| [重命名文件](https://developer.work.weixin.qq.com/document/path/93035) | `weDrive.file.fileRename()` | `POST /cgi-bin/wedrive/file_rename` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileRename()` |
| [获取分享链接](https://developer.work.weixin.qq.com/document/path/93042) | `weDrive.file.fileShare()` | `POST /cgi-bin/wedrive/file_share` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileShare()` |
| [上传文件](https://developer.work.weixin.qq.com/document/path/93032) | `weDrive.file.fileUpload()` | `POST /cgi-bin/wedrive/file_upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileUpload()` |
| [分块上传完成](https://developer.work.weixin.qq.com/document/path/98004) | `weDrive.file.fileUploadFinish()` | `POST /cgi-bin/wedrive/file_upload_finish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileUploadFinish()` |
| [分块上传初始化](https://developer.work.weixin.qq.com/document/path/98004) | `weDrive.file.fileUploadInit()` | `POST /cgi-bin/wedrive/file_upload_init` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileUploadInit()` |
| [分块上传文件](https://developer.work.weixin.qq.com/document/path/98004) | `weDrive.file.fileUploadPart()` | `POST /cgi-bin/wedrive/file_upload_part` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileUploadPart()` |
| [获取微盘文件信息](https://developer.work.weixin.qq.com/document/path/93038) | `weDrive.file.getFileInfo()` | `POST /cgi-bin/wedrive/file_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileInfo()` |
| [获取文件权限信息](https://developer.work.weixin.qq.com/document/path/97891) | `weDrive.file.getFilePermission()` | `POST /cgi-bin/wedrive/get_file_permission` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.getFilePermission()` |
| [设置微盘文件的分享权限](https://developer.work.weixin.qq.com/document/path/93041) | `weDrive.file.setFilePermission()` | `POST /cgi-bin/wedrive/file_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileSetting()` |
| [修改文件安全设置](https://developer.work.weixin.qq.com/document/path/97892) | `weDrive.file.setFileSecurity()` | `POST /cgi-bin/wedrive/file_secure_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.fileSecureSetting()` |
| [获取盘容量信息](https://developer.work.weixin.qq.com/document/path/95856) | `weDrive.space.getCapacity()` | `POST /cgi-bin/wedrive/mng_capacity` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.mngCapacity()` |
| [获取空间信息](https://developer.work.weixin.qq.com/document/path/97878) | `weDrive.space.getNewSpaceInfo()` | `POST /cgi-bin/wedrive/new_space_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.newSpaceInfo()` |
| [获取盘专业版信息](https://developer.work.weixin.qq.com/document/path/95856) | `weDrive.space.getProInfo()` | `POST /cgi-bin/wedrive/mng_pro_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.mngProInfo()` |
| [获取空间信息](https://developer.work.weixin.qq.com/document/path/93026) | `weDrive.space.getSpaceInfo()` | `POST /cgi-bin/wedrive/space_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceInfo()` |
| [修改微盘空间权限](https://developer.work.weixin.qq.com/document/path/93029) | `weDrive.space.setSpacePermission()` | `POST /cgi-bin/wedrive/space_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceSetting()` |
| [添加成员/部门](https://developer.work.weixin.qq.com/document/path/93027) | `weDrive.space.spaceAclAdd()` | `POST /cgi-bin/wedrive/space_acl_add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceAclAdd()` |
| [移除成员/部门](https://developer.work.weixin.qq.com/document/path/93028) | `weDrive.space.spaceAclDel()` | `POST /cgi-bin/wedrive/space_acl_del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceAclDel()` |
| [新建空间](https://developer.work.weixin.qq.com/document/path/93023) | `weDrive.space.spaceCreate()` | `POST /cgi-bin/wedrive/space_create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceCreate()` |
| [解散空间](https://developer.work.weixin.qq.com/document/path/93025) | `weDrive.space.spaceDismiss()` | `POST /cgi-bin/wedrive/space_dismiss` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceDismiss()` |
| [重命名空间](https://developer.work.weixin.qq.com/document/path/93024) | `weDrive.space.spaceRename()` | `POST /cgi-bin/wedrive/space_rename` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceRename()` |
| [获取邀请链接](https://developer.work.weixin.qq.com/document/path/93030) | `weDrive.space.spaceShare()` | `POST /cgi-bin/wedrive/space_share` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `drive.spaceShare()` |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99512) | `weDrive.vip.batchAdd()` | `POST /cgi-bin/wedrive/vip/batch_add` | WeCom、DownstreamClient | 存档匹配 | `drive.vip.batchAdd()` |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99513) | `weDrive.vip.batchDel()` | `POST /cgi-bin/wedrive/vip/batch_del` | WeCom、DownstreamClient | 存档匹配 | `drive.vip.batchDel()` |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99514) | `weDrive.vip.list()` | `POST /cgi-bin/wedrive/vip/list` | WeCom、DownstreamClient | 存档匹配 | `drive.vip.list()` |

### docData

**资源文件** [`doc_data.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/doc_data.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取文件内容存档授权信息](https://developer.work.weixin.qq.com/document/path/101488) | `docData.getAuthInfo()` | `POST /cgi-bin/docdata/get_auth_info` | AuthorizedClient | 存档匹配 | — |
| [获取文件内容存档授权成员列表](https://developer.work.weixin.qq.com/document/path/101873) | `docData.getAuthUserList()` | `POST /cgi-bin/docdata/get_auth_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |

## 会议与通话

### meeting

**资源文件** [`meeting/advanced_layout.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/advanced_layout.ts)、[`meeting/meeting.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/meeting.ts)、[`meeting/enroll.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/enroll.ts)、[`meeting/layout.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/layout.ts)、[`meeting/mra.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/mra.ts)、[`meeting/phone.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/phone.ts)、[`meeting/poll.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/poll.ts)、[`meeting/real_control.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/real_control.ts)、[`meeting/record/record.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/record/record.ts)、[`meeting/record/transcript.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/record/transcript.ts)、[`meeting/rooms.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/rooms.ts)、[`meeting/statistics.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/statistics.ts)、[`meeting/vip.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/vip.ts)、[`meeting/waiting_room.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/waiting_room.ts)、[`meeting/webinar/webinar.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/webinar/webinar.ts)、[`meeting/webinar/enroll.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/meeting/webinar/enroll.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [添加会议高级布局](https://developer.work.weixin.qq.com/document/path/98861) | `meeting.advancedLayout.add()` | `POST /cgi-bin/meeting/advanced_layout/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.advancedLayout.add()` |
| [设置高级布局](https://developer.work.weixin.qq.com/document/path/98869) | `meeting.advancedLayout.apply()` | `POST /cgi-bin/meeting/advanced_layout/apply` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.advancedLayout.apply()` |
| [批量删除布局](https://developer.work.weixin.qq.com/document/path/98866) | `meeting.advancedLayout.batchDelete()` | `POST /cgi-bin/meeting/advanced_layout/batch_delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.advancedLayout.batchDelete()` |
| [获取用户布局](https://developer.work.weixin.qq.com/document/path/98865) | `meeting.advancedLayout.getUserLayout()` | `POST /cgi-bin/meeting/advanced_layout/get_user_layout` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.advancedLayout.getUserLayout()` |
| [获取会议布局列表](https://developer.work.weixin.qq.com/document/path/98862) | `meeting.advancedLayout.list()` | `POST /cgi-bin/meeting/advanced_layout/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.advancedLayout.list()` |
| [修改会议高级布局](https://developer.work.weixin.qq.com/document/path/98868) | `meeting.advancedLayout.update()` | `POST /cgi-bin/meeting/advanced_layout/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.advancedLayout.update()` |
| [取消预约会议](https://developer.work.weixin.qq.com/document/path/99048) | `meeting.cancel()` | `POST /cgi-bin/meeting/cancel` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.cancel()` |
| [获取成员设备是否入会](https://developer.work.weixin.qq.com/document/path/98165) | `meeting.checkDeviceInMeeting()` | `POST /cgi-bin/meeting/check_device_in_meeting` | WeCom、DownstreamClient | 存档匹配 | `meetings.checkDeviceInMeeting()` |
| [创建预约会议](https://developer.work.weixin.qq.com/document/path/99104) | `meeting.create()` | `POST /cgi-bin/meeting/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.create()` |
| [创建用户专属参会链接](https://developer.work.weixin.qq.com/document/path/98818) | `meeting.createCustomerShortUrl()` | `POST /cgi-bin/meeting/create_customer_short_url` | WeCom、DownstreamClient | 存档匹配 | `meetings.createCustomerShortUrl()` |
| [获取已参会成员列表](https://developer.work.weixin.qq.com/document/path/98156) | `meeting.getAttendeeList()` | `POST /cgi-bin/meeting/get_attendee_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.getAttendeeList()` |
| [获取用户专属参会链接](https://developer.work.weixin.qq.com/document/path/98819) | `meeting.getCustomerShortUrl()` | `POST /cgi-bin/meeting/get_customer_short_url` | WeCom、DownstreamClient | 存档匹配 | `meetings.getCustomerShortUrl()` |
| [获取会议嘉宾列表](https://developer.work.weixin.qq.com/document/path/99039) | `meeting.getGuests()` | `POST /cgi-bin/meeting/get_guests` | WeCom、DownstreamClient | 存档匹配 | `meetings.getGuests()` |
| [获取会议详情](https://developer.work.weixin.qq.com/document/path/99049) | `meeting.getInfo()` | `POST /cgi-bin/meeting/get_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.getInfo()` |
| [获取会议受邀成员列表](https://developer.work.weixin.qq.com/document/path/98160) | `meeting.getInvitees()` | `POST /cgi-bin/meeting/get_invitees` | WeCom、DownstreamClient | 存档匹配 | `meetings.getInvitees()` |
| [获取会议健康度](https://developer.work.weixin.qq.com/document/path/98821) | `meeting.getQuality()` | `POST /cgi-bin/meeting/get_quality` | WeCom、DownstreamClient | 存档匹配 | `meetings.getQuality()` |
| [获取实时会中成员列表](https://developer.work.weixin.qq.com/document/path/98157) | `meeting.getRealTimeAttendeeList()` | `POST /cgi-bin/meeting/get_realtime_attendee_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.getRealTimeAttendeeList()` |
| [获取成员会议ID列表](https://developer.work.weixin.qq.com/document/path/99050) | `meeting.getUserMeetingId()` | `POST /cgi-bin/meeting/get_user_meetingid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.getUserMeetingId()` |
| [更新会议嘉宾列表](https://developer.work.weixin.qq.com/document/path/99040) | `meeting.setGuests()` | `POST /cgi-bin/meeting/set_guests` | WeCom、DownstreamClient | 存档匹配 | `meetings.setGuests()` |
| [更新会议受邀成员列表](https://developer.work.weixin.qq.com/document/path/98162) | `meeting.setInvitees()` | `POST /cgi-bin/meeting/set_invitees` | WeCom、DownstreamClient | 存档匹配 | `meetings.setInvitees()` |
| [修改预约会议](https://developer.work.weixin.qq.com/document/path/99047) | `meeting.update()` | `POST /cgi-bin/meeting/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.update()` |
| [审批会议报名信息](https://developer.work.weixin.qq.com/document/path/98807) | `meeting.enroll.approve()` | `POST /cgi-bin/meeting/enroll/approve` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.approve()` |
| [删除会议报名信息](https://developer.work.weixin.qq.com/document/path/98817) | `meeting.enroll.delete()` | `POST /cgi-bin/meeting/enroll/delete` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.delete()` |
| [获取会议报名配置](https://developer.work.weixin.qq.com/document/path/98800) | `meeting.enroll.getConfig()` | `POST /cgi-bin/meeting/enroll/get_config` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.getConfig()` |
| [导入会议报名信息](https://developer.work.weixin.qq.com/document/path/98816) | `meeting.enroll.import()` | `POST /cgi-bin/meeting/enroll/import` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.import()` |
| [获取会议报名信息](https://developer.work.weixin.qq.com/document/path/98810) | `meeting.enroll.list()` | `POST /cgi-bin/meeting/enroll/list` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.list()` |
| [获取会议成员报名 ID](https://developer.work.weixin.qq.com/document/path/98794) | `meeting.enroll.queryByTmpOpenId()` | `POST /cgi-bin/meeting/enroll/query_by_tmp_openid` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.queryByTmpOpenId()` |
| [修改会议报名配置](https://developer.work.weixin.qq.com/document/path/98797) | `meeting.enroll.setConfig()` | `POST /cgi-bin/meeting/enroll/set_config` | WeCom、DownstreamClient | 存档匹配 | `meetings.enroll.setConfig()` |
| [添加会议基础布局](https://developer.work.weixin.qq.com/document/path/98845) | `meeting.layout.add()` | `POST /cgi-bin/meeting/layout/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.add()` |
| [添加会议背景](https://developer.work.weixin.qq.com/document/path/98851) | `meeting.layout.addBackground()` | `POST /cgi-bin/meeting/layout/add_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.addBackground()` |
| [批量删除会议背景](https://developer.work.weixin.qq.com/document/path/98854) | `meeting.layout.batchDeleteBackground()` | `POST /cgi-bin/meeting/layout/batch_delete_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.batchDeleteBackground()` |
| [删除会议背景](https://developer.work.weixin.qq.com/document/path/98853) | `meeting.layout.deleteBackground()` | `POST /cgi-bin/meeting/layout/delete_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.deleteBackground()` |
| [获取会议背景列表](https://developer.work.weixin.qq.com/document/path/98856) | `meeting.layout.listBackground()` | `POST /cgi-bin/meeting/layout/list_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.listBackground()` |
| [获取布局模板列表](https://developer.work.weixin.qq.com/document/path/98844) | `meeting.layout.listTemplate()` | `GET /cgi-bin/meeting/layout/list_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.listTemplate()` |
| [设置会议默认布局](https://developer.work.weixin.qq.com/document/path/98847) | `meeting.layout.setDefault()` | `POST /cgi-bin/meeting/layout/set_default` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.setDefault()` |
| [设置会议默认背景](https://developer.work.weixin.qq.com/document/path/98852) | `meeting.layout.setDefaultBackground()` | `POST /cgi-bin/meeting/layout/set_default_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.setDefaultBackground()` |
| [修改会议基础布局](https://developer.work.weixin.qq.com/document/path/98846) | `meeting.layout.update()` | `POST /cgi-bin/meeting/layout/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.layout.update()` |
| [挂断 MRA 呼叫](https://developer.work.weixin.qq.com/document/path/98789) | `meeting.mra.hangUp()` | `POST /cgi-bin/meeting/mra/hangup` | WeCom、DownstreamClient | 存档匹配 | `meetings.mra.hangUp()` |
| [获取 MRA 状态信息](https://developer.work.weixin.qq.com/document/path/98786) | `meeting.mra.queryStatus()` | `POST /cgi-bin/meeting/mra/query_status` | WeCom、DownstreamClient | 存档匹配 | `meetings.mra.queryStatus()` |
| [切换 MRA 默认布局](https://developer.work.weixin.qq.com/document/path/98787) | `meeting.mra.setDefaultLayout()` | `POST /cgi-bin/meeting/mra/set_default_layout` | WeCom、DownstreamClient | 存档匹配 | `meetings.mra.setDefaultLayout()` |
| [设置 MRA 举手或手放下](https://developer.work.weixin.qq.com/document/path/98788) | `meeting.mra.setRaiseHand()` | `POST /cgi-bin/meeting/mra/set_raise_hand` | WeCom、DownstreamClient | 存档匹配 | `meetings.mra.setRaiseHand()` |
| [批量外呼](https://developer.work.weixin.qq.com/document/path/98823) | `meeting.phone.callOut()` | `POST /cgi-bin/meeting/phone/callout` | WeCom、DownstreamClient | 存档匹配 | `meetings.phone.callOut()` |
| [获取会议的外呼状态](https://developer.work.weixin.qq.com/document/path/98824) | `meeting.phone.getCallOutStatus()` | `POST /cgi-bin/meeting/phone/get_callout_status` | WeCom、DownstreamClient | 存档匹配 | `meetings.phone.getCallOutStatus()` |
| [获取电话入会的成员ID](https://developer.work.weixin.qq.com/document/path/98825) | `meeting.phone.getTmpOpenId()` | `POST /cgi-bin/meeting/phone/get_tmp_openid` | WeCom、DownstreamClient | 存档匹配 | `meetings.phone.getTmpOpenId()` |
| [创建会议投票主题](https://developer.work.weixin.qq.com/document/path/98834) | `meeting.poll.createTheme()` | `POST /cgi-bin/meeting/poll/create_theme` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.createTheme()` |
| [删除会议投票](https://developer.work.weixin.qq.com/document/path/98839) | `meeting.poll.delete()` | `POST /cgi-bin/meeting/poll/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.delete()` |
| [结束会议投票](https://developer.work.weixin.qq.com/document/path/98841) | `meeting.poll.finish()` | `POST /cgi-bin/meeting/poll/finish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.finish()` |
| [获取会议投票详情](https://developer.work.weixin.qq.com/document/path/98838) | `meeting.poll.getPollDetail()` | `POST /cgi-bin/meeting/poll/get_poll_detail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.getPollDetail()` |
| [获取会议投票列表](https://developer.work.weixin.qq.com/document/path/98836) | `meeting.poll.getPollList()` | `POST /cgi-bin/meeting/poll/get_poll_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.getPollList()` |
| [获取会议投票主题信息](https://developer.work.weixin.qq.com/document/path/98837) | `meeting.poll.getThemeInfo()` | `POST /cgi-bin/meeting/poll/get_theme_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.getThemeInfo()` |
| [发起会议投票](https://developer.work.weixin.qq.com/document/path/98840) | `meeting.poll.start()` | `POST /cgi-bin/meeting/poll/start` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.start()` |
| [修改会议投票主题](https://developer.work.weixin.qq.com/document/path/98835) | `meeting.poll.updateTheme()` | `POST /cgi-bin/meeting/poll/update_theme` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.poll.updateTheme()` |
| [关闭成员屏幕共享](https://developer.work.weixin.qq.com/document/path/98185) | `meeting.realControl.closeScreenShare()` | `POST /cgi-bin/meeting/realcontrol/close_screen_share` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.closeScreenShare()` |
| [结束会议](https://developer.work.weixin.qq.com/document/path/98187) | `meeting.realControl.dismiss()` | `POST /cgi-bin/meeting/realcontrol/dismiss` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.dismiss()` |
| [移出成员](https://developer.work.weixin.qq.com/document/path/98181) | `meeting.realControl.kickOutUsers()` | `POST /cgi-bin/meeting/realcontrol/kickout_users` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.kickOutUsers()` |
| [管理等候室成员](https://developer.work.weixin.qq.com/document/path/98186) | `meeting.realControl.manageWaitingRoomUsers()` | `POST /cgi-bin/meeting/realcontrol/manage_waiting_room_users` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.manageWaitingRoomUsers()` |
| [静音成员](https://developer.work.weixin.qq.com/document/path/98184) | `meeting.realControl.muteUser()` | `POST /cgi-bin/meeting/realcontrol/mute_user` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.muteUser()` |
| [管理会中设置](https://developer.work.weixin.qq.com/document/path/98175) | `meeting.realControl.set()` | `POST /cgi-bin/meeting/realcontrol/set` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.set()` |
| [管理联席主持人](https://developer.work.weixin.qq.com/document/path/98180) | `meeting.realControl.setCoHost()` | `POST /cgi-bin/meeting/realcontrol/set_cohost` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.setCoHost()` |
| [修改成员在会中显示的昵称](https://developer.work.weixin.qq.com/document/path/98188) | `meeting.realControl.setNicknames()` | `POST /cgi-bin/meeting/realcontrol/set_nicknames` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.setNicknames()` |
| [关闭或开启成员视频](https://developer.work.weixin.qq.com/document/path/98189) | `meeting.realControl.switchUserVideo()` | `POST /cgi-bin/meeting/realcontrol/switch_user_video` | WeCom、DownstreamClient | 存档匹配 | `meetings.realControl.switchUserVideo()` |
| [删除会议录制](https://developer.work.weixin.qq.com/document/path/98206) | `meeting.record.delete()` | `POST /cgi-bin/meeting/record/delete` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.delete()` |
| [删除单个录制文件](https://developer.work.weixin.qq.com/document/path/98207) | `meeting.record.deleteFile()` | `POST /cgi-bin/meeting/record/delete_file` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.deleteFile()` |
| [获取单个录制文件详情](https://developer.work.weixin.qq.com/document/path/98205) | `meeting.record.getFile()` | `POST /cgi-bin/meeting/record/get_file` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.getFile()` |
| [获取会议录制地址](https://developer.work.weixin.qq.com/document/path/98196) | `meeting.record.getFileList()` | `POST /cgi-bin/meeting/record/get_file_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.getFileList()` |
| [获取录制文件访问统计](https://developer.work.weixin.qq.com/document/path/98209) | `meeting.record.getStatistics()` | `POST /cgi-bin/meeting/record/get_statistics` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.getStatistics()` |
| [获取会议录制列表](https://developer.work.weixin.qq.com/document/path/98192) | `meeting.record.list()` | `POST /cgi-bin/meeting/record/list` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.list()` |
| [修改会议录制共享设置](https://developer.work.weixin.qq.com/document/path/98208) | `meeting.record.updateSharingConfig()` | `POST /cgi-bin/meeting/record/update_sharing_config` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.updateSharingConfig()` |
| [获取录制转写详情](https://developer.work.weixin.qq.com/document/path/98211) | `meeting.record.transcript.getDetail()` | `POST /cgi-bin/meeting/record/transcript/get_detail` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.transcript.getDetail()` |
| [获取录制转写段落信息](https://developer.work.weixin.qq.com/document/path/98212) | `meeting.record.transcript.getParagraphList()` | `POST /cgi-bin/meeting/record/transcript/get_paragraph_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.transcript.getParagraphList()` |
| [获取录制转写搜索结果](https://developer.work.weixin.qq.com/document/path/98213) | `meeting.record.transcript.search()` | `POST /cgi-bin/meeting/record/transcript/search` | WeCom、DownstreamClient | 存档匹配 | `meetings.record.transcript.search()` |
| [预定Rooms会议室](https://developer.work.weixin.qq.com/document/path/98791) | `meeting.rooms.book()` | `POST /cgi-bin/meeting/rooms/book` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.book()` |
| [呼叫Rooms会议室](https://developer.work.weixin.qq.com/document/path/98804) | `meeting.rooms.call()` | `POST /cgi-bin/meeting/rooms/call` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.call()` |
| [取消呼叫Rooms会议室](https://developer.work.weixin.qq.com/document/path/98805) | `meeting.rooms.cancelCall()` | `POST /cgi-bin/meeting/rooms/cancel_call` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.rooms.cancelCall()` |
| [获取Rooms会议室配置项](https://developer.work.weixin.qq.com/document/path/98802) | `meeting.rooms.getConfig()` | `POST /cgi-bin/meeting/rooms/get_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.rooms.getConfig()` |
| [获取Rooms会议室详情](https://developer.work.weixin.qq.com/document/path/98793) | `meeting.rooms.getInfo()` | `POST /cgi-bin/meeting/rooms/get_info` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.getInfo()` |
| [获取Rooms会议室资源](https://developer.work.weixin.qq.com/document/path/98809) | `meeting.rooms.getInventory()` | `POST /cgi-bin/meeting/rooms/get_inventory` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.rooms.getInventory()` |
| [获取Rooms会议室应答状态](https://developer.work.weixin.qq.com/document/path/98806) | `meeting.rooms.getResponseStatus()` | `POST /cgi-bin/meeting/rooms/get_response_status` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.rooms.getResponseStatus()` |
| [获取Rooms会议室列表](https://developer.work.weixin.qq.com/document/path/98795) | `meeting.rooms.list()` | `POST /cgi-bin/meeting/rooms/list` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.list()` |
| [获取控制器列表](https://developer.work.weixin.qq.com/document/path/98799) | `meeting.rooms.listControllers()` | `POST /cgi-bin/meeting/rooms/list_controllers` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.listControllers()` |
| [获取设备列表](https://developer.work.weixin.qq.com/document/path/98798) | `meeting.rooms.listDevices()` | `POST /cgi-bin/meeting/rooms/list_devices` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.listDevices()` |
| [获取Rooms会议室下的会议列表](https://developer.work.weixin.qq.com/document/path/98796) | `meeting.rooms.listMeetings()` | `POST /cgi-bin/meeting/rooms/list_meetings` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.listMeetings()` |
| [释放Rooms会议室](https://developer.work.weixin.qq.com/document/path/98792) | `meeting.rooms.release()` | `POST /cgi-bin/meeting/rooms/release` | WeCom、DownstreamClient | 存档匹配 | `meetings.rooms.release()` |
| [获取会议发起记录](https://developer.work.weixin.qq.com/document/path/99651) | `meeting.statistics.getStartList()` | `POST /cgi-bin/meeting/statistics/get_start_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `meetings.statistics.getStartList()` |
| [查询分配高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99508) | `meeting.vip.getBatchAddJobResult()` | `POST /cgi-bin/meeting/vip/batch_add_job_result` | WeCom、DownstreamClient | 存档匹配 | `meetings.vip.batchAddJobResult()` |
| [查询取消高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99509) | `meeting.vip.getBatchDelJobResult()` | `POST /cgi-bin/meeting/vip/batch_del_job_result` | WeCom、DownstreamClient | 存档匹配 | `meetings.vip.batchDelJobResult()` |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99510) | `meeting.vip.list()` | `POST /cgi-bin/meeting/vip/list` | WeCom、DownstreamClient | 存档匹配 | `meetings.vip.list()` |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99508) | `meeting.vip.submitBatchAddJob()` | `POST /cgi-bin/meeting/vip/submit_batch_add_job` | WeCom、DownstreamClient | 存档匹配 | `meetings.vip.submitBatchAddJob()` |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99509) | `meeting.vip.submitBatchDelJob()` | `POST /cgi-bin/meeting/vip/submit_batch_del_job` | WeCom、DownstreamClient | 存档匹配 | `meetings.vip.submitBatchDelJob()` |
| [获取实时等候室成员列表](https://developer.work.weixin.qq.com/document/path/98163) | `meeting.waitingRoom.getCurrentUserList()` | `POST /cgi-bin/meeting/waitingroom/get_current_user_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.waitingRoom.getCurrentUserList()` |
| [获取等候室成员记录](https://developer.work.weixin.qq.com/document/path/98164) | `meeting.waitingRoom.getUserList()` | `POST /cgi-bin/meeting/waitingroom/get_user_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.waitingRoom.getUserList()` |
| [取消网络研讨会](https://developer.work.weixin.qq.com/document/path/98870) | `meeting.webinar.cancel()` | `POST /cgi-bin/meeting/webinar/cancel` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.cancel()` |
| [创建网络研讨会](https://developer.work.weixin.qq.com/document/path/98842) | `meeting.webinar.create()` | `POST /cgi-bin/meeting/webinar/create` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.create()` |
| [获取网络研讨会详情](https://developer.work.weixin.qq.com/document/path/98860) | `meeting.webinar.get()` | `POST /cgi-bin/meeting/webinar/get` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.get()` |
| [获取网络研讨会嘉宾列表](https://developer.work.weixin.qq.com/document/path/98871) | `meeting.webinar.listGuest()` | `POST /cgi-bin/meeting/webinar/list_guest` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.listGuest()` |
| [修改网络研讨会](https://developer.work.weixin.qq.com/document/path/98843) | `meeting.webinar.update()` | `POST /cgi-bin/meeting/webinar/update` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.update()` |
| [更新网络研讨会嘉宾列表](https://developer.work.weixin.qq.com/document/path/98872) | `meeting.webinar.updateGuestList()` | `POST /cgi-bin/meeting/webinar/update_guest_list` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.updateGuestList()` |
| [管理网络研讨会暖场配置](https://developer.work.weixin.qq.com/document/path/98882) | `meeting.webinar.updateWarmUp()` | `POST /cgi-bin/meeting/webinar/update_warm_up` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.updateWarmUp()` |
| [审批网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98877) | `meeting.webinar.enroll.approve()` | `POST /cgi-bin/meeting/webinar/enroll/approve` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.approve()` |
| [删除网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98881) | `meeting.webinar.enroll.delete()` | `POST /cgi-bin/meeting/webinar/enroll/delete` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.delete()` |
| [获取网络研讨会报名配置](https://developer.work.weixin.qq.com/document/path/98874) | `meeting.webinar.enroll.getConfig()` | `POST /cgi-bin/meeting/webinar/enroll/get_config` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.getConfig()` |
| [导入网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98880) | `meeting.webinar.enroll.import()` | `POST /cgi-bin/meeting/webinar/enroll/import` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.import()` |
| [获取网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98876) | `meeting.webinar.enroll.list()` | `POST /cgi-bin/meeting/webinar/enroll/list` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.list()` |
| [获取网络研讨会成员报名 ID](https://developer.work.weixin.qq.com/document/path/98873) | `meeting.webinar.enroll.queryByTmpOpenId()` | `POST /cgi-bin/meeting/webinar/enroll/query_by_tmp_openid` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.queryByTmpOpenId()` |
| [修改网络研讨会报名配置](https://developer.work.weixin.qq.com/document/path/98875) | `meeting.webinar.enroll.setConfig()` | `POST /cgi-bin/meeting/webinar/enroll/set_config` | WeCom、DownstreamClient | 存档匹配 | `meetings.webinar.enroll.setConfig()` |

### living

**资源文件** [`living.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/living.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [取消预约直播](https://developer.work.weixin.qq.com/document/path/93638) | `living.cancel()` | `POST /cgi-bin/living/cancel` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.cancel()` |
| [创建预约直播](https://developer.work.weixin.qq.com/document/path/93637) | `living.create()` | `POST /cgi-bin/living/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.create()` |
| [删除直播回放](https://developer.work.weixin.qq.com/document/path/93743) | `living.deleteReplayData()` | `POST /cgi-bin/living/delete_replay_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.deleteReplayData()` |
| [获取在微信中观看直播及回放的凭证](https://developer.work.weixin.qq.com/document/path/93641) | `living.getLivingCode()` | `POST /cgi-bin/living/get_living_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.getLivingCode()` |
| [获取直播详情](https://developer.work.weixin.qq.com/document/path/93635) | `living.getLivingInfo()` | `GET /cgi-bin/living/get_living_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.getLivingInfo()` |
| [获取跳转小程序商城的直播观众信息](https://developer.work.weixin.qq.com/document/path/94442) | `living.getLivingShareInfo()` | `POST /cgi-bin/living/get_living_share_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.getLivingShareInfo()` |
| [获取老师直播ID列表](https://developer.work.weixin.qq.com/document/path/93739) | `living.getUserAllLivingId()` | `POST /cgi-bin/living/get_user_all_livingid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.getUserAllLivingId()` |
| [获取成员直播ID列表](https://developer.work.weixin.qq.com/document/path/92735) | `living.getUserLivingId()` | `POST /cgi-bin/living/get_user_livingid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.getUserLivingId()` |
| [获取直播观看明细](https://developer.work.weixin.qq.com/document/path/93636) | `living.getWatchStat()` | `POST /cgi-bin/living/get_watch_stat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.getWatchStat()` |
| [修改预约直播](https://developer.work.weixin.qq.com/document/path/93640) | `living.modify()` | `POST /cgi-bin/living/modify` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `liveStreams.modify()` |

### dial

**资源文件** [`dial.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/dial.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取公费电话拨打记录](https://developer.work.weixin.qq.com/document/path/93662) | `dial.getDialRecord()` | `POST /cgi-bin/dial/get_dial_record` | WeCom、DownstreamClient | 存档匹配 | — |

### pstnCc

**资源文件** [`pstn_cc.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/pstn_cc.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [发起语音电话](https://developer.work.weixin.qq.com/document/path/91627) | `pstnCc.call()` | `POST /cgi-bin/pstncc/call` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取接听状态](https://developer.work.weixin.qq.com/document/path/91628) | `pstnCc.getStates()` | `POST /cgi-bin/pstncc/getstates` | WeCom、DownstreamClient | 存档匹配 | — |

## 服务与收款

### advancedApi

**资源文件** [`advanced_api.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/advanced_api.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [取消订单](https://developer.work.weixin.qq.com/document/path/100298) | `advancedApi.cancelOrder()` | `POST /cgi-bin/advanced_api/cancel_order` | ProviderClient | 存档匹配 | — |
| [为企业下单购买高级接口](https://developer.work.weixin.qq.com/document/path/100297) | `advancedApi.createOrder()` | `POST /cgi-bin/advanced_api/create_order` | ProviderClient | 存档匹配 | — |
| [获取企业已购信息](https://developer.work.weixin.qq.com/document/path/100302) | `advancedApi.getCorpBuyInfo()` | `POST /cgi-bin/advanced_api/get_corp_buy_info` | ProviderClient | 存档匹配 | — |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/100301) | `advancedApi.getOrder()` | `POST /cgi-bin/advanced_api/get_order` | ProviderClient | 存档匹配 | — |
| [获取订单列表](https://developer.work.weixin.qq.com/document/path/100300) | `advancedApi.listOrder()` | `POST /cgi-bin/advanced_api/list_order` | ProviderClient | 存档匹配 | — |
| [使用余额支付订单](https://developer.work.weixin.qq.com/document/path/100299) | `advancedApi.submitPay()` | `POST /cgi-bin/advanced_api/submit_pay` | ProviderClient | 存档匹配 | — |

### advancedFeature

**资源文件** [`advanced_feature.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/advanced_feature.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [批量获取申请单ID](https://developer.work.weixin.qq.com/document/path/99883) | `advancedFeature.getApplyIdList()` | `POST /cgi-bin/advanced_feature/get_apply_id_list` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取申请单详细信息](https://developer.work.weixin.qq.com/document/path/99885) | `advancedFeature.getApprovalInfo()` | `POST /cgi-bin/advanced_feature/get_approval_info` | WeCom、DownstreamClient | 存档匹配 | — |
| [设置审批单审批信息](https://developer.work.weixin.qq.com/document/path/99880) | `advancedFeature.setApprovalDetail()` | `POST /cgi-bin/advanced_feature/set_approval_detail` | WeCom、DownstreamClient | 存档匹配 | — |

### card

**资源文件** [`card/invoice/reimburse.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/card/invoice/reimburse.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [查询电子发票](https://developer.work.weixin.qq.com/document/path/90284) | `card.invoice.reimburse.getInvoiceInfo()` | `POST /cgi-bin/card/invoice/reimburse/getinvoiceinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `cards.invoice.reimburse.getInvoiceInfo()` |
| [批量查询电子发票](https://developer.work.weixin.qq.com/document/path/90287) | `card.invoice.reimburse.getInvoiceInfoBatch()` | `POST /cgi-bin/card/invoice/reimburse/getinvoiceinfobatch` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `cards.invoice.reimburse.getInvoiceInfoBatch()` |
| [更新发票状态](https://developer.work.weixin.qq.com/document/path/90285) | `card.invoice.reimburse.updateInvoiceStatus()` | `POST /cgi-bin/card/invoice/reimburse/updateinvoicestatus` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `cards.invoice.reimburse.updateInvoiceStatus()` |
| [批量更新发票状态](https://developer.work.weixin.qq.com/document/path/90286) | `card.invoice.reimburse.updateStatusBatch()` | `POST /cgi-bin/card/invoice/reimburse/updatestatusbatch` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `cards.invoice.reimburse.updateStatusBatch()` |

### license

**资源文件** [`license/account.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/license/account.ts)、[`license/license.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/license/license.ts)、[`license/order.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/license/order.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [激活账号](https://developer.work.weixin.qq.com/document/path/95553) | `license.account.activeAccount()` | `POST /cgi-bin/license/active_account` | ProviderClient | 存档匹配 | `licenses.activeAccount()` |
| [指定账号类型激活](https://developer.work.weixin.qq.com/document/path/95553) | `license.account.activeAccountByType()` | `POST /cgi-bin/license/active_account_by_type` | ProviderClient | 存档匹配 | `licenses.activeAccountByType()` |
| [批量激活账号](https://developer.work.weixin.qq.com/document/path/95553) | `license.account.batchActiveAccount()` | `POST /cgi-bin/license/batch_active_account` | ProviderClient | 存档匹配 | `licenses.batchActiveAccount()` |
| [批量获取激活码详情](https://developer.work.weixin.qq.com/document/path/95552) | `license.account.batchGetActiveInfoByCode()` | `POST /cgi-bin/license/batch_get_active_info_by_code` | ProviderClient | 存档匹配 | `licenses.batchGetActiveInfoByCode()` |
| [分配激活码给下游/下级企业](https://developer.work.weixin.qq.com/document/path/96059) | `license.account.batchShareActiveCode()` | `POST /cgi-bin/license/batch_share_active_code` | ProviderClient | 存档匹配 | `licenses.batchShareActiveCode()` |
| [账号继承](https://developer.work.weixin.qq.com/document/path/95673) | `license.account.batchTransferLicense()` | `POST /cgi-bin/license/batch_transfer_license` | ProviderClient | 存档匹配 | `licenses.batchTransferLicense()` |
| [获取激活码详情](https://developer.work.weixin.qq.com/document/path/95552) | `license.account.getActiveInfoByCode()` | `POST /cgi-bin/license/get_active_info_by_code` | ProviderClient | 存档匹配 | `licenses.getActiveInfoByCode()` |
| [获取成员的激活详情](https://developer.work.weixin.qq.com/document/path/95555) | `license.account.getActiveInfoByUser()` | `POST /cgi-bin/license/get_active_info_by_user` | ProviderClient | 存档匹配 | `licenses.getActiveInfoByUser()` |
| [获取企业的账号列表](https://developer.work.weixin.qq.com/document/path/95544) | `license.account.listActivedAccount()` | `POST /cgi-bin/license/list_actived_account` | ProviderClient | 存档匹配 | `licenses.listActivedAccount()` |
| [获取应用的接口许可状态](https://developer.work.weixin.qq.com/document/path/95844) | `license.getAppLicenseInfo()` | `POST /cgi-bin/license/get_app_license_info` | ProviderClient | 存档匹配 | `licenses.getAppLicenseInfo()` |
| [查询企业的许可自动激活状态](https://developer.work.weixin.qq.com/document/path/95874) | `license.getAutoActiveStatus()` | `POST /cgi-bin/license/get_auto_active_status` | ProviderClient | 存档匹配 | `licenses.getAutoActiveStatus()` |
| [设置企业的许可自动激活状态](https://developer.work.weixin.qq.com/document/path/95873) | `license.setAutoActiveStatus()` | `POST /cgi-bin/license/set_auto_active_status` | ProviderClient | 存档匹配 | `licenses.setAutoActiveStatus()` |
| [民生优惠条件查询](https://developer.work.weixin.qq.com/document/path/96515) | `license.supportPolicyQuery()` | `POST /cgi-bin/license/support_policy_query` | ProviderClient | 存档匹配 | `licenses.supportPolicyQuery()` |
| [取消订单](https://developer.work.weixin.qq.com/document/path/96106) | `license.order.cancelOrder()` | `POST /cgi-bin/license/cancel_order` | ProviderClient | 存档匹配 | `licenses.cancelOrder()` |
| [下单购买账号](https://developer.work.weixin.qq.com/document/path/95644) | `license.order.createNewOrder()` | `POST /cgi-bin/license/create_new_order` | ProviderClient | 存档匹配 | `licenses.createNewOrder()` |
| [创建多企业新购任务](https://developer.work.weixin.qq.com/document/path/98892) | `license.order.createNewOrderJob()` | `POST /cgi-bin/license/create_new_order_job` | ProviderClient | 存档匹配 | `licenses.createNewOrderJob()` |
| [创建续期任务](https://developer.work.weixin.qq.com/document/path/95646) | `license.order.createRenewOrderJob()` | `POST /cgi-bin/license/create_renew_order_job` | ProviderClient | 存档匹配 | `licenses.createRenewOrderJob()` |
| [获取多企业新购订单提交结果](https://developer.work.weixin.qq.com/document/path/98892) | `license.order.getNewOrderJobResult()` | `POST /cgi-bin/license/new_order_job_result` | ProviderClient | 存档匹配 | `licenses.newOrderJobResult()` |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/95648) | `license.order.getOrder()` | `POST /cgi-bin/license/get_order` | ProviderClient | 存档匹配 | `licenses.getOrder()` |
| [获取订单支付结果](https://developer.work.weixin.qq.com/document/path/99415) | `license.order.getPayJobResult()` | `POST /cgi-bin/license/pay_job_result` | ProviderClient | 存档匹配 | `licenses.payJobResult()` |
| [获取多企业订单详情](https://developer.work.weixin.qq.com/document/path/98893) | `license.order.getUnionOrder()` | `POST /cgi-bin/license/get_union_order` | ProviderClient | 存档匹配 | `licenses.getUnionOrder()` |
| [获取订单列表](https://developer.work.weixin.qq.com/document/path/95647) | `license.order.listOrder()` | `POST /cgi-bin/license/list_order` | ProviderClient | 存档匹配 | `licenses.listOrder()` |
| [获取订单中的账号列表](https://developer.work.weixin.qq.com/document/path/95649) | `license.order.listOrderAccount()` | `POST /cgi-bin/license/list_order_account` | ProviderClient | 存档匹配 | `licenses.listOrderAccount()` |
| [提交多企业新购订单](https://developer.work.weixin.qq.com/document/path/98892) | `license.order.submitNewOrderJob()` | `POST /cgi-bin/license/submit_new_order_job` | ProviderClient | 存档匹配 | `licenses.submitNewOrderJob()` |
| [提交续期订单](https://developer.work.weixin.qq.com/document/path/95646) | `license.order.submitOrderJob()` | `POST /cgi-bin/license/submit_order_job` | ProviderClient | 存档匹配 | `licenses.submitOrderJob()` |
| [提交余额支付订单任务](https://developer.work.weixin.qq.com/document/path/99415) | `license.order.submitPayJob()` | `POST /cgi-bin/license/submit_pay_job` | ProviderClient | 存档匹配 | `licenses.submitPayJob()` |

### externalPay

**资源文件** [`external_pay.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/external_pay.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取对外收款记录](https://developer.work.weixin.qq.com/document/path/93667) | `externalPay.getBillList()` | `POST /cgi-bin/externalpay/get_bill_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取资金流水](https://developer.work.weixin.qq.com/document/path/98100) | `externalPay.getFundFlow()` | `POST /cgi-bin/externalpay/get_fund_flow` | WeCom、DownstreamClient | 存档匹配 | — |
| [查询商户号详情](https://developer.work.weixin.qq.com/document/path/93666) | `externalPay.getMerchant()` | `POST /cgi-bin/externalpay/getmerchant` | WeCom、DownstreamClient | 存档匹配 | — |
| [获取收款项目的商户单号](https://developer.work.weixin.qq.com/document/path/95944) | `externalPay.getPaymentInfo()` | `POST /cgi-bin/externalpay/get_payment_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [设置商户号使用范围](https://developer.work.weixin.qq.com/document/path/93666) | `externalPay.setMchUseScope()` | `POST /cgi-bin/externalpay/set_mch_use_scope` | WeCom、DownstreamClient | 存档匹配 | — |

### miniAppPay

**资源文件** [`mini_app_pay.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/mini_app_pay.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [提交创建对外收款账户的申请单](https://developer.work.weixin.qq.com/document/path/98973) | `miniAppPay.applyMch()` | `POST /cgi-bin/miniapppay/apply_mch` | WeCom、DownstreamClient | 存档匹配 | — |
| [关闭订单](https://developer.work.weixin.qq.com/document/path/97324) | `miniAppPay.closeOrder()` | `POST /cgi-bin/miniapppay/close_order` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [小程序下单](https://developer.work.weixin.qq.com/document/path/97322) | `miniAppPay.createOrder()` | `POST /cgi-bin/miniapppay/create_order` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询申请单状态](https://developer.work.weixin.qq.com/document/path/98974) | `miniAppPay.getApplymentStatus()` | `POST /cgi-bin/miniapppay/get_applyment_status` | WeCom、DownstreamClient | 存档匹配 | — |
| [交易账单申请](https://developer.work.weixin.qq.com/document/path/98115) | `miniAppPay.getBill()` | `POST /cgi-bin/miniapppay/get_bill` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询订单](https://developer.work.weixin.qq.com/document/path/97323) | `miniAppPay.getOrder()` | `POST /cgi-bin/miniapppay/get_order` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询退款](https://developer.work.weixin.qq.com/document/path/97352) | `miniAppPay.getRefundDetail()` | `POST /cgi-bin/miniapppay/get_refund_detail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取支付签名](https://developer.work.weixin.qq.com/document/path/98130) | `miniAppPay.getSign()` | `POST /cgi-bin/miniapppay/get_sign` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [申请退款](https://developer.work.weixin.qq.com/document/path/97333) | `miniAppPay.refund()` | `POST /cgi-bin/miniapppay/refund` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [提交图片](https://developer.work.weixin.qq.com/document/path/98972) | `miniAppPay.uploadImage()` | `POST /cgi-bin/miniapppay/upload_image` | WeCom、DownstreamClient | 存档匹配 | — |

### payTool

**资源文件** [`pay_tool.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/pay_tool.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [取消收款订单](https://developer.work.weixin.qq.com/document/path/98046) | `payTool.closeOrder()` | `POST /cgi-bin/paytool/close_order` | ProviderClient | 存档匹配 | — |
| [获取发票列表](https://developer.work.weixin.qq.com/document/path/99436) | `payTool.getInvoiceList()` | `POST /cgi-bin/paytool/get_invoice_list` | ProviderClient | 存档匹配 | — |
| [获取收款订单详情](https://developer.work.weixin.qq.com/document/path/98054) | `payTool.getOrderDetail()` | `POST /cgi-bin/paytool/get_order_detail` | ProviderClient | 存档匹配 | — |
| [获取收款订单列表](https://developer.work.weixin.qq.com/document/path/98053) | `payTool.getOrderList()` | `POST /cgi-bin/paytool/get_order_list` | ProviderClient | 存档匹配 | — |
| [标记开票状态](https://developer.work.weixin.qq.com/document/path/99437) | `payTool.markInvoiceStatus()` | `POST /cgi-bin/paytool/mark_invoice_status` | ProviderClient | 存档匹配 | — |
| [创建收款订单](https://developer.work.weixin.qq.com/document/path/98045) | `payTool.openOrder()` | `POST /cgi-bin/paytool/open_order` | ProviderClient | 存档匹配 | — |

## 设备与安全

### deviceData

**资源文件** [`device_data.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/device_data.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [写入门禁通行规则](https://developer.work.weixin.qq.com/document/path/96031) | `deviceData.addAccessControlRule()` | `POST /cgi-bin/devicedata/add_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [删除门禁通行规则](https://developer.work.weixin.qq.com/document/path/96227) | `deviceData.delAccessControlRule()` | `POST /cgi-bin/devicedata/del_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取门禁通行原始数据](https://developer.work.weixin.qq.com/document/path/96029) | `deviceData.getAccessControlData()` | `POST /cgi-bin/devicedata/get_accesscontrol_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [读取门禁通行规则](https://developer.work.weixin.qq.com/document/path/96030) | `deviceData.getAccessControlRule()` | `POST /cgi-bin/devicedata/get_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取硬件授权结果](https://developer.work.weixin.qq.com/document/path/96097) | `deviceData.getAuthInfo()` | `POST /cgi-bin/devicedata/get_auth_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取考勤打卡原始数据](https://developer.work.weixin.qq.com/document/path/96027) | `deviceData.getCheckInData()` | `POST /cgi-bin/devicedata/get_checkin_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取温度检测原始数据](https://developer.work.weixin.qq.com/document/path/96028) | `deviceData.getTemperatureData()` | `POST /cgi-bin/devicedata/get_temperature_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [修改门禁通行规则](https://developer.work.weixin.qq.com/document/path/96221) | `deviceData.modAccessControlRule()` | `POST /cgi-bin/devicedata/mod_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |

### hardware

**资源文件** [`hardware.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/hardware.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取设备自定义参数](https://developer.work.weixin.qq.com/document/path/92739) | `hardware.getDeviceFeature()` | `POST /cgi-bin/hardware/get_device_feature` | ProviderClient | 存档匹配 | `hardwareData.getDeviceFeature()` |
| [获取设备打卡数据](https://developer.work.weixin.qq.com/document/path/94126) | `hardware.getHardwareCheckInData()` | `POST /cgi-bin/hardware/get_hardware_checkin_data` | WeCom、AuthorizedClient、DownstreamClient | 存档匹配 | `hardwareData.getHardwareCheckInData()` |

### security

**资源文件** [`security/admin_oper_log.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/security/admin_oper_log.ts)、[`security/member_oper_log.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/security/member_oper_log.ts)、[`security/network.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/security/network.ts)、[`security/trust_device.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/security/trust_device.ts)、[`security/vip.ts`](https://github.com/iDigimon/wecom.js/blob/main/src/generated/api/security/vip.ts)

| 操作 | 方法 | 接口 | 身份 | 依据 | 兼容方法（已废弃） |
| --- | --- | --- | --- | --- | --- |
| [获取管理端操作日志](https://developer.work.weixin.qq.com/document/path/100179) | `security.adminOperLog.list()` | `POST /cgi-bin/security/admin_oper_log/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [查询成员的文件操作记录](https://developer.work.weixin.qq.com/document/path/98079) | `security.memberOperLog.getFileOperRecord()` | `POST /cgi-bin/security/get_file_oper_record` | WeCom、DownstreamClient | 存档匹配 | `security.getFileOperRecord()` |
| [查询成员的截屏及录屏操作记录](https://developer.work.weixin.qq.com/document/path/100128) | `security.memberOperLog.getScreenOperRecord()` | `POST /cgi-bin/security/get_screen_oper_record` | WeCom、DownstreamClient | 存档匹配 | `security.getScreenOperRecord()` |
| [获取成员操作记录](https://developer.work.weixin.qq.com/document/path/100178) | `security.memberOperLog.list()` | `POST /cgi-bin/security/member_oper_log/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | — |
| [获取企业微信接口IP段](https://developer.work.weixin.qq.com/document/path/92520) | `security.network.getApiDomainIp()` | `GET /cgi-bin/get_api_domain_ip` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `network.getApiDomainIps()` |
| [获取企业微信回调服务器的 IP 段](https://developer.work.weixin.qq.com/document/path/92521) | `security.network.getCallbackIp()` | `GET /cgi-bin/getcallbackip` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 | `network.getCallbackIps()` |
| [获取企业微信域名IP信息](https://developer.work.weixin.qq.com/document/path/100079) | `security.network.getServerDomainIp()` | `GET /cgi-bin/security/get_server_domain_ip` | WeCom | 官方抽查 | `security.getServerDomainIp()` |
| [确认为可信设备](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.approve()` | `POST /cgi-bin/security/trustdevice/approve` | WeCom | 官方抽查 | — |
| [删除设备信息](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.delete()` | `POST /cgi-bin/security/trustdevice/delete` | WeCom | 官方抽查 | — |
| [获取成员使用设备](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.getByUser()` | `POST /cgi-bin/security/trustdevice/get_by_user` | WeCom | 官方抽查 | — |
| [导入可信企业设备](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.import()` | `POST /cgi-bin/security/trustdevice/import` | WeCom | 官方抽查 | — |
| [获取设备信息](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.list()` | `POST /cgi-bin/security/trustdevice/list` | WeCom | 官方抽查 | — |
| [驳回可信设备申请](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.reject()` | `POST /cgi-bin/security/trustdevice/reject` | WeCom | 官方抽查 | — |
| [查询分配高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99503) | `security.vip.getBatchAddJobResult()` | `POST /cgi-bin/security/vip/batch_add_job_result` | WeCom、DownstreamClient | 存档匹配 | `security.vip.batchAddJobResult()` |
| [查询取消高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99505) | `security.vip.getBatchDelJobResult()` | `POST /cgi-bin/security/vip/batch_del_job_result` | WeCom、DownstreamClient | 存档匹配 | `security.vip.batchDelJobResult()` |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99506) | `security.vip.list()` | `POST /cgi-bin/security/vip/list` | WeCom、DownstreamClient | 存档匹配 | — |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99503) | `security.vip.submitBatchAddJob()` | `POST /cgi-bin/security/vip/submit_batch_add_job` | WeCom、DownstreamClient | 存档匹配 | — |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99505) | `security.vip.submitBatchDelJob()` | `POST /cgi-bin/security/vip/submit_batch_del_job` | WeCom、DownstreamClient | 存档匹配 | — |

## 接收回调与被动回复

| 分支 | 适用身份 | 允许回复 | 依据 |
| --- | --- | --- | --- |
| `event.LOCATION` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.active_restored` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.app_email_change.receive_email` | customized、self-built、third-party | none | [97495](https://developer.work.weixin.qq.com/document/path/97495) [97517](https://developer.work.weixin.qq.com/document/path/97517) [97506](https://developer.work.weixin.qq.com/document/path/97506) |
| `event.batch_job_result` | customized、self-built、third-party | none | [94946](https://developer.work.weixin.qq.com/document/path/94946) [96298](https://developer.work.weixin.qq.com/document/path/96298) [90973](https://developer.work.weixin.qq.com/document/path/90973) [91135](https://developer.work.weixin.qq.com/document/path/91135) [96305](https://developer.work.weixin.qq.com/document/path/96305) [95797](https://developer.work.weixin.qq.com/document/path/95797) [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.book_meeting_room` | self-built | none | [95333](https://developer.work.weixin.qq.com/document/path/95333) |
| `event.cancel_meeting_room` | self-built | none | [95333](https://developer.work.weixin.qq.com/document/path/95333) |
| `event.change_app_admin` | third-party | none | [95038](https://developer.work.weixin.qq.com/document/path/95038) |
| `event.change_chain.corp_join` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.create_chain` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.create_group` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.delete_chain` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.delete_group` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.remove_corp` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.update_chain` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.update_corp` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_chain.update_group` | self-built | none | [95796](https://developer.work.weixin.qq.com/document/path/95796) |
| `event.change_contact.create_party` | customized、self-built、third-party | none | [90971](https://developer.work.weixin.qq.com/document/path/90971) [96303](https://developer.work.weixin.qq.com/document/path/96303) [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.change_contact.create_user` | customized、self-built | none | [90970](https://developer.work.weixin.qq.com/document/path/90970) [96302](https://developer.work.weixin.qq.com/document/path/96302) |
| `event.change_contact.delete_party` | customized、self-built、third-party | none | [90971](https://developer.work.weixin.qq.com/document/path/90971) [96303](https://developer.work.weixin.qq.com/document/path/96303) [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.change_contact.delete_user` | customized、self-built | none | [90970](https://developer.work.weixin.qq.com/document/path/90970) [96302](https://developer.work.weixin.qq.com/document/path/96302) |
| `event.change_contact.update_party` | customized、self-built、third-party | none | [90971](https://developer.work.weixin.qq.com/document/path/90971) [96303](https://developer.work.weixin.qq.com/document/path/96303) [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.change_contact.update_tag` | customized、self-built、third-party | none | [90972](https://developer.work.weixin.qq.com/document/path/90972) [96304](https://developer.work.weixin.qq.com/document/path/96304) [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.change_contact.update_user` | customized、self-built | none | [90970](https://developer.work.weixin.qq.com/document/path/90970) [96302](https://developer.work.weixin.qq.com/document/path/96302) |
| `event.change_external_chat.create` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_chat.dismiss` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_chat.update` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_contact.add_external_contact` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_contact.add_half_external_contact` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_contact.del_external_contact` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_contact.del_follow_user` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_contact.edit_external_contact` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_contact.msg_audit_approved` | self-built | none | [92005](https://developer.work.weixin.qq.com/document/path/92005) |
| `event.change_external_contact.transfer_fail` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_tag.create` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_tag.delete` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_tag.shuffle` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_external_tag.update` | customized、self-built | none | [92130](https://developer.work.weixin.qq.com/document/path/92130) [96361](https://developer.work.weixin.qq.com/document/path/96361) |
| `event.change_school_contact.create_deparmtment` | customized、self-built | none | [92052](https://developer.work.weixin.qq.com/document/path/92052) [96717](https://developer.work.weixin.qq.com/document/path/96717) |
| `event.change_school_contact.create_department` | customized、self-built | none | [92052](https://developer.work.weixin.qq.com/document/path/92052) [96717](https://developer.work.weixin.qq.com/document/path/96717) |
| `event.change_school_contact.create_parent` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.create_student` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.delete_deparmtment` | customized、self-built | none | [92052](https://developer.work.weixin.qq.com/document/path/92052) [96717](https://developer.work.weixin.qq.com/document/path/96717) |
| `event.change_school_contact.delete_department` | customized、self-built | none | [92052](https://developer.work.weixin.qq.com/document/path/92052) [96717](https://developer.work.weixin.qq.com/document/path/96717) |
| `event.change_school_contact.delete_parent` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.delete_student` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.subscribe` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.unsubscribe` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.update_deparmtment` | customized、self-built | none | [92052](https://developer.work.weixin.qq.com/document/path/92052) [96717](https://developer.work.weixin.qq.com/document/path/96717) |
| `event.change_school_contact.update_department` | customized、self-built | none | [92052](https://developer.work.weixin.qq.com/document/path/92052) [96717](https://developer.work.weixin.qq.com/document/path/96717) |
| `event.change_school_contact.update_parent` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.change_school_contact.update_student` | customized、self-built | none | [92032](https://developer.work.weixin.qq.com/document/path/92032) [96716](https://developer.work.weixin.qq.com/document/path/96716) |
| `event.click` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.close_inactive_agent` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.customer_acquisition.balance_exhausted` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.balance_increased` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.balance_low` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.customer_start_chat` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.delete_link` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.friend_request` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.link_unavailable` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.message_from_customer` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.open_profile` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.customer_acquisition.quota_expire_soon` | customized、self-built | none | [97299](https://developer.work.weixin.qq.com/document/path/97299) [98958](https://developer.work.weixin.qq.com/document/path/98958) |
| `event.delete_calendar` | customized、self-built、third-party | none | [97728](https://developer.work.weixin.qq.com/document/path/97728) [97806](https://developer.work.weixin.qq.com/document/path/97806) [97771](https://developer.work.weixin.qq.com/document/path/97771) |
| `event.delete_schedule` | customized、self-built、third-party | none | [97732](https://developer.work.weixin.qq.com/document/path/97732) [97810](https://developer.work.weixin.qq.com/document/path/97810) [97774](https://developer.work.weixin.qq.com/document/path/97774) |
| `event.doc_change.delete_doc` | customized、self-built、third-party | none | [97834](https://developer.work.weixin.qq.com/document/path/97834) [97840](https://developer.work.weixin.qq.com/document/path/97840) [97837](https://developer.work.weixin.qq.com/document/path/97837) |
| `event.doc_change.delete_form` | customized、self-built、third-party | none | [98095](https://developer.work.weixin.qq.com/document/path/98095) [98055](https://developer.work.weixin.qq.com/document/path/98055) [98097](https://developer.work.weixin.qq.com/document/path/98097) |
| `event.doc_change.doc_member_change` | customized、self-built、third-party | none | [97833](https://developer.work.weixin.qq.com/document/path/97833) [97839](https://developer.work.weixin.qq.com/document/path/97839) [97836](https://developer.work.weixin.qq.com/document/path/97836) |
| `event.doc_change.form_complete` | customized、self-built、third-party | none | [97835](https://developer.work.weixin.qq.com/document/path/97835) [97841](https://developer.work.weixin.qq.com/document/path/97841) [97838](https://developer.work.weixin.qq.com/document/path/97838) |
| `event.doc_change.form_settings_change` | customized、self-built、third-party | none | [98096](https://developer.work.weixin.qq.com/document/path/98096) [98056](https://developer.work.weixin.qq.com/document/path/98056) [98098](https://developer.work.weixin.qq.com/document/path/98098) |
| `event.enter_agent` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.finish_vip_account_approval` | self-built | none | [99877](https://developer.work.weixin.qq.com/document/path/99877) |
| `event.inactive_alert` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.kf_account_auth_change` | customized、self-built、third-party | none | [97712](https://developer.work.weixin.qq.com/document/path/97712) [97302](https://developer.work.weixin.qq.com/document/path/97302) [97713](https://developer.work.weixin.qq.com/document/path/97713) |
| `event.kf_msg_or_event` | customized、self-built、third-party | none | [94670](https://developer.work.weixin.qq.com/document/path/94670) [94699](https://developer.work.weixin.qq.com/document/path/94699) [96426](https://developer.work.weixin.qq.com/document/path/96426) |
| `event.living_status_change` | customized、self-built、third-party | none | [94145](https://developer.work.weixin.qq.com/document/path/94145) [96842](https://developer.work.weixin.qq.com/document/path/96842) [94308](https://developer.work.weixin.qq.com/document/path/94308) |
| `event.location_select` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.low_active` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.low_active_alert` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.meeting_change.cancel_enroll` | self-built | none | [98782](https://developer.work.weixin.qq.com/document/path/98782) |
| `event.meeting_change.cancel_meeting` | customized、self-built、third-party | none | [99082](https://developer.work.weixin.qq.com/document/path/99082) [97451](https://developer.work.weixin.qq.com/document/path/97451) [97459](https://developer.work.weixin.qq.com/document/path/97459) |
| `event.meeting_change.close_screen_share` | self-built | none | [98396](https://developer.work.weixin.qq.com/document/path/98396) |
| `event.meeting_change.delete_recording` | self-built | none | [98404](https://developer.work.weixin.qq.com/document/path/98404) |
| `event.meeting_change.enroll` | self-built | none | [98781](https://developer.work.weixin.qq.com/document/path/98781) |
| `event.meeting_change.join_from_meeting_room` | self-built | none | [98393](https://developer.work.weixin.qq.com/document/path/98393) |
| `event.meeting_change.join_meeting` | self-built | none | [98348](https://developer.work.weixin.qq.com/document/path/98348) |
| `event.meeting_change.join_meeting_before_host` | self-built | none | [98353](https://developer.work.weixin.qq.com/document/path/98353) |
| `event.meeting_change.join_waiting_room` | self-built | none | [98354](https://developer.work.weixin.qq.com/document/path/98354) |
| `event.meeting_change.medium_upload` | self-built | none | [98775](https://developer.work.weixin.qq.com/document/path/98775) |
| `event.meeting_change.meeting_end` | self-built | none | [98337](https://developer.work.weixin.qq.com/document/path/98337) |
| `event.meeting_change.meeting_mute_all` | self-built | none | [98341](https://developer.work.weixin.qq.com/document/path/98341) |
| `event.meeting_change.meeting_room_response` | self-built | none | [98783](https://developer.work.weixin.qq.com/document/path/98783) |
| `event.meeting_change.meeting_start` | self-built | none | [98333](https://developer.work.weixin.qq.com/document/path/98333) |
| `event.meeting_change.meeting_unmute_all` | self-built | none | [98345](https://developer.work.weixin.qq.com/document/path/98345) |
| `event.meeting_change.modify_meeting` | customized、self-built、third-party | none | [99081](https://developer.work.weixin.qq.com/document/path/99081) [97451](https://developer.work.weixin.qq.com/document/path/97451) [97459](https://developer.work.weixin.qq.com/document/path/97459) |
| `event.meeting_change.move_to_waiting_room` | self-built | none | [98394](https://developer.work.weixin.qq.com/document/path/98394) |
| `event.meeting_change.open_screen_share` | self-built | none | [98395](https://developer.work.weixin.qq.com/document/path/98395) |
| `event.meeting_change.pause_recording` | self-built | none | [98399](https://developer.work.weixin.qq.com/document/path/98399) |
| `event.meeting_change.pstn_status_update` | self-built | none | [98774](https://developer.work.weixin.qq.com/document/path/98774) |
| `event.meeting_change.quit_meeting` | self-built | none | [98352](https://developer.work.weixin.qq.com/document/path/98352) |
| `event.meeting_change.quit_waiting_room` | self-built | none | [98355](https://developer.work.weixin.qq.com/document/path/98355) |
| `event.meeting_change.recording_complete` | self-built | none | [98402](https://developer.work.weixin.qq.com/document/path/98402) |
| `event.meeting_change.resume_recording` | self-built | none | [98400](https://developer.work.weixin.qq.com/document/path/98400) |
| `event.meeting_change.role_change` | self-built | none | [98397](https://developer.work.weixin.qq.com/document/path/98397) |
| `event.meeting_change.start_recording` | self-built | none | [98398](https://developer.work.weixin.qq.com/document/path/98398) |
| `event.meeting_change.stop_recording` | self-built | none | [98401](https://developer.work.weixin.qq.com/document/path/98401) |
| `event.meeting_change.webinar_role_change` | self-built | none | [98771](https://developer.work.weixin.qq.com/document/path/98771) |
| `event.meeting_change.webinar_warm_up_upload` | self-built | none | [98773](https://developer.work.weixin.qq.com/document/path/98773) |
| `event.meeting_statistics.start_meeting` | self-built | none | [99648](https://developer.work.weixin.qq.com/document/path/99648) |
| `event.modify_calendar` | customized、self-built、third-party | none | [97730](https://developer.work.weixin.qq.com/document/path/97730) [97808](https://developer.work.weixin.qq.com/document/path/97808) [97772](https://developer.work.weixin.qq.com/document/path/97772) |
| `event.modify_schedule` | customized、self-built、third-party | none | [97731](https://developer.work.weixin.qq.com/document/path/97731) [97809](https://developer.work.weixin.qq.com/document/path/97809) [97773](https://developer.work.weixin.qq.com/document/path/97773) |
| `event.msgaudit_notify` | self-built | none | [95039](https://developer.work.weixin.qq.com/document/path/95039) |
| `event.open_approval_change` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) [90269](https://developer.work.weixin.qq.com/document/path/90269) [97114](https://developer.work.weixin.qq.com/document/path/97114) [93798](https://developer.work.weixin.qq.com/document/path/93798) |
| `event.pic_photo_or_album` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.pic_sysphoto` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.pic_weixin` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.program_notify` | customized、self-built、third-party | none | [99998](https://developer.work.weixin.qq.com/document/path/99998) [99843](https://developer.work.weixin.qq.com/document/path/99843) [100048](https://developer.work.weixin.qq.com/document/path/100048) |
| `event.public_email_change.receive_email` | self-built | none | [100180](https://developer.work.weixin.qq.com/document/path/100180) |
| `event.reopen_inactive_agent` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.respond_schedule` | customized、self-built、third-party | none | [98111](https://developer.work.weixin.qq.com/document/path/98111) [98099](https://developer.work.weixin.qq.com/document/path/98099) [98110](https://developer.work.weixin.qq.com/document/path/98110) |
| `event.scancode_push` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.scancode_waitmsg` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.security.change_domain_ip` | self-built | none | [100080](https://developer.work.weixin.qq.com/document/path/100080) |
| `event.share_agent_change` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.share_chain_change` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.smart_sheet_change.add_filed` | customized、self-built、third-party | none | [100987](https://developer.work.weixin.qq.com/document/path/100987) [101016](https://developer.work.weixin.qq.com/document/path/101016) [101018](https://developer.work.weixin.qq.com/document/path/101018) |
| `event.smart_sheet_change.add_record` | customized、self-built、third-party | none | [100986](https://developer.work.weixin.qq.com/document/path/100986) [101017](https://developer.work.weixin.qq.com/document/path/101017) [101019](https://developer.work.weixin.qq.com/document/path/101019) |
| `event.smart_sheet_change.delete_filed` | customized、self-built、third-party | none | [100987](https://developer.work.weixin.qq.com/document/path/100987) [101016](https://developer.work.weixin.qq.com/document/path/101016) [101018](https://developer.work.weixin.qq.com/document/path/101018) |
| `event.smart_sheet_change.delete_record` | customized、self-built、third-party | none | [100986](https://developer.work.weixin.qq.com/document/path/100986) [101017](https://developer.work.weixin.qq.com/document/path/101017) [101019](https://developer.work.weixin.qq.com/document/path/101019) |
| `event.smart_sheet_change.update_filed` | customized、self-built、third-party | none | [100987](https://developer.work.weixin.qq.com/document/path/100987) [101016](https://developer.work.weixin.qq.com/document/path/101016) [101018](https://developer.work.weixin.qq.com/document/path/101018) |
| `event.smart_sheet_change.update_record` | customized、self-built、third-party | none | [100986](https://developer.work.weixin.qq.com/document/path/100986) [101017](https://developer.work.weixin.qq.com/document/path/101017) [101019](https://developer.work.weixin.qq.com/document/path/101019) |
| `event.submit_vip_account_approval` | self-built | none | [99876](https://developer.work.weixin.qq.com/document/path/99876) |
| `event.subscribe` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.switch_workbench_mode` | customized、self-built、third-party | none | [92535](https://developer.work.weixin.qq.com/document/path/92535) [94620](https://developer.work.weixin.qq.com/document/path/94620) [96454](https://developer.work.weixin.qq.com/document/path/96454) |
| `event.sys_approval_change` | customized、self-built、third-party | none | [91815](https://developer.work.weixin.qq.com/document/path/91815) [96508](https://developer.work.weixin.qq.com/document/path/96508) [92633](https://developer.work.weixin.qq.com/document/path/92633) |
| `event.template_card_event` | customized、self-built、third-party | card | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.template_card_menu_event` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.unlicensed_notify` | customized、third-party | none | [95716](https://developer.work.weixin.qq.com/document/path/95716) [97195](https://developer.work.weixin.qq.com/document/path/97195) |
| `event.unsubscribe` | customized、self-built、third-party | none | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.upload_media_job_finish` | customized、self-built、third-party | none | [96219](https://developer.work.weixin.qq.com/document/path/96219) [97126](https://developer.work.weixin.qq.com/document/path/97126) [96488](https://developer.work.weixin.qq.com/document/path/96488) |
| `event.view` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.view_miniprogram` | customized、self-built、third-party | message | [90240](https://developer.work.weixin.qq.com/document/path/90240) [90376](https://developer.work.weixin.qq.com/document/path/90376) [96468](https://developer.work.weixin.qq.com/document/path/96468) |
| `event.wedrive_file_change.create_file` | customized、self-built、third-party | none | [97900](https://developer.work.weixin.qq.com/document/path/97900) [97975](https://developer.work.weixin.qq.com/document/path/97975) [97934](https://developer.work.weixin.qq.com/document/path/97934) |
| `event.wedrive_file_change.delete_file` | customized、self-built、third-party | none | [97900](https://developer.work.weixin.qq.com/document/path/97900) [97975](https://developer.work.weixin.qq.com/document/path/97975) [97934](https://developer.work.weixin.qq.com/document/path/97934) |
| `event.wedrive_file_change.move_file` | customized、self-built、third-party | none | [97900](https://developer.work.weixin.qq.com/document/path/97900) [97975](https://developer.work.weixin.qq.com/document/path/97975) [97934](https://developer.work.weixin.qq.com/document/path/97934) |
| `event.wedrive_file_change.rename_file` | customized、self-built、third-party | none | [97900](https://developer.work.weixin.qq.com/document/path/97900) [97975](https://developer.work.weixin.qq.com/document/path/97975) [97934](https://developer.work.weixin.qq.com/document/path/97934) |
| `event.wedrive_file_change.update_file` | customized、self-built、third-party | none | [97900](https://developer.work.weixin.qq.com/document/path/97900) [97975](https://developer.work.weixin.qq.com/document/path/97975) [97934](https://developer.work.weixin.qq.com/document/path/97934) |
| `event.wedrive_insufficient_capacity` | customized、self-built、third-party | none | [97898](https://developer.work.weixin.qq.com/document/path/97898) [97972](https://developer.work.weixin.qq.com/document/path/97972) [97932](https://developer.work.weixin.qq.com/document/path/97932) |
| `event.wedrive_space_change.dismiss_space` | customized、self-built、third-party | none | [97899](https://developer.work.weixin.qq.com/document/path/97899) [97973](https://developer.work.weixin.qq.com/document/path/97973) [97933](https://developer.work.weixin.qq.com/document/path/97933) [97901](https://developer.work.weixin.qq.com/document/path/97901) [97976](https://developer.work.weixin.qq.com/document/path/97976) [97935](https://developer.work.weixin.qq.com/document/path/97935) |
| `event.wedrive_space_change.space_member_change` | customized、self-built、third-party | none | [97902](https://developer.work.weixin.qq.com/document/path/97902) [97977](https://developer.work.weixin.qq.com/document/path/97977) [97936](https://developer.work.weixin.qq.com/document/path/97936) |
| `event.wedrive_space_change.space_security_settings_change` | customized、self-built、third-party | none | [97903](https://developer.work.weixin.qq.com/document/path/97903) [97978](https://developer.work.weixin.qq.com/document/path/97978) [97937](https://developer.work.weixin.qq.com/document/path/97937) |
| `message.image` | customized、self-built、third-party | message | [90239](https://developer.work.weixin.qq.com/document/path/90239) [90375](https://developer.work.weixin.qq.com/document/path/90375) [96467](https://developer.work.weixin.qq.com/document/path/96467) |
| `message.link` | customized、self-built、third-party | message | [90239](https://developer.work.weixin.qq.com/document/path/90239) [90375](https://developer.work.weixin.qq.com/document/path/90375) [96467](https://developer.work.weixin.qq.com/document/path/96467) |
| `message.location` | customized、self-built、third-party | message | [90239](https://developer.work.weixin.qq.com/document/path/90239) [90375](https://developer.work.weixin.qq.com/document/path/90375) [96467](https://developer.work.weixin.qq.com/document/path/96467) |
| `message.text` | customized、self-built、third-party | message | [90239](https://developer.work.weixin.qq.com/document/path/90239) [90375](https://developer.work.weixin.qq.com/document/path/90375) [96467](https://developer.work.weixin.qq.com/document/path/96467) |
| `message.video` | customized、self-built、third-party | message | [90239](https://developer.work.weixin.qq.com/document/path/90239) [90375](https://developer.work.weixin.qq.com/document/path/90375) [96467](https://developer.work.weixin.qq.com/document/path/96467) |
| `message.voice` | customized、self-built、third-party | message | [90239](https://developer.work.weixin.qq.com/document/path/90239) [90375](https://developer.work.weixin.qq.com/document/path/90375) [96467](https://developer.work.weixin.qq.com/document/path/96467) |
| `suite.approve_special_auth` | customized、third-party | none | [98959](https://developer.work.weixin.qq.com/document/path/98959) [98962](https://developer.work.weixin.qq.com/document/path/98962) |
| `suite.batch_job_result` | third-party | none | [94956](https://developer.work.weixin.qq.com/document/path/94956) |
| `suite.cancel_auth` | customized、third-party | none | [100964](https://developer.work.weixin.qq.com/document/path/100964) [100965](https://developer.work.weixin.qq.com/document/path/100965) [97086](https://developer.work.weixin.qq.com/document/path/97086) [99680](https://developer.work.weixin.qq.com/document/path/99680) |
| `suite.cancel_order` | customized、third-party | none | [99353](https://developer.work.weixin.qq.com/document/path/99353) [99392](https://developer.work.weixin.qq.com/document/path/99392) |
| `suite.cancel_special_auth` | customized、third-party | none | [98959](https://developer.work.weixin.qq.com/document/path/98959) [98962](https://developer.work.weixin.qq.com/document/path/98962) |
| `suite.change_auth` | customized、third-party | none | [100964](https://developer.work.weixin.qq.com/document/path/100964) [100965](https://developer.work.weixin.qq.com/document/path/100965) [97086](https://developer.work.weixin.qq.com/document/path/97086) [99680](https://developer.work.weixin.qq.com/document/path/99680) [99487](https://developer.work.weixin.qq.com/document/path/99487) [99401](https://developer.work.weixin.qq.com/document/path/99401) |
| `suite.change_contact.create_party` | third-party | none | [90640](https://developer.work.weixin.qq.com/document/path/90640) [92655](https://developer.work.weixin.qq.com/document/path/92655) |
| `suite.change_contact.create_user` | third-party | none | [90639](https://developer.work.weixin.qq.com/document/path/90639) [92654](https://developer.work.weixin.qq.com/document/path/92654) |
| `suite.change_contact.delete_party` | third-party | none | [90640](https://developer.work.weixin.qq.com/document/path/90640) [92655](https://developer.work.weixin.qq.com/document/path/92655) |
| `suite.change_contact.delete_user` | third-party | none | [90639](https://developer.work.weixin.qq.com/document/path/90639) [92654](https://developer.work.weixin.qq.com/document/path/92654) |
| `suite.change_contact.update_party` | third-party | none | [90640](https://developer.work.weixin.qq.com/document/path/90640) [92655](https://developer.work.weixin.qq.com/document/path/92655) |
| `suite.change_contact.update_tag` | third-party | none | [90641](https://developer.work.weixin.qq.com/document/path/90641) [92656](https://developer.work.weixin.qq.com/document/path/92656) |
| `suite.change_contact.update_user` | third-party | none | [90639](https://developer.work.weixin.qq.com/document/path/90639) [92654](https://developer.work.weixin.qq.com/document/path/92654) |
| `suite.change_editon` | third-party | none | [91933](https://developer.work.weixin.qq.com/document/path/91933) |
| `suite.change_external_chat.create` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_chat.dismiss` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_chat.update` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_contact.add_external_contact` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.change_external_contact.add_half_external_contact` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_contact.del_external_contact` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_contact.del_follow_user` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_contact.edit_external_contact` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_contact.transfer_fail` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_tag.create` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_tag.delete` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_tag.shuffle` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_external_tag.update` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.change_order` | customized、third-party | none | [91930](https://developer.work.weixin.qq.com/document/path/91930) [99388](https://developer.work.weixin.qq.com/document/path/99388) |
| `suite.change_school_contact.create_department` | third-party | none | [92050](https://developer.work.weixin.qq.com/document/path/92050) |
| `suite.change_school_contact.create_parent` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.create_student` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.delete_department` | third-party | none | [92050](https://developer.work.weixin.qq.com/document/path/92050) |
| `suite.change_school_contact.delete_parent` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.delete_student` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.subscribe` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.unsubscribe` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.update_department` | third-party | none | [92050](https://developer.work.weixin.qq.com/document/path/92050) |
| `suite.change_school_contact.update_parent` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact.update_student` | third-party | none | [92051](https://developer.work.weixin.qq.com/document/path/92051) |
| `suite.change_school_contact_batch` | third-party | none | [97281](https://developer.work.weixin.qq.com/document/path/97281) |
| `suite.chat_archive_audit_approved_single` | customized、third-party | none | [99532](https://developer.work.weixin.qq.com/document/path/99532) [99681](https://developer.work.weixin.qq.com/document/path/99681) |
| `suite.chat_archive_export_finished` | customized、third-party | none | [99620](https://developer.work.weixin.qq.com/document/path/99620) [99679](https://developer.work.weixin.qq.com/document/path/99679) |
| `suite.conversation_new_message` | customized、third-party | none | [97085](https://developer.work.weixin.qq.com/document/path/97085) [99682](https://developer.work.weixin.qq.com/document/path/99682) |
| `suite.corp_arch_auth` | third-party | none | [97378](https://developer.work.weixin.qq.com/document/path/97378) |
| `suite.create_auth` | customized、third-party | none | [100964](https://developer.work.weixin.qq.com/document/path/100964) [100965](https://developer.work.weixin.qq.com/document/path/100965) [97086](https://developer.work.weixin.qq.com/document/path/97086) [99680](https://developer.work.weixin.qq.com/document/path/99680) [99401](https://developer.work.weixin.qq.com/document/path/99401) |
| `suite.customer_acquisition.balance_exhausted` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.balance_increased` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.balance_low` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.change_price` | third-party | none | [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.customer_start_chat` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.delete_link` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.friend_request` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.link_unavailable` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.message_from_customer` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.open_profile` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.quota_expire_soon` | third-party | none | [97402](https://developer.work.weixin.qq.com/document/path/97402) |
| `suite.customer_acquisition.service_balance_consumed` | third-party | none | [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.service_balance_exhausted` | third-party | none | [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition.service_balance_low` | third-party | none | [99485](https://developer.work.weixin.qq.com/document/path/99485) |
| `suite.customer_acquisition_permit_change` | third-party | none | [92277](https://developer.work.weixin.qq.com/document/path/92277) |
| `suite.hit_keyword` | customized、third-party | none | [97244](https://developer.work.weixin.qq.com/document/path/97244) [99683](https://developer.work.weixin.qq.com/document/path/99683) |
| `suite.open_order` | customized、third-party | none | [91929](https://developer.work.weixin.qq.com/document/path/91929) [99387](https://developer.work.weixin.qq.com/document/path/99387) |
| `suite.pay_for_app_success` | customized、third-party | none | [91931](https://developer.work.weixin.qq.com/document/path/91931) [99389](https://developer.work.weixin.qq.com/document/path/99389) |
| `suite.refund` | customized、third-party | none | [91932](https://developer.work.weixin.qq.com/document/path/91932) [99390](https://developer.work.weixin.qq.com/document/path/99390) |
| `suite.reset_permanent_code` | customized、third-party | none | [94758](https://developer.work.weixin.qq.com/document/path/94758) [97175](https://developer.work.weixin.qq.com/document/path/97175) |
| `suite.share_agent_change` | third-party | none | [93373](https://developer.work.weixin.qq.com/document/path/93373) |
| `suite.share_chain_change` | third-party | none | [93373](https://developer.work.weixin.qq.com/document/path/93373) |
| `suite.suite_ticket` | customized、third-party | none | [90628](https://developer.work.weixin.qq.com/document/path/90628) [97173](https://developer.work.weixin.qq.com/document/path/97173) |
| `model.model_ticket` | hardware | none | [96053](https://developer.work.weixin.qq.com/document/path/96053) [96062](https://developer.work.weixin.qq.com/document/path/96062) |
| `text` | 被动回复 | message | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `image` | 被动回复 | message | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `voice` | 被动回复 | message | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `video` | 被动回复 | message | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `news` | 被动回复 | message | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `update_button` | 被动回复 | card | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `update_template_card.text_notice` | 被动回复 | card | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `update_template_card.news_notice` | 被动回复 | card | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `update_template_card.button_interaction` | 被动回复 | card | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `update_template_card.vote_interaction` | 被动回复 | card | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
| `update_template_card.multiple_interaction` | 被动回复 | card | [90241](https://developer.work.weixin.qq.com/document/path/90241) [90377](https://developer.work.weixin.qq.com/document/path/90377) [96469](https://developer.work.weixin.qq.com/document/path/96469) |
