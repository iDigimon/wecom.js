# 企业微信接口索引

[使用说明](README.md) · 828 条出站路由 · 226 个回调分支 · 11 种回复

以下是本包的离线契约覆盖。方法列省略实例前缀，点击操作名查看企业微信文档。身份列为 SDK 入口，实际权限由企业微信决定。AuthorizedClient、DeviceClient、DownstreamClient 和 ContactSyncClient 由对应的工厂方法创建。

2026-12-24 复核。官方正文抽查 7 条，文档存档路径和请求方法匹配 764 条，仅依据 Python 契约 57 条。若匹配的存档编号不同，依据列链接到对应文档。均未做真实账号联调。


## B1

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [创建部门](https://developer.work.weixin.qq.com/document/path/90205) | `departments.create()` | `POST /cgi-bin/department/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除部门](https://developer.work.weixin.qq.com/document/path/90207) | `departments.delete()` | `GET /cgi-bin/department/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取单个部门详情](https://developer.work.weixin.qq.com/document/path/95351) | `departments.get()` | `GET /cgi-bin/department/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取部门列表](https://developer.work.weixin.qq.com/document/path/90208) | `departments.list()` | `GET /cgi-bin/department/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取子部门ID列表](https://developer.work.weixin.qq.com/document/path/95350) | `departments.simpleList()` | `GET /cgi-bin/department/simplelist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新部门](https://developer.work.weixin.qq.com/document/path/90206) | `departments.update()` | `POST /cgi-bin/department/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业微信接口IP段](https://developer.work.weixin.qq.com/document/path/92520) | `network.getApiDomainIps()` | `GET /cgi-bin/get_api_domain_ip` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业的 JS-SDK 签名票据](https://developer.work.weixin.qq.com/document/path/90506) | `auth.getJsApiTicket()` | `GET /cgi-bin/get_jsapi_ticket` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [打开个人聊天窗口schema](https://developer.work.weixin.qq.com/document/path/94345) | `auth.getLaunchCode()` | `POST /cgi-bin/get_launch_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业微信回调服务器的 IP 段](https://developer.work.weixin.qq.com/document/path/92521) | `network.getCallbackIps()` | `GET /cgi-bin/getcallbackip` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取当前企业应用的接口调用凭据](https://developer.work.weixin.qq.com/document/path/91039) | `auth.getAccessToken()` | `GET /cgi-bin/gettoken` | WeCom、CustomizedClient、ContactSyncClient | 官方抽查 |
| [下载指定的临时素材](https://developer.work.weixin.qq.com/document/path/90254) | `media.get()` | `GET /cgi-bin/media/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 |
| [获取高清语音素材](https://developer.work.weixin.qq.com/document/path/90255) | `media.getJsSdk()` | `GET /cgi-bin/media/get/jssdk` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询异步任务结果](https://developer.work.weixin.qq.com/document/path/96219) | `media.getUploadByUrlResult()` | `POST /cgi-bin/media/get_upload_by_url_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [上传临时素材](https://developer.work.weixin.qq.com/document/path/90253) | `media.upload()` | `POST /cgi-bin/media/upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 |
| [上传附件资源](https://developer.work.weixin.qq.com/document/path/95098) | `media.uploadAttachment()` | `POST /cgi-bin/media/upload_attachment` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [生成异步上传任务](https://developer.work.weixin.qq.com/document/path/96219) | `media.uploadByUrl()` | `POST /cgi-bin/media/upload_by_url` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [上传图片](https://developer.work.weixin.qq.com/document/path/90256) | `media.uploadImage()` | `POST /cgi-bin/media/uploadimg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [撤回应用消息](https://developer.work.weixin.qq.com/document/path/94867) | `messages.recall()` | `POST /cgi-bin/message/recall` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [向指定成员、部门或标签发送应用消息](https://developer.work.weixin.qq.com/document/path/90236) | `messages.send()` | `POST /cgi-bin/message/send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 |
| [更新模版卡片消息](https://developer.work.weixin.qq.com/document/path/94888) | `messages.updateTemplateCard()` | `POST /cgi-bin/message/update_template_card` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [登录二次验证](https://developer.work.weixin.qq.com/document/path/90203) | `users.authSuccess()` | `GET /cgi-bin/user/authsucc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量删除成员](https://developer.work.weixin.qq.com/document/path/90199) | `users.batchDelete()` | `POST /cgi-bin/user/batchdelete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询成员用户是否已授权](https://developer.work.weixin.qq.com/document/path/94514) | `users.checkMemberAuth()` | `POST /cgi-bin/user/check_member_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [userid转openid](https://developer.work.weixin.qq.com/document/path/90202) | `users.convertToOpenId()` | `POST /cgi-bin/user/convert_to_openid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [openid转userid](https://developer.work.weixin.qq.com/document/path/90202) | `users.convertToUserId()` | `POST /cgi-bin/user/convert_to_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建成员](https://developer.work.weixin.qq.com/document/path/90195) | `users.create()` | `POST /cgi-bin/user/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除成员](https://developer.work.weixin.qq.com/document/path/90198) | `users.delete()` | `GET /cgi-bin/user/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [读取成员](https://developer.work.weixin.qq.com/document/path/90196) | `users.get()` | `GET /cgi-bin/user/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 官方抽查 |
| [邮箱获取userid](https://developer.work.weixin.qq.com/document/path/95895) | `users.getIdByEmail()` | `POST /cgi-bin/user/get_userid_by_email` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [手机号获取userid](https://developer.work.weixin.qq.com/document/path/95402) | `users.getIdByMobile()` | `POST /cgi-bin/user/getuserid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [通过授权码获取企业成员身份](https://developer.work.weixin.qq.com/document/path/91193) | `users.getUserInfo()` | `GET /cgi-bin/user/getuserinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取部门成员详情](https://developer.work.weixin.qq.com/document/path/90201) | `users.list()` | `GET /cgi-bin/user/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员ID列表](https://developer.work.weixin.qq.com/document/path/96067) [第三方](https://developer.work.weixin.qq.com/document/path/96021) | `users.listIds()` | `POST /cgi-bin/user/list_id` | ContactSyncClient、AuthorizedClient | 官方抽查 |
| [获取成员授权列表](https://developer.work.weixin.qq.com/document/path/94513) | `users.listMemberAuth()` | `POST /cgi-bin/user/list_member_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取选人ticket对应的用户](https://developer.work.weixin.qq.com/document/path/94894) | `users.listSelectedTicketUsers()` | `POST /cgi-bin/user/list_selected_ticket_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取部门成员](https://developer.work.weixin.qq.com/document/path/90200) | `users.simpleList()` | `GET /cgi-bin/user/simplelist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [使用二次验证](https://developer.work.weixin.qq.com/document/path/99500) | `users.tfaSuccess()` | `POST /cgi-bin/user/tfa_succ` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新成员](https://developer.work.weixin.qq.com/document/path/90197) | `users.update()` | `POST /cgi-bin/user/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [通过群机器人 Webhook 发送消息](https://developer.work.weixin.qq.com/document/path/99110) | `send()` | `POST /cgi-bin/webhook/send` | WebhookClient | 官方抽查 |
| [为群机器人上传临时文件或语音素材](https://developer.work.weixin.qq.com/document/path/99110) | `uploadMedia()` | `POST /cgi-bin/webhook/upload_media` | WebhookClient | 存档匹配 |

## B2

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [查询群聊同步开关](https://developer.work.weixin.qq.com/document/path/101948) | `bot.getCompatSync()` | `GET /cgi-bin/aibot/get_compat_sync` | BotClient | 参考契约 |
| [获取调用凭证](https://developer.work.weixin.qq.com/document/path/101910) | `auth.getBotAccessToken()` | `POST /cgi-bin/aibot/get_token` | BotClient | 参考契约 |
| [使用响应码主动回复机器人消息](https://developer.work.weixin.qq.com/document/path/101138) | `bot.response()` | `POST /cgi-bin/aibot/response` | BotClient | 存档匹配 |
| [修改群聊同步开关](https://developer.work.weixin.qq.com/document/path/101948) | `bot.setCompatSync()` | `POST /cgi-bin/aibot/set_compat_sync` | BotClient | 参考契约 |
| [编辑帖子/评论](https://developer.work.weixin.qq.com/document/path/101924) | `bot.topic.edit()` | `POST /cgi-bin/aibot/topic/edit` | BotClient | 参考契约 |
| [获取聊天记录内容](https://developer.work.weixin.qq.com/document/path/101959) | `bot.topic.getChatRecord()` | `POST /cgi-bin/aibot/topic/get_chat_record` | BotClient | 参考契约 |
| [获取指定的帖子列表和内容](https://developer.work.weixin.qq.com/document/path/101913) | `bot.topic.getPostList()` | `POST /cgi-bin/aibot/topic/get_post_list` | BotClient | 参考契约 |
| [获取指定的评论列表和内容](https://developer.work.weixin.qq.com/document/path/101913) | `bot.topic.getReplyList()` | `POST /cgi-bin/aibot/topic/get_reply_list` | BotClient | 参考契约 |
| [获取搜索结果详情](https://developer.work.weixin.qq.com/document/path/101923) | `bot.topic.getSearchResult()` | `POST /cgi-bin/aibot/topic/get_search_result` | BotClient | 参考契约 |
| [获取频道列表](https://developer.work.weixin.qq.com/document/path/101925) | `bot.topic.getTopicList()` | `POST /cgi-bin/aibot/topic/get_topic_list` | BotClient | 参考契约 |
| [获取频道成员列表](https://developer.work.weixin.qq.com/document/path/101925) | `bot.topic.getTopicMemberList()` | `POST /cgi-bin/aibot/topic/get_topic_member_list` | BotClient | 参考契约 |
| [贴表情/取消贴表情](https://developer.work.weixin.qq.com/document/path/101915) | `bot.topic.postEmoji()` | `POST /cgi-bin/aibot/topic/post_emoji` | BotClient | 参考契约 |
| [撤回帖子/评论](https://developer.work.weixin.qq.com/document/path/101924) | `bot.topic.recall()` | `POST /cgi-bin/aibot/topic/recall` | BotClient | 参考契约 |
| [搜索频道列表](https://developer.work.weixin.qq.com/document/path/101923) | `bot.topic.search()` | `POST /cgi-bin/aibot/topic/search` | BotClient | 参考契约 |
| [发送帖子](https://developer.work.weixin.qq.com/document/path/101924) | `bot.topic.sendPost()` | `POST /cgi-bin/aibot/topic/send_post` | BotClient | 参考契约 |
| [发送评论](https://developer.work.weixin.qq.com/document/path/101915) | `bot.topic.sendReply()` | `POST /cgi-bin/aibot/topic/send_reply` | BotClient | 参考契约 |
| [上传分片](https://developer.work.weixin.qq.com/document/path/101917) | `bot.uploadMediaChunk()` | `POST /cgi-bin/aibot/upload_media_chunk` | BotClient | 参考契约 |
| [完成上传](https://developer.work.weixin.qq.com/document/path/101917) | `bot.uploadMediaFinish()` | `POST /cgi-bin/aibot/upload_media_finish` | BotClient | 参考契约 |
| [上传初始化](https://developer.work.weixin.qq.com/document/path/101917) | `bot.uploadMediaInit()` | `POST /cgi-bin/aibot/upload_media_init` | BotClient | 参考契约 |
| [external_userid查询pending_id](https://developer.work.weixin.qq.com/document/path/97357) | `corpGroups.batch.externalUserIdToPendingId()` | `POST /cgi-bin/corpgroup/batch/external_userid_to_pending_id` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业上下游通讯录下的企业信息](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroups.corp.getChainCorpInfo()` | `POST /cgi-bin/corpgroup/corp/get_chain_corpinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业上下游通讯录分组下的企业详情列表](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroups.corp.getChainCorpInfoList()` | `POST /cgi-bin/corpgroup/corp/get_chain_corpinfo_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取上下游通讯录分组](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroups.corp.getChainGroup()` | `POST /cgi-bin/corpgroup/corp/get_chain_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取上下游列表](https://developer.work.weixin.qq.com/document/path/95820) | `corpGroups.corp.getChainList()` | `GET /cgi-bin/corpgroup/corp/get_chain_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询成员自定义id](https://developer.work.weixin.qq.com/document/path/97441) | `corpGroups.corp.getChainUserCustomId()` | `POST /cgi-bin/corpgroup/corp/get_chain_user_custom_id` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取下级/下游企业的access_token](https://developer.work.weixin.qq.com/document/path/93359) | `auth.getDownstreamAccessToken()` | `POST /cgi-bin/corpgroup/corp/gettoken` | WeCom、CustomizedClient | 存档匹配 |
| [获取应用共享信息](https://developer.work.weixin.qq.com/document/path/93403) | `corpGroups.corp.listAppShareInfo()` | `POST /cgi-bin/corpgroup/corp/list_app_share_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [移除企业](https://developer.work.weixin.qq.com/document/path/95822) | `corpGroups.corp.removeCorp()` | `POST /cgi-bin/corpgroup/corp/remove_corp` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取下级企业加入的上下游](https://developer.work.weixin.qq.com/document/path/97442) | `corpGroups.getCorpSharedChainList()` | `POST /cgi-bin/corpgroup/get_corp_shared_chain_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取异步任务结果](https://developer.work.weixin.qq.com/document/path/95823) | `corpGroups.getResult()` | `GET /cgi-bin/corpgroup/getresult` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量导入上下游联系人](https://developer.work.weixin.qq.com/document/path/95821) | `corpGroups.importChainContact()` | `POST /cgi-bin/corpgroup/import_chain_contact` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [新增对接规则](https://developer.work.weixin.qq.com/document/path/95634) | `corpGroups.rule.addRule()` | `POST /cgi-bin/corpgroup/rule/add_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除对接规则](https://developer.work.weixin.qq.com/document/path/95632) | `corpGroups.rule.deleteRule()` | `POST /cgi-bin/corpgroup/rule/delete_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取对接规则详情](https://developer.work.weixin.qq.com/document/path/95633) | `corpGroups.rule.getRuleInfo()` | `POST /cgi-bin/corpgroup/rule/get_rule_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取对接规则id列表](https://developer.work.weixin.qq.com/document/path/95631) | `corpGroups.rule.listIds()` | `POST /cgi-bin/corpgroup/rule/list_ids` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新对接规则](https://developer.work.weixin.qq.com/document/path/95635) | `corpGroups.rule.modifyRule()` | `POST /cgi-bin/corpgroup/rule/modify_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [将 unionid 转换为上下游已添加客户的 external_userid](https://developer.work.weixin.qq.com/document/path/95818) | `corpGroups.unionIdToExternalUserId()` | `POST /cgi-bin/corpgroup/unionid_to_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [unionid查询pending_id](https://developer.work.weixin.qq.com/document/path/97357) | `corpGroups.unionIdToPendingId()` | `POST /cgi-bin/corpgroup/unionid_to_pending_id` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [用小程序临时登录码换取用户身份和会话密钥](https://developer.work.weixin.qq.com/document/path/91507) | `miniPrograms.jsCodeToSession()` | `GET /cgi-bin/miniprogram/jscode2session` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取下级/下游企业小程序session](https://developer.work.weixin.qq.com/document/path/93355) | `miniPrograms.transferSession()` | `POST /cgi-bin/miniprogram/transfer_session` | DownstreamClient | 存档匹配 |
| [获取设备身份识别二维码](https://developer.work.weixin.qq.com/document/path/98024) | `hardware.device.genIdDynamicQrCode()` | `POST /cgi-bin/openhw/device/gen_id_dynamic_qrcode` | HardwareClient、DeviceClient | 存档匹配 |
| [获取设备管理二维码](https://developer.work.weixin.qq.com/document/path/98023) | `hardware.device.genLoginQrCode()` | `POST /cgi-bin/openhw/device/gen_login_qrcode` | DeviceClient | 存档匹配 |
| [获取设备详情](https://developer.work.weixin.qq.com/document/path/95982) | `hardware.device.getDeviceDetail()` | `POST /cgi-bin/openhw/device/get_device_detail` | HardwareClient、DeviceClient | 存档匹配 |
| [获取打印文件](https://developer.work.weixin.qq.com/document/path/96408) | `hardware.device.getPrinterJobDownloadUrl()` | `POST /cgi-bin/openhw/device/get_printer_job_download_url` | DeviceClient | 存档匹配 |
| [获取打印任务列表](https://developer.work.weixin.qq.com/document/path/96407) | `hardware.device.getPrinterJobList()` | `POST /cgi-bin/openhw/device/get_printer_job_list` | DeviceClient | 存档匹配 |
| [获取设备中指定成员的信息](https://developer.work.weixin.qq.com/document/path/96037) | `hardware.device.getUserInfoByIds()` | `POST /cgi-bin/openhw/device/get_userinfo_by_ids` | DeviceClient | 存档匹配 |
| [全量获取设备成员列表](https://developer.work.weixin.qq.com/document/path/95984) | `hardware.device.getUserInfoByPage()` | `POST /cgi-bin/openhw/device/get_userinfo_by_page` | DeviceClient | 存档匹配 |
| [上传扫描文件](https://developer.work.weixin.qq.com/document/path/96410) | `hardware.device.pushScanFile()` | `POST /cgi-bin/openhw/device/push_scan_file` | DeviceClient | 存档匹配 |
| [上报门禁通行记录](https://developer.work.weixin.qq.com/document/path/95997) | `hardware.device.reportAccessData()` | `POST /cgi-bin/openhw/device/report_access_data` | DeviceClient | 存档匹配 |
| [上报成员识别信息变化结果](https://developer.work.weixin.qq.com/document/path/96000) | `hardware.device.reportBioInfoResult()` | `POST /cgi-bin/openhw/device/report_bio_info_result` | DeviceClient | 存档匹配 |
| [上报考勤打卡记录](https://developer.work.weixin.qq.com/document/path/95985) | `hardware.device.reportCheckInData()` | `POST /cgi-bin/openhw/device/report_checkin_data` | DeviceClient | 存档匹配 |
| [更新设备状态](https://developer.work.weixin.qq.com/document/path/95983) | `hardware.device.reportDeviceStatus()` | `POST /cgi-bin/openhw/device/report_device_status` | DeviceClient | 存档匹配 |
| [上报设备固件升级结果](https://developer.work.weixin.qq.com/document/path/95999) | `hardware.device.reportFirmwareUpgradeResult()` | `POST /cgi-bin/openhw/device/report_firmware_upgrade_result` | DeviceClient | 存档匹配 |
| [上报打印任务状态](https://developer.work.weixin.qq.com/document/path/96409) | `hardware.device.reportPrinterJobStatus()` | `POST /cgi-bin/openhw/device/report_printer_job_status` | DeviceClient | 存档匹配 |
| [上报打印机状态变更](https://developer.work.weixin.qq.com/document/path/96411) | `hardware.device.reportPrinterStatus()` | `POST /cgi-bin/openhw/device/report_printer_status` | DeviceClient | 参考契约 |
| [上报远程开门结果](https://developer.work.weixin.qq.com/document/path/96048) | `hardware.device.reportRemoteOpenResult()` | `POST /cgi-bin/openhw/device/report_remote_open_result` | DeviceClient | 存档匹配 |
| [上报体温检测记录](https://developer.work.weixin.qq.com/document/path/95986) | `hardware.device.reportTemperatureData()` | `POST /cgi-bin/openhw/device/report_temperature_data` | DeviceClient | 存档匹配 |
| [返回转码后的打印文件](https://developer.work.weixin.qq.com/document/path/96412) | `hardware.device.setPrinterJobTransResult()` | `POST /cgi-bin/openhw/device/set_printer_job_trans_result` | DeviceClient | 存档匹配 |
| [获取设备授权密钥](https://developer.work.weixin.qq.com/document/path/95993) | `hardware.getDeviceSecret()` | `POST /cgi-bin/openhw/get_device_secret` | HardwareClient、DeviceClient | 存档匹配 |
| [获取设备调用凭证](https://developer.work.weixin.qq.com/document/path/96022) | `auth.getDeviceAccessToken()` | `POST /cgi-bin/openhw/get_device_token` | DeviceClient | 存档匹配 |
| [获取设备型号调用凭证](https://developer.work.weixin.qq.com/document/path/95992) | `auth.getModelAccessToken()` | `POST /cgi-bin/openhw/get_model_token` | HardwareClient、DeviceClient | 存档匹配 |
| [录入设备](https://developer.work.weixin.qq.com/document/path/95980) | `hardware.model.registerSn()` | `POST /cgi-bin/openhw/model/register_sn` | HardwareClient、DeviceClient | 存档匹配 |
| [删除设备](https://developer.work.weixin.qq.com/document/path/95981) | `hardware.model.unregisterSn()` | `POST /cgi-bin/openhw/model/unregister_sn` | HardwareClient、DeviceClient | 存档匹配 |
| [添加设备实例](https://developer.work.weixin.qq.com/document/path/90626) | `service.addDevice()` | `POST /cgi-bin/service/add_device` | ProviderClient | 参考契约 |
| [获取访问用户敏感信息](https://developer.work.weixin.qq.com/document/path/91122) | `service.auth.getUserDetail3rd()` | `POST /cgi-bin/service/auth/getuserdetail3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取访问用户身份](https://developer.work.weixin.qq.com/document/path/91121) | `service.auth.getUserInfo3rd()` | `GET /cgi-bin/service/auth/getuserinfo3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取异步任务结果](https://developer.work.weixin.qq.com/document/path/91882) | `service.batch.getResult()` | `GET /cgi-bin/service/batch/getresult` | ProviderClient | 存档匹配 |
| [批量将成员 userid 转为服务商的 open_userid](https://developer.work.weixin.qq.com/document/path/97062) | `service.batch.userIdToOpenUserId()` | `POST /cgi-bin/service/batch/userid_to_openuserid` | ProviderClient | 参考契约 |
| [安装第三方应用](https://developer.work.weixin.qq.com/document/path/92823) | `service.batchAuth()` | `POST /cgi-bin/service/batch_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [通讯录批量搜索](https://developer.work.weixin.qq.com/document/path/91844) | `service.contact.batchSearch()` | `POST /cgi-bin/service/contact/batchsearch` | ProviderClient | 存档匹配 |
| [异步通讯录id转译](https://developer.work.weixin.qq.com/document/path/91846) | `service.contact.idTranslate()` | `POST /cgi-bin/service/contact/id_translate` | ProviderClient | 存档匹配 |
| [通讯录单个搜索](https://developer.work.weixin.qq.com/document/path/91844) | `service.contact.search()` | `POST /cgi-bin/service/contact/search` | ProviderClient | 存档匹配 |
| [通讯录userid排序](https://developer.work.weixin.qq.com/document/path/92093) | `service.contact.sort()` | `POST /cgi-bin/service/contact/sort` | ProviderClient | 存档匹配 |
| [corpid转换](https://developer.work.weixin.qq.com/document/path/96516) | `service.corpIdToOpenCorpId()` | `POST /cgi-bin/service/corpid_to_opencorpid` | ProviderClient | 存档匹配 |
| [获取代支付流水](https://developer.work.weixin.qq.com/document/path/99602) | `service.customerAcquisition.getBillList()` | `POST /cgi-bin/service/customer_acquisition/get_bill_list` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [取消授权通讯录应用](https://developer.work.weixin.qq.com/document/path/92824) | `service.delContactAuth()` | `GET /cgi-bin/service/del_contact_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [删除设备实例](https://developer.work.weixin.qq.com/document/path/92770) | `service.delDevice()` | `POST /cgi-bin/service/del_device` | ProviderClient | 参考契约 |
| [设置迁移完成](https://developer.work.weixin.qq.com/document/path/96516) | `service.externalContact.finishExternalUserIdMigration()` | `POST /cgi-bin/service/externalcontact/finish_external_userid_migration` | ProviderClient | 存档匹配 |
| [上传设备日志](https://developer.work.weixin.qq.com/document/path/91475) | `service.fetchDeviceLog()` | `POST /cgi-bin/service/fetch_device_log` | ProviderClient | 参考契约 |
| [代开发应用设置迁移完成](https://developer.work.weixin.qq.com/document/path/96518) | `service.finishOpenIdMigration()` | `POST /cgi-bin/service/finish_openid_migration` | ProviderClient | 存档匹配 |
| [充值账户余额查询](https://developer.work.weixin.qq.com/document/path/100137) | `service.getAccountBalance()` | `GET /cgi-bin/service/get_account_balance` | ProviderClient | 存档匹配 |
| [获取应用的管理员列表](https://developer.work.weixin.qq.com/document/path/90791) | `service.getAdminList()` | `POST /cgi-bin/service/get_admin_list` | ThirdPartyClient、AuthorizedClient | 参考契约 |
| [获取应用二维码](https://developer.work.weixin.qq.com/document/path/95430) | `service.getAppQrCode()` | `POST /cgi-bin/service/get_app_qrcode` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [查询授权企业的应用授权信息](https://developer.work.weixin.qq.com/document/path/90604) | `service.getAuthInfo()` | `POST /cgi-bin/service/get_auth_info` | AuthorizedClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/91912) |
| [获取第三方应用在授权企业的调用凭据](https://developer.work.weixin.qq.com/document/path/90605) | `auth.getAccessToken()` | `POST /cgi-bin/service/get_corp_token` | AuthorizedClient | 存档匹配 |
| [获取带参授权链接](https://developer.work.weixin.qq.com/document/path/98744) | `service.getCustomizedAuthUrl()` | `POST /cgi-bin/service/get_customized_auth_url` | ProviderClient | 存档匹配 |
| [查询设备绑定信息](https://developer.work.weixin.qq.com/document/path/90753) | `service.getDeviceAuthInfo()` | `POST /cgi-bin/service/get_device_auth_info` | ProviderClient | 参考契约 |
| [获取登录服务商网站的用户信息](https://developer.work.weixin.qq.com/document/path/91125) | `service.getLoginInfo()` | `POST /cgi-bin/service/get_login_info` | ProviderClient | 参考契约 |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/91909) | `service.getOrder()` | `POST /cgi-bin/service/get_order` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取订单列表](https://developer.work.weixin.qq.com/document/path/91910) | `service.getOrderList()` | `POST /cgi-bin/service/get_order_list` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取企业永久授权码](https://developer.work.weixin.qq.com/document/path/90603) | `service.getPermanentCode()` | `POST /cgi-bin/service/get_permanent_code` | ThirdPartyClient、AuthorizedClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/91911) |
| [获取预授权码](https://developer.work.weixin.qq.com/document/path/90601) | `service.getPreAuthCode()` | `GET /cgi-bin/service/get_pre_auth_code` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取服务商的接口调用凭据](https://developer.work.weixin.qq.com/document/path/91200) | `auth.getProviderAccessToken()` | `POST /cgi-bin/service/get_provider_token` | ProviderClient | 存档匹配 |
| [获取注册码](https://developer.work.weixin.qq.com/document/path/90581) | `service.getRegisterCode()` | `POST /cgi-bin/service/get_register_code` | ProviderClient | 存档匹配 |
| [查询注册状态](https://developer.work.weixin.qq.com/document/path/90582) | `service.getRegisterInfo()` | `POST /cgi-bin/service/get_register_info` | ProviderClient | 存档匹配 |
| [获取第三方应用或代开发模板的调用凭据](https://developer.work.weixin.qq.com/document/path/90600) | `auth.getSuiteAccessToken()` | `POST /cgi-bin/service/get_suite_token` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取访问用户身份](https://developer.work.weixin.qq.com/document/path/91711) | `service.getUserInfo3rd()` | `GET /cgi-bin/service/getuserinfo3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [获取设备列表](https://developer.work.weixin.qq.com/document/path/91346) | `service.listDevice()` | `POST /cgi-bin/service/list_device` | ProviderClient | 参考契约 |
| [服务商上传临时素材](https://developer.work.weixin.qq.com/document/path/99310) | `service.media.upload()` | `POST /cgi-bin/service/media/upload` | ProviderClient | 存档匹配 |
| [用小程序临时登录码换取用户身份和会话密钥](https://developer.work.weixin.qq.com/document/path/92423) | `service.miniProgram.jsCodeToSession()` | `GET /cgi-bin/service/miniprogram/jscode2session` | ThirdPartyClient、AuthorizedClient | 参考契约 |
| [延长试用期](https://developer.work.weixin.qq.com/document/path/91913) | `service.prolongTry()` | `POST /cgi-bin/service/prolong_try` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [重置设备SecretNo](https://developer.work.weixin.qq.com/document/path/90631) | `service.resetSecretNo()` | `POST /cgi-bin/service/reset_secret_no` | ProviderClient | 参考契约 |
| [获取家校访问用户身份](https://developer.work.weixin.qq.com/document/path/95790) | `service.school.getUserInfo3rd()` | `GET /cgi-bin/service/school/getuserinfo3rd` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [设置打印机支持状态](https://developer.work.weixin.qq.com/document/path/92782) | `service.setPrinterSupportState()` | `POST /cgi-bin/service/set_printer_support_state` | ProviderClient | 参考契约 |
| [设置企业相关配置](https://developer.work.weixin.qq.com/document/path/92821) | `service.setSchoolConfig()` | `POST /cgi-bin/service/set_school_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [设置授权配置](https://developer.work.weixin.qq.com/document/path/90602) | `service.setSessionInfo()` | `POST /cgi-bin/service/set_session_info` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [查询授权企业的应用授权信息](https://developer.work.weixin.qq.com/document/path/100779) | `service.v2.getAuthInfo()` | `POST /cgi-bin/service/v2/get_auth_info` | AuthorizedClient | 存档匹配 |
| [用临时授权码换取企业永久授权码及授权信息](https://developer.work.weixin.qq.com/document/path/100776) | `service.v2.getPermanentCode()` | `POST /cgi-bin/service/v2/get_permanent_code` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [设置通讯录同步完成](https://developer.work.weixin.qq.com/document/path/90584) | `sync.contactSyncSuccess()` | `GET /cgi-bin/sync/contact_sync_success` | ProviderClient | 存档匹配 |

## B3

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [批量设置应用在用户工作台展示的数据](https://developer.work.weixin.qq.com/document/path/92535) | `agents.batchSetWorkbenchData()` | `POST /cgi-bin/agent/batch_set_workbench_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [自建应用迁移成代开发应用](https://developer.work.weixin.qq.com/document/path/99617) | `agents.claimCustomizedApp()` | `POST /cgi-bin/agent/claim_customized_app` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除应用](https://developer.work.weixin.qq.com/document/path/92827) | `agents.delete()` | `POST /cgi-bin/agent/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取指定的应用详情](https://developer.work.weixin.qq.com/document/path/90227) | `agents.get()` | `GET /cgi-bin/agent/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取应用管理员列表](https://developer.work.weixin.qq.com/document/path/100073) | `agents.getAdminList()` | `POST /cgi-bin/agent/get_admin_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取应用权限详情](https://developer.work.weixin.qq.com/document/path/99052) | `agents.getPermissions()` | `POST /cgi-bin/agent/get_permissions` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取应用在用户工作台展示的数据](https://developer.work.weixin.qq.com/document/path/92535) | `agents.getWorkbenchData()` | `POST /cgi-bin/agent/get_workbench_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取应用在工作台展示的模版](https://developer.work.weixin.qq.com/document/path/92535) | `agents.getWorkbenchTemplate()` | `POST /cgi-bin/agent/get_workbench_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取access_token对应的应用列表](https://developer.work.weixin.qq.com/document/path/90227) | `agents.list()` | `GET /cgi-bin/agent/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业应用分组列表](https://developer.work.weixin.qq.com/document/path/92820) | `agents.listGroup()` | `GET /cgi-bin/agent/list_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [自建应用迁移成代开发自建应用](https://developer.work.weixin.qq.com/document/path/96072) | `agents.migrateToCustomizedApp()` | `POST /cgi-bin/agent/migrate_to_customized_app` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [批量设置分组](https://developer.work.weixin.qq.com/document/path/92820) | `agents.replaceGroup()` | `POST /cgi-bin/agent/replace_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [设置应用](https://developer.work.weixin.qq.com/document/path/90228) | `agents.set()` | `POST /cgi-bin/agent/set` | WeCom、DownstreamClient | 存档匹配 |
| [设置授权应用可见范围](https://developer.work.weixin.qq.com/document/path/90583) | `agents.setScope()` | `POST /cgi-bin/agent/set_scope` | ProviderClient | 存档匹配 |
| [设置应用在用户工作台展示的数据](https://developer.work.weixin.qq.com/document/path/92535) | `agents.setWorkbenchData()` | `POST /cgi-bin/agent/set_workbench_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置应用在工作台展示的模版](https://developer.work.weixin.qq.com/document/path/92535) | `agents.setWorkbenchTemplate()` | `POST /cgi-bin/agent/set_workbench_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建群聊会话](https://developer.work.weixin.qq.com/document/path/90245) | `appChats.create()` | `POST /cgi-bin/appchat/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取群聊会话](https://developer.work.weixin.qq.com/document/path/98914) | `appChats.get()` | `GET /cgi-bin/appchat/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [应用推送消息](https://developer.work.weixin.qq.com/document/path/90248) | `appChats.send()` | `POST /cgi-bin/appchat/send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改群聊会话](https://developer.work.weixin.qq.com/document/path/98913) | `appChats.update()` | `POST /cgi-bin/appchat/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取用户二次验证信息](https://developer.work.weixin.qq.com/document/path/99499) | `auth.getTfaInfo()` | `POST /cgi-bin/auth/get_tfa_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取访问用户敏感信息](https://developer.work.weixin.qq.com/document/path/95833) | `auth.getUserDetail()` | `POST /cgi-bin/auth/getuserdetail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取访问用户身份](https://developer.work.weixin.qq.com/document/path/91023) | `auth.getUserInfo()` | `GET /cgi-bin/auth/getuserinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取异步任务结果](https://developer.work.weixin.qq.com/document/path/90983) | `batches.getResult()` | `GET /cgi-bin/batch/getresult` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [邀请成员](https://developer.work.weixin.qq.com/document/path/90975) | `batches.invite()` | `POST /cgi-bin/batch/invite` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [将服务商或机器人的密文成员 ID 转为企业 userid](https://developer.work.weixin.qq.com/document/path/95884) | `batches.openUserIdToUserId()` | `POST /cgi-bin/batch/openuserid_to_userid` | WeCom、DownstreamClient | 存档匹配 |
| [全量覆盖部门](https://developer.work.weixin.qq.com/document/path/90982) | `batches.replaceParty()` | `POST /cgi-bin/batch/replaceparty` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [全量覆盖成员](https://developer.work.weixin.qq.com/document/path/90981) | `batches.replaceUser()` | `POST /cgi-bin/batch/replaceuser` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [增量更新成员](https://developer.work.weixin.qq.com/document/path/90980) | `batches.syncUser()` | `POST /cgi-bin/batch/syncuser` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [将企业 userid 转为服务商的 open_userid](https://developer.work.weixin.qq.com/document/path/96516) | `batches.userIdToOpenUserId()` | `POST /cgi-bin/batch/userid_to_openuserid` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [创建规则](https://developer.work.weixin.qq.com/document/path/101536) | `contactRules.create()` | `POST /cgi-bin/contactrule/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除规则](https://developer.work.weixin.qq.com/document/path/101540) | `contactRules.delete()` | `POST /cgi-bin/contactrule/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [读取规则列表](https://developer.work.weixin.qq.com/document/path/101537) | `contactRules.list()` | `POST /cgi-bin/contactrule/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改规则](https://developer.work.weixin.qq.com/document/path/101539) | `contactRules.update()` | `POST /cgi-bin/contactrule/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取接口高频调用凭据](https://developer.work.weixin.qq.com/document/path/96168) | `corporations.applyMassCallTicket()` | `GET /cgi-bin/corp/apply_mass_call_ticket` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取加入企业二维码](https://developer.work.weixin.qq.com/document/path/91714) | `corporations.getJoinQrCode()` | `GET /cgi-bin/corp/get_join_qrcode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [代开发应用查询迁移状态](https://developer.work.weixin.qq.com/document/path/96518) | `corporations.getOpenIdMigration()` | `POST /cgi-bin/corp/get_openid_migration` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [获取审批数据（旧）](https://developer.work.weixin.qq.com/document/path/91530) | `corporations.getApprovalData()` | `POST /cgi-bin/corp/getapprovaldata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询应用审批单的当前状态](https://developer.work.weixin.qq.com/document/path/90269) | `corporations.getOpenApprovalData()` | `POST /cgi-bin/corp/getopenapprovaldata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [导出部门](https://developer.work.weixin.qq.com/document/path/94852) | `exports.department()` | `POST /cgi-bin/export/department` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取导出结果](https://developer.work.weixin.qq.com/document/path/94854) | `exports.getResult()` | `GET /cgi-bin/export/get_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [导出成员](https://developer.work.weixin.qq.com/document/path/94849) | `exports.simpleUser()` | `POST /cgi-bin/export/simple_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [导出标签成员](https://developer.work.weixin.qq.com/document/path/94853) | `exports.tagUser()` | `POST /cgi-bin/export/taguser` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [导出成员详情](https://developer.work.weixin.qq.com/document/path/94851) | `exports.user()` | `POST /cgi-bin/export/user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [申请群ID的升级](https://developer.work.weixin.qq.com/document/path/99601) | `idConvert.applyToUpgradeChatId()` | `POST /cgi-bin/idconvert/apply_to_upgrade_chatid` | CustomizedClient | 存档匹配 |
| [external_userid查询pending_id](https://developer.work.weixin.qq.com/document/path/95900) | `idConvert.batch.externalUserIdToPendingId()` | `POST /cgi-bin/idconvert/batch/external_userid_to_pending_id` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [批量转换升级后的客户群 ID](https://developer.work.weixin.qq.com/document/path/99601) | `idConvert.chatId()` | `POST /cgi-bin/idconvert/chatid` | CustomizedClient | 存档匹配 |
| [tmp_external_userid的转换](https://developer.work.weixin.qq.com/document/path/98729) | `idConvert.convertTmpExternalUserId()` | `POST /cgi-bin/idconvert/convert_tmp_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [客户标签ID的转换](https://developer.work.weixin.qq.com/document/path/96169) | `idConvert.externalTagId()` | `POST /cgi-bin/idconvert/external_tagid` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [微信客服ID的转换](https://developer.work.weixin.qq.com/document/path/97064) | `idConvert.openKfId()` | `POST /cgi-bin/idconvert/open_kfid` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [unionid转换为第三方external_userid](https://developer.work.weixin.qq.com/document/path/95900) | `idConvert.unionIdToExternalUserId()` | `POST /cgi-bin/idconvert/unionid_to_external_userid` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [为代开发模板新授权的企业升级群 ID](https://developer.work.weixin.qq.com/document/path/99601) | `idConvert.upgradeChatIdForNewCorp()` | `GET /cgi-bin/idconvert/upgrade_chatid_for_new_corp` | ThirdPartyClient、AuthorizedClient | 存档匹配 |
| [创建菜单](https://developer.work.weixin.qq.com/document/path/90231) | `menus.create()` | `POST /cgi-bin/menu/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除菜单](https://developer.work.weixin.qq.com/document/path/90233) | `menus.delete()` | `GET /cgi-bin/menu/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取菜单](https://developer.work.weixin.qq.com/document/path/90232) | `menus.get()` | `GET /cgi-bin/menu/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [增加标签成员](https://developer.work.weixin.qq.com/document/path/90214) | `tags.addTagUsers()` | `POST /cgi-bin/tag/addtagusers` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建标签](https://developer.work.weixin.qq.com/document/path/90210) | `tags.create()` | `POST /cgi-bin/tag/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除标签](https://developer.work.weixin.qq.com/document/path/90212) | `tags.delete()` | `GET /cgi-bin/tag/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除标签成员](https://developer.work.weixin.qq.com/document/path/90215) | `tags.delTagUsers()` | `POST /cgi-bin/tag/deltagusers` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取标签成员](https://developer.work.weixin.qq.com/document/path/90213) | `tags.get()` | `GET /cgi-bin/tag/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取标签列表](https://developer.work.weixin.qq.com/document/path/90216) | `tags.list()` | `GET /cgi-bin/tag/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新标签名字](https://developer.work.weixin.qq.com/document/path/90211) | `tags.update()` | `POST /cgi-bin/tag/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [按类型获取应用 JS-SDK 或微信卡券签名票据](https://developer.work.weixin.qq.com/document/path/90506) | `tickets.get()` | `GET /cgi-bin/ticket/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |

## B4

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [获取专区程序任务结果](https://developer.work.weixin.qq.com/document/path/99966) | `chatData.asyncProgramResult()` | `POST /cgi-bin/chatdata/async_program_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建专区程序调用任务](https://developer.work.weixin.qq.com/document/path/99966) | `chatData.asyncProgramTask()` | `POST /cgi-bin/chatdata/async_program_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取专区调试模式状态](https://developer.work.weixin.qq.com/document/path/100113) | `chatData.checkDebugMode()` | `POST /cgi-bin/chatdata/check_debug_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [关闭专区调试模式](https://developer.work.weixin.qq.com/document/path/100088) | `chatData.closeDebugMode()` | `POST /cgi-bin/chatdata/close_debug_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会话存档授权成员列表](https://developer.work.weixin.qq.com/document/path/99962) | `chatData.getAuthUserList()` | `POST /cgi-bin/chatdata/get_auth_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取数据与智能专区授权信息](https://developer.work.weixin.qq.com/document/path/100244) | `chatData.getCorpAuthInfo()` | `POST /cgi-bin/chatdata/get_corp_auth_info` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [获取成员会话组件敏感信息隐藏配置](https://developer.work.weixin.qq.com/document/path/100139) | `chatData.getHideSensitiveInfoConfig()` | `POST /cgi-bin/chatdata/get_hide_sensitiveinfo_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取当前日志打印级别](https://developer.work.weixin.qq.com/document/path/100108) | `chatData.getLogLevel()` | `POST /cgi-bin/chatdata/get_log_level` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [开启专区调试模式](https://developer.work.weixin.qq.com/document/path/100087) | `chatData.openDebugMode()` | `POST /cgi-bin/chatdata/open_debug_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置成员会话组件敏感信息隐藏配置](https://developer.work.weixin.qq.com/document/path/100139) | `chatData.setHideSensitiveInfoConfig()` | `POST /cgi-bin/chatdata/set_hide_sensitiveinfo_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置日志打印级别](https://developer.work.weixin.qq.com/document/path/100108) | `chatData.setLogLevel()` | `POST /cgi-bin/chatdata/set_log_level` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置公钥](https://developer.work.weixin.qq.com/document/path/99961) | `chatData.setPublicKey()` | `POST /cgi-bin/chatdata/set_public_key` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置专区接收回调事件](https://developer.work.weixin.qq.com/document/path/99963) | `chatData.setReceiveCallback()` | `POST /cgi-bin/chatdata/set_receive_callback` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [应用同步调用专区程序](https://developer.work.weixin.qq.com/document/path/99965) | `chatData.syncCallProgram()` | `POST /cgi-bin/chatdata/sync_call_program` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [上传临时文件到专区](https://developer.work.weixin.qq.com/document/path/100174) | `chatData.uploadMedia()` | `POST /cgi-bin/chatdata/upload_media` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [配置客户联系「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContacts.addContactWay()` | `POST /cgi-bin/externalcontact/add_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加企业客户或班级标签](https://developer.work.weixin.qq.com/document/path/92305) | `externalContacts.addCorpTag()` | `POST /cgi-bin/externalcontact/add_corp_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/92117) |
| [添加规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `externalContacts.addFollowRule()` | `POST /cgi-bin/externalcontact/add_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [新建敏感词规则](https://developer.work.weixin.qq.com/document/path/95097) | `externalContacts.addInterceptRule()` | `POST /cgi-bin/externalcontact/add_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建发表任务](https://developer.work.weixin.qq.com/document/path/95094) | `externalContacts.addMomentTask()` | `POST /cgi-bin/externalcontact/add_moment_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建企业群发](https://developer.work.weixin.qq.com/document/path/92135) | `externalContacts.addMsgTemplate()` | `POST /cgi-bin/externalcontact/add_msg_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量导入家长](https://developer.work.weixin.qq.com/document/path/92310) | `externalContacts.addPendingSubsciber()` | `POST /cgi-bin/externalcontact/add_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [创建商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContacts.addProductAlbum()` | `POST /cgi-bin/externalcontact/add_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [为指定规则组创建企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContacts.addStrategyTag()` | `POST /cgi-bin/externalcontact/add_strategy_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量获取客户详情](https://developer.work.weixin.qq.com/document/path/92994) | `externalContacts.batch.getByUser()` | `POST /cgi-bin/externalcontact/batch/get_by_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [手机号转外部联系人ID](https://developer.work.weixin.qq.com/document/path/92506) | `externalContacts.batchToExternalUserId()` | `POST /cgi-bin/externalcontact/batch_to_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [停止企业群发](https://developer.work.weixin.qq.com/document/path/97611) | `externalContacts.cancelGroupMsgSend()` | `POST /cgi-bin/externalcontact/cancel_groupmsg_send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [停止发表企业朋友圈](https://developer.work.weixin.qq.com/document/path/97612) | `externalContacts.cancelMomentTask()` | `POST /cgi-bin/externalcontact/cancel_moment_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [检查用户是否配置了客户联系功能使用权限](https://developer.work.weixin.qq.com/document/path/96312) | `externalContacts.checkFollowUser()` | `POST /cgi-bin/externalcontact/check_follow_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [结束临时会话](https://developer.work.weixin.qq.com/document/path/92228) | `externalContacts.closeTempChat()` | `POST /cgi-bin/externalcontact/close_temp_chat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取已服务的外部联系人](https://developer.work.weixin.qq.com/document/path/99434) | `externalContacts.contactList()` | `POST /cgi-bin/externalcontact/contact_list` | WeCom、DownstreamClient | 存档匹配 |
| [外部联系人openid转换](https://developer.work.weixin.qq.com/document/path/92323) | `externalContacts.convertToOpenId()` | `POST /cgi-bin/externalcontact/convert_to_openid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建获客链接](https://developer.work.weixin.qq.com/document/path/97297) | `externalContacts.customerAcquisition.createLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/create_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [生成代支付key](https://developer.work.weixin.qq.com/document/path/99603) | `externalContacts.customerAcquisition.createOnceKey()` | `POST /cgi-bin/externalcontact/customer_acquisition/create_once_key` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取由获客链接添加的客户信息](https://developer.work.weixin.qq.com/document/path/97298) | `externalContacts.customerAcquisition.customer()` | `POST /cgi-bin/externalcontact/customer_acquisition/customer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除获客链接](https://developer.work.weixin.qq.com/document/path/97297) | `externalContacts.customerAcquisition.deleteLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/delete_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取获客链接详情](https://developer.work.weixin.qq.com/document/path/97297) | `externalContacts.customerAcquisition.get()` | `POST /cgi-bin/externalcontact/customer_acquisition/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员多次收消息详情](https://developer.work.weixin.qq.com/document/path/100130) | `externalContacts.customerAcquisition.getChatInfo()` | `POST /cgi-bin/externalcontact/customer_acquisition/get_chat_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取组件授权信息](https://developer.work.weixin.qq.com/document/path/99610) | `externalContacts.customerAcquisition.getCompAuthInfo()` | `POST /cgi-bin/externalcontact/customer_acquisition/get_comp_auth_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取获客链接列表](https://developer.work.weixin.qq.com/document/path/97297) | `externalContacts.customerAcquisition.listLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/list_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询链接使用详情](https://developer.work.weixin.qq.com/document/path/97375) | `externalContacts.customerAcquisition.statistic()` | `POST /cgi-bin/externalcontact/customer_acquisition/statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑获客链接](https://developer.work.weixin.qq.com/document/path/97297) | `externalContacts.customerAcquisition.updateLink()` | `POST /cgi-bin/externalcontact/customer_acquisition/update_link` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户可建联成员](https://developer.work.weixin.qq.com/document/path/101146) | `externalContacts.customerAcquisitionApp.getPermit()` | `GET /cgi-bin/externalcontact/customer_acquisition_app/get_permit` | AuthorizedClient | 存档匹配 |
| [查询剩余使用量](https://developer.work.weixin.qq.com/document/path/97375) | `externalContacts.customerAcquisitionQuota()` | `GET /cgi-bin/externalcontact/customer_acquisition_quota` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建新的规则组](https://developer.work.weixin.qq.com/document/path/94883) | `externalContacts.customerStrategy.create()` | `POST /cgi-bin/externalcontact/customer_strategy/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除规则组](https://developer.work.weixin.qq.com/document/path/94883) | `externalContacts.customerStrategy.delete()` | `POST /cgi-bin/externalcontact/customer_strategy/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑规则组及其管理范围](https://developer.work.weixin.qq.com/document/path/94883) | `externalContacts.customerStrategy.edit()` | `POST /cgi-bin/externalcontact/customer_strategy/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取规则组详情](https://developer.work.weixin.qq.com/document/path/94883) | `externalContacts.customerStrategy.get()` | `POST /cgi-bin/externalcontact/customer_strategy/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取规则组管理范围](https://developer.work.weixin.qq.com/document/path/94883) | `externalContacts.customerStrategy.getRange()` | `POST /cgi-bin/externalcontact/customer_strategy/get_range` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取规则组列表](https://developer.work.weixin.qq.com/document/path/94883) | `externalContacts.customerStrategy.list()` | `POST /cgi-bin/externalcontact/customer_strategy/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除企业已配置的「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContacts.delContactWay()` | `POST /cgi-bin/externalcontact/del_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除企业客户或班级标签](https://developer.work.weixin.qq.com/document/path/92305) | `externalContacts.delCorpTag()` | `POST /cgi-bin/externalcontact/del_corp_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/92117) |
| [删除规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `externalContacts.delFollowRule()` | `POST /cgi-bin/externalcontact/del_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [删除敏感词规则](https://developer.work.weixin.qq.com/document/path/95097) | `externalContacts.delInterceptRule()` | `POST /cgi-bin/externalcontact/del_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量删除家长](https://developer.work.weixin.qq.com/document/path/92310) | `externalContacts.delPendingSubsciber()` | `POST /cgi-bin/externalcontact/del_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [删除指定规则组下的企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContacts.delStrategyTag()` | `POST /cgi-bin/externalcontact/del_strategy_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContacts.deleteProductAlbum()` | `POST /cgi-bin/externalcontact/delete_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑企业客户或班级标签](https://developer.work.weixin.qq.com/document/path/92305) | `externalContacts.editCorpTag()` | `POST /cgi-bin/externalcontact/edit_corp_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/92117) |
| [编辑规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `externalContacts.editFollowRule()` | `POST /cgi-bin/externalcontact/edit_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [编辑指定规则组下的企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContacts.editStrategyTag()` | `POST /cgi-bin/externalcontact/edit_strategy_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑已关注「学校通知」的家长](https://developer.work.weixin.qq.com/document/path/92308) | `externalContacts.editSubscriber()` | `POST /cgi-bin/externalcontact/edit_subscriber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [external_userid转换](https://developer.work.weixin.qq.com/document/path/95884) | `externalContacts.fromServiceExternalUserId()` | `POST /cgi-bin/externalcontact/from_service_external_userid` | WeCom、DownstreamClient | 存档匹配 |
| [获取客户详情](https://developer.work.weixin.qq.com/document/path/92114) | `externalContacts.get()` | `GET /cgi-bin/externalcontact/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业已配置的「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContacts.getContactWay()` | `POST /cgi-bin/externalcontact/get_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业客户或班级标签库](https://developer.work.weixin.qq.com/document/path/92305) | `externalContacts.getCorpTagList()` | `POST /cgi-bin/externalcontact/get_corp_tag_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/92117) |
| [获取配置了客户联系功能的成员列表](https://developer.work.weixin.qq.com/document/path/92571) | `externalContacts.getFollowUserList()` | `GET /cgi-bin/externalcontact/get_follow_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取群发记录列表](https://developer.work.weixin.qq.com/document/path/93338) | `externalContacts.getGroupMsgListV2()` | `POST /cgi-bin/externalcontact/get_groupmsg_list_v2` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业群发成员执行结果](https://developer.work.weixin.qq.com/document/path/93338) | `externalContacts.getGroupMsgSendResult()` | `POST /cgi-bin/externalcontact/get_groupmsg_send_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取群发成员发送任务列表](https://developer.work.weixin.qq.com/document/path/93338) | `externalContacts.getGroupMsgTask()` | `POST /cgi-bin/externalcontact/get_groupmsg_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取敏感词规则详情](https://developer.work.weixin.qq.com/document/path/95097) | `externalContacts.getInterceptRule()` | `POST /cgi-bin/externalcontact/get_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取敏感词规则列表](https://developer.work.weixin.qq.com/document/path/95097) | `externalContacts.getInterceptRuleList()` | `GET /cgi-bin/externalcontact/get_intercept_rule_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户朋友圈的互动数据](https://developer.work.weixin.qq.com/document/path/93333) | `externalContacts.getMomentComments()` | `POST /cgi-bin/externalcontact/get_moment_comments` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户朋友圈发表时选择的可见范围](https://developer.work.weixin.qq.com/document/path/93333) | `externalContacts.getMomentCustomerList()` | `POST /cgi-bin/externalcontact/get_moment_customer_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业全部的发表列表](https://developer.work.weixin.qq.com/document/path/93333) | `externalContacts.getMomentList()` | `POST /cgi-bin/externalcontact/get_moment_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户朋友圈发表后的可见客户列表](https://developer.work.weixin.qq.com/document/path/93333) | `externalContacts.getMomentSendResult()` | `POST /cgi-bin/externalcontact/get_moment_send_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户朋友圈企业发表的列表](https://developer.work.weixin.qq.com/document/path/93333) | `externalContacts.getMomentTask()` | `POST /cgi-bin/externalcontact/get_moment_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取任务创建结果](https://developer.work.weixin.qq.com/document/path/95094) | `externalContacts.getMomentTaskResult()` | `GET /cgi-bin/externalcontact/get_moment_task_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [转换external_userid](https://developer.work.weixin.qq.com/document/path/96516) | `externalContacts.getNewExternalUserId()` | `POST /cgi-bin/externalcontact/get_new_external_userid` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [获取家长信息](https://developer.work.weixin.qq.com/document/path/92310) | `externalContacts.getPendingSubsciber()` | `POST /cgi-bin/externalcontact/get_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContacts.getProductAlbum()` | `POST /cgi-bin/externalcontact/get_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取商品图册列表](https://developer.work.weixin.qq.com/document/path/95096) | `externalContacts.getProductAlbumList()` | `POST /cgi-bin/externalcontact/get_product_album_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取指定规则组下的企业客户标签](https://developer.work.weixin.qq.com/document/path/94882) | `externalContacts.getStrategyTagList()` | `POST /cgi-bin/externalcontact/get_strategy_tag_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取关注「学校通知」的模式](https://developer.work.weixin.qq.com/document/path/92318) | `externalContacts.getSubscribeMode()` | `GET /cgi-bin/externalcontact/get_subscribe_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取「学校通知」二维码](https://developer.work.weixin.qq.com/document/path/92320) | `externalContacts.getSubscribeQrCode()` | `GET /cgi-bin/externalcontact/get_subscribe_qr_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取待分配的离职成员列表](https://developer.work.weixin.qq.com/document/path/92124) | `externalContacts.getUnassignedList()` | `POST /cgi-bin/externalcontact/get_unassigned_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取「联系客户统计」数据](https://developer.work.weixin.qq.com/document/path/92132) | `externalContacts.getUserBehaviorData()` | `POST /cgi-bin/externalcontact/get_user_behavior_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContacts.groupWelcomeTemplate.add()` | `POST /cgi-bin/externalcontact/group_welcome_template/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContacts.groupWelcomeTemplate.delete()` | `POST /cgi-bin/externalcontact/group_welcome_template/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContacts.groupWelcomeTemplate.edit()` | `POST /cgi-bin/externalcontact/group_welcome_template/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取入群欢迎语素材](https://developer.work.weixin.qq.com/document/path/92366) | `externalContacts.groupWelcomeTemplate.get()` | `POST /cgi-bin/externalcontact/group_welcome_template/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [配置客户群进群方式](https://developer.work.weixin.qq.com/document/path/92229) | `externalContacts.groupChats.addJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/add_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除客户群进群方式配置](https://developer.work.weixin.qq.com/document/path/92229) | `externalContacts.groupChats.delJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/del_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户群详情](https://developer.work.weixin.qq.com/document/path/92122) | `externalContacts.groupChats.get()` | `POST /cgi-bin/externalcontact/groupchat/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户群进群方式配置](https://developer.work.weixin.qq.com/document/path/92229) | `externalContacts.groupChats.getJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/get_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [转换客户群成员external_userid](https://developer.work.weixin.qq.com/document/path/96516) | `externalContacts.groupChats.getNewExternalUserId()` | `POST /cgi-bin/externalcontact/groupchat/get_new_external_userid` | CustomizedClient、AuthorizedClient | 存档匹配 |
| [获取群模板列表](https://developer.work.weixin.qq.com/document/path/92229) | `externalContacts.groupChats.getRoomTemplateList()` | `POST /cgi-bin/externalcontact/groupchat/get_room_template_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户群列表](https://developer.work.weixin.qq.com/document/path/92120) | `externalContacts.groupChats.list()` | `POST /cgi-bin/externalcontact/groupchat/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分配在职成员的客户群](https://developer.work.weixin.qq.com/document/path/95703) | `externalContacts.groupChats.onJobTransfer()` | `POST /cgi-bin/externalcontact/groupchat/onjob_transfer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [按群主聚合的方式](https://developer.work.weixin.qq.com/document/path/92133) | `externalContacts.groupChats.statistic()` | `POST /cgi-bin/externalcontact/groupchat/statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [按自然日聚合的方式](https://developer.work.weixin.qq.com/document/path/92133) | `externalContacts.groupChats.statisticGroupByDay()` | `POST /cgi-bin/externalcontact/groupchat/statistic_group_by_day` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分配离职成员的客户群](https://developer.work.weixin.qq.com/document/path/92127) | `externalContacts.groupChats.transfer()` | `POST /cgi-bin/externalcontact/groupchat/transfer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新客户群进群方式配置](https://developer.work.weixin.qq.com/document/path/92229) | `externalContacts.groupChats.updateJoinWay()` | `POST /cgi-bin/externalcontact/groupchat/update_join_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户列表](https://developer.work.weixin.qq.com/document/path/92113) | `externalContacts.list()` | `GET /cgi-bin/externalcontact/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业已配置的「联系我」列表](https://developer.work.weixin.qq.com/document/path/92228) | `externalContacts.listContactWay()` | `POST /cgi-bin/externalcontact/list_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取家长可添加老师的规则配置](https://developer.work.weixin.qq.com/document/path/92289) | `externalContacts.listFollowRule()` | `GET /cgi-bin/externalcontact/list_follow_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取家长列表](https://developer.work.weixin.qq.com/document/path/92310) | `externalContacts.listPendingSubsciber()` | `POST /cgi-bin/externalcontact/list_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取已关注「学校通知」的家长列表](https://developer.work.weixin.qq.com/document/path/92288) | `externalContacts.listSubscriber()` | `POST /cgi-bin/externalcontact/list_subscriber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [编辑客户企业标签](https://developer.work.weixin.qq.com/document/path/92118) | `externalContacts.markTag()` | `POST /cgi-bin/externalcontact/mark_tag` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [发送「学校通知」](https://developer.work.weixin.qq.com/document/path/91609) | `externalContacts.message.send()` | `POST /cgi-bin/externalcontact/message/send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建新的规则组](https://developer.work.weixin.qq.com/document/path/94890) | `externalContacts.momentStrategy.create()` | `POST /cgi-bin/externalcontact/moment_strategy/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除规则组](https://developer.work.weixin.qq.com/document/path/94890) | `externalContacts.momentStrategy.delete()` | `POST /cgi-bin/externalcontact/moment_strategy/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑规则组及其管理范围](https://developer.work.weixin.qq.com/document/path/94890) | `externalContacts.momentStrategy.edit()` | `POST /cgi-bin/externalcontact/moment_strategy/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取规则组详情](https://developer.work.weixin.qq.com/document/path/94890) | `externalContacts.momentStrategy.get()` | `POST /cgi-bin/externalcontact/moment_strategy/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取规则组管理范围](https://developer.work.weixin.qq.com/document/path/94890) | `externalContacts.momentStrategy.getRange()` | `POST /cgi-bin/externalcontact/moment_strategy/get_range` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取规则组列表](https://developer.work.weixin.qq.com/document/path/94890) | `externalContacts.momentStrategy.list()` | `POST /cgi-bin/externalcontact/moment_strategy/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [客户群opengid转换](https://developer.work.weixin.qq.com/document/path/94822) | `externalContacts.openGidToChatId()` | `POST /cgi-bin/externalcontact/opengid_to_chatid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改客户备注信息](https://developer.work.weixin.qq.com/document/path/92115) | `externalContacts.remark()` | `POST /cgi-bin/externalcontact/remark` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [提醒成员群发](https://developer.work.weixin.qq.com/document/path/97610) | `externalContacts.remindGroupMsgSend()` | `POST /cgi-bin/externalcontact/remind_groupmsg_send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [移除已关注「学校通知」的家长](https://developer.work.weixin.qq.com/document/path/92309) | `externalContacts.removeSubscriber()` | `POST /cgi-bin/externalcontact/remove_subscriber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [分配离职成员的客户](https://developer.work.weixin.qq.com/document/path/94081) | `externalContacts.resigned.transferCustomer()` | `POST /cgi-bin/externalcontact/resigned/transfer_customer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询客户接替状态](https://developer.work.weixin.qq.com/document/path/94082) | `externalContacts.resigned.transferResult()` | `POST /cgi-bin/externalcontact/resigned/transfer_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [发送新客户欢迎语](https://developer.work.weixin.qq.com/document/path/92137) | `externalContacts.sendWelcomeMsg()` | `POST /cgi-bin/externalcontact/send_welcome_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置关注「学校通知」的模式](https://developer.work.weixin.qq.com/document/path/92318) | `externalContacts.setSubscribeMode()` | `POST /cgi-bin/externalcontact/set_subscribe_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [代开发应用external_userid转换](https://developer.work.weixin.qq.com/document/path/95195) | `externalContacts.toServiceExternalUserId()` | `POST /cgi-bin/externalcontact/to_service_external_userid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [离职成员的外部联系人再分配](https://developer.work.weixin.qq.com/document/path/92304) | `externalContacts.transfer()` | `POST /cgi-bin/externalcontact/transfer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [分配在职成员的客户](https://developer.work.weixin.qq.com/document/path/92125) | `externalContacts.transferCustomer()` | `POST /cgi-bin/externalcontact/transfer_customer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询客户接替状态](https://developer.work.weixin.qq.com/document/path/94088) | `externalContacts.transferResult()` | `POST /cgi-bin/externalcontact/transfer_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新企业已配置的「联系我」方式](https://developer.work.weixin.qq.com/document/path/92228) | `externalContacts.updateContactWay()` | `POST /cgi-bin/externalcontact/update_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改敏感词规则](https://developer.work.weixin.qq.com/document/path/95097) | `externalContacts.updateInterceptRule()` | `POST /cgi-bin/externalcontact/update_intercept_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改家长信息](https://developer.work.weixin.qq.com/document/path/92310) | `externalContacts.updatePendingSubsciber()` | `POST /cgi-bin/externalcontact/update_pending_subsciber` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [编辑商品图册](https://developer.work.weixin.qq.com/document/path/95096) | `externalContacts.updateProductAlbum()` | `POST /cgi-bin/externalcontact/update_product_album` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加客服账号](https://developer.work.weixin.qq.com/document/path/94662) | `customerService.account.add()` | `POST /cgi-bin/kf/account/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除客服账号](https://developer.work.weixin.qq.com/document/path/94663) | `customerService.account.delete()` | `POST /cgi-bin/kf/account/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客服账号列表](https://developer.work.weixin.qq.com/document/path/94661) | `customerService.account.list()` | `POST /cgi-bin/kf/account/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改客服账号](https://developer.work.weixin.qq.com/document/path/94664) | `customerService.account.update()` | `POST /cgi-bin/kf/account/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客服账号链接](https://developer.work.weixin.qq.com/document/path/94751) | `customerService.addContactWay()` | `POST /cgi-bin/kf/add_contact_way` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/94665) |
| [获取客户基础信息](https://developer.work.weixin.qq.com/document/path/95159) | `customerService.customer.batchGet()` | `POST /cgi-bin/kf/customer/batchget` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [为客户取消推荐](https://developer.work.weixin.qq.com/document/path/94674) | `customerService.customer.cancelUpgradeService()` | `POST /cgi-bin/kf/customer/cancel_upgrade_service` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取配置的专员与客户群](https://developer.work.weixin.qq.com/document/path/94674) | `customerService.customer.getUpgradeServiceConfig()` | `GET /cgi-bin/kf/customer/get_upgrade_service_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [为客户升级为专员或客户群服务](https://developer.work.weixin.qq.com/document/path/94674) | `customerService.customer.upgradeService()` | `POST /cgi-bin/kf/customer/upgrade_service` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取「客户数据统计」企业汇总数据](https://developer.work.weixin.qq.com/document/path/95489) | `customerService.getCorpStatistic()` | `POST /cgi-bin/kf/get_corp_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取「客户数据统计」接待人员明细数据](https://developer.work.weixin.qq.com/document/path/95490) | `customerService.getServicerStatistic()` | `POST /cgi-bin/kf/get_servicer_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客服数据统计](https://developer.work.weixin.qq.com/document/path/99367) | `customerService.getStatistic()` | `POST /cgi-bin/kf/get_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加分组](https://developer.work.weixin.qq.com/document/path/95971) | `customerService.knowledge.addGroup()` | `POST /cgi-bin/kf/knowledge/add_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加问答](https://developer.work.weixin.qq.com/document/path/95972) | `customerService.knowledge.addIntent()` | `POST /cgi-bin/kf/knowledge/add_intent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除分组](https://developer.work.weixin.qq.com/document/path/95971) | `customerService.knowledge.delGroup()` | `POST /cgi-bin/kf/knowledge/del_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除问答](https://developer.work.weixin.qq.com/document/path/95972) | `customerService.knowledge.delIntent()` | `POST /cgi-bin/kf/knowledge/del_intent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取分组列表](https://developer.work.weixin.qq.com/document/path/95971) | `customerService.knowledge.listGroup()` | `POST /cgi-bin/kf/knowledge/list_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取问答列表](https://developer.work.weixin.qq.com/document/path/95972) | `customerService.knowledge.listIntent()` | `POST /cgi-bin/kf/knowledge/list_intent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改分组](https://developer.work.weixin.qq.com/document/path/95971) | `customerService.knowledge.modGroup()` | `POST /cgi-bin/kf/knowledge/mod_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改问答](https://developer.work.weixin.qq.com/document/path/95972) | `customerService.knowledge.modIntent()` | `POST /cgi-bin/kf/knowledge/mod_intent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [撤回消息](https://developer.work.weixin.qq.com/document/path/96020) | `customerService.recallMsg()` | `POST /cgi-bin/kf/recall_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [发送消息](https://developer.work.weixin.qq.com/document/path/94744) | `customerService.sendMsg()` | `POST /cgi-bin/kf/send_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/94677) |
| [发送欢迎语等事件响应消息](https://developer.work.weixin.qq.com/document/path/95122) | `customerService.sendMsgOnEvent()` | `POST /cgi-bin/kf/send_msg_on_event` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会话状态](https://developer.work.weixin.qq.com/document/path/94669) | `customerService.serviceState.get()` | `POST /cgi-bin/kf/service_state/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [变更会话状态](https://developer.work.weixin.qq.com/document/path/94669) | `customerService.serviceState.trans()` | `POST /cgi-bin/kf/service_state/trans` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加接待人员](https://developer.work.weixin.qq.com/document/path/94646) | `customerService.servicer.add()` | `POST /cgi-bin/kf/servicer/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除接待人员](https://developer.work.weixin.qq.com/document/path/94647) | `customerService.servicer.delete()` | `POST /cgi-bin/kf/servicer/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取接待人员列表](https://developer.work.weixin.qq.com/document/path/94645) | `customerService.servicer.list()` | `GET /cgi-bin/kf/servicer/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [接收消息和事件](https://developer.work.weixin.qq.com/document/path/94745) | `customerService.syncMsg()` | `POST /cgi-bin/kf/sync_msg` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/94670) |
| [查询群聊中外部成员的会话存档同意情况](https://developer.work.weixin.qq.com/document/path/91782) | `msgAudit.checkRoomAgree()` | `POST /cgi-bin/msgaudit/check_room_agree` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询单聊中外部成员的会话存档同意情况](https://developer.work.weixin.qq.com/document/path/91782) | `msgAudit.checkSingleAgree()` | `POST /cgi-bin/msgaudit/check_single_agree` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会话内容存档开启成员列表](https://developer.work.weixin.qq.com/document/path/91614) | `msgAudit.getPermitUserList()` | `POST /cgi-bin/msgaudit/get_permit_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会话内容](https://developer.work.weixin.qq.com/document/path/91774) | `msgAudit.getRobotInfo()` | `GET /cgi-bin/msgaudit/get_robot_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会话内容存档内部群信息](https://developer.work.weixin.qq.com/document/path/92951) | `msgAudit.groupChats.get()` | `POST /cgi-bin/msgaudit/groupchat/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |

## B5

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [创建打卡规则](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.addCheckInOption()` | `POST /cgi-bin/checkin/add_checkin_option` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [添加打卡记录](https://developer.work.weixin.qq.com/document/path/99647) | `checkIn.addCheckInRecord()` | `POST /cgi-bin/checkin/add_checkin_record` | WeCom、DownstreamClient | 存档匹配 |
| [录入打卡人员人脸信息](https://developer.work.weixin.qq.com/document/path/93378) | `checkIn.addCheckInUserFace()` | `POST /cgi-bin/checkin/addcheckinuserface` | WeCom、DownstreamClient | 存档匹配 |
| [清空打卡规则数组元素](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.clearCheckInOptionArrayField()` | `POST /cgi-bin/checkin/clear_checkin_option_array_field` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [删除打卡规则](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.delCheckInOption()` | `POST /cgi-bin/checkin/del_checkin_option` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [获取打卡日报数据](https://developer.work.weixin.qq.com/document/path/93374) | `checkIn.getCheckInDayData()` | `POST /cgi-bin/checkin/getcheckin_daydata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取打卡月报数据](https://developer.work.weixin.qq.com/document/path/93387) | `checkIn.getCheckInMonthData()` | `POST /cgi-bin/checkin/getcheckin_monthdata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取打卡记录数据](https://developer.work.weixin.qq.com/document/path/90262) | `checkIn.getCheckInData()` | `POST /cgi-bin/checkin/getcheckindata` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取员工打卡规则](https://developer.work.weixin.qq.com/document/path/90263) | `checkIn.getCheckInOption()` | `POST /cgi-bin/checkin/getcheckinoption` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取打卡人员排班信息](https://developer.work.weixin.qq.com/document/path/93380) | `checkIn.getCheckInScheduleList()` | `POST /cgi-bin/checkin/getcheckinschedulist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业所有打卡规则](https://developer.work.weixin.qq.com/document/path/93384) | `checkIn.getCorpCheckInOption()` | `POST /cgi-bin/checkin/getcorpcheckinoption` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [为打卡人员补卡](https://developer.work.weixin.qq.com/document/path/95803) | `checkIn.punchCorrection()` | `POST /cgi-bin/checkin/punch_correction` | WeCom、DownstreamClient | 存档匹配 |
| [为打卡人员排班](https://developer.work.weixin.qq.com/document/path/93385) | `checkIn.setCheckInScheduleList()` | `POST /cgi-bin/checkin/setcheckinschedulist` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改打卡规则](https://developer.work.weixin.qq.com/document/path/98041) | `checkIn.updateCheckInOption()` | `POST /cgi-bin/checkin/update_checkin_option` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [禁用/启用邮箱账号](https://developer.work.weixin.qq.com/document/path/95512) | `exmail.account.actEmail()` | `POST /cgi-bin/exmail/account/act_email` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [发送普通邮件](https://developer.work.weixin.qq.com/document/path/97445) | `exmail.app.composeSend()` | `POST /cgi-bin/exmail/app/compose_send` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询应用邮箱账号](https://developer.work.weixin.qq.com/document/path/97991) | `exmail.app.getEmailAlias()` | `POST /cgi-bin/exmail/app/get_email_alias` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取收件箱邮件列表](https://developer.work.weixin.qq.com/document/path/97369) | `exmail.app.getMailList()` | `POST /cgi-bin/exmail/app/get_mail_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取邮件内容](https://developer.work.weixin.qq.com/document/path/97979) | `exmail.app.readMail()` | `POST /cgi-bin/exmail/app/read_mail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新应用邮箱账号](https://developer.work.weixin.qq.com/document/path/97373) | `exmail.app.updateEmailAlias()` | `POST /cgi-bin/exmail/app/update_email_alias` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建邮件群组](https://developer.work.weixin.qq.com/document/path/95510) | `exmail.group.create()` | `POST /cgi-bin/exmail/group/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除邮件群组](https://developer.work.weixin.qq.com/document/path/97996) | `exmail.group.delete()` | `POST /cgi-bin/exmail/group/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取邮件群组详情](https://developer.work.weixin.qq.com/document/path/97997) | `exmail.group.get()` | `GET /cgi-bin/exmail/group/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [模糊搜索邮件群组](https://developer.work.weixin.qq.com/document/path/97998) | `exmail.group.search()` | `GET /cgi-bin/exmail/group/search` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新邮件群组](https://developer.work.weixin.qq.com/document/path/97995) | `exmail.group.update()` | `POST /cgi-bin/exmail/group/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取邮件未读数](https://developer.work.weixin.qq.com/document/path/95514) | `exmail.mail.getNewCount()` | `POST /cgi-bin/exmail/mail/get_newcount` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建公共邮箱](https://developer.work.weixin.qq.com/document/path/95511) | `exmail.publicMail.create()` | `POST /cgi-bin/exmail/publicmail/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除公共邮箱](https://developer.work.weixin.qq.com/document/path/98001) | `exmail.publicMail.delete()` | `POST /cgi-bin/exmail/publicmail/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除客户端专用密码](https://developer.work.weixin.qq.com/document/path/100184) | `exmail.publicMail.deleteAuthCode()` | `POST /cgi-bin/exmail/publicmail/delete_auth_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取公共邮箱详情](https://developer.work.weixin.qq.com/document/path/98002) | `exmail.publicMail.get()` | `POST /cgi-bin/exmail/publicmail/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取客户端专用密码列表](https://developer.work.weixin.qq.com/document/path/100183) | `exmail.publicMail.getAuthCodeList()` | `POST /cgi-bin/exmail/publicmail/get_auth_code_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [模糊搜索公共邮箱](https://developer.work.weixin.qq.com/document/path/98003) | `exmail.publicMail.search()` | `GET /cgi-bin/exmail/publicmail/search` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新公共邮箱](https://developer.work.weixin.qq.com/document/path/98000) | `exmail.publicMail.update()` | `POST /cgi-bin/exmail/publicmail/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取用户功能属性](https://developer.work.weixin.qq.com/document/path/95513) | `exmail.userOption.get()` | `POST /cgi-bin/exmail/useroption/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更改用户功能属性](https://developer.work.weixin.qq.com/document/path/98008) | `exmail.userOption.update()` | `POST /cgi-bin/exmail/useroption/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99316) | `exmail.vip.batchAdd()` | `POST /cgi-bin/exmail/vip/batch_add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99317) | `exmail.vip.batchDel()` | `POST /cgi-bin/exmail/vip/batch_del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99318) | `exmail.vip.list()` | `POST /cgi-bin/exmail/vip/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取健康上报使用统计](https://developer.work.weixin.qq.com/document/path/93676) | `health.getHealthReportStat()` | `POST /cgi-bin/health/get_health_report_stat` | WeCom、DownstreamClient | 存档匹配 |
| [获取用户填写答案](https://developer.work.weixin.qq.com/document/path/93679) | `health.getReportAnswer()` | `POST /cgi-bin/health/get_report_answer` | WeCom、DownstreamClient | 存档匹配 |
| [获取健康上报任务详情](https://developer.work.weixin.qq.com/document/path/93678) | `health.getReportJobInfo()` | `POST /cgi-bin/health/get_report_job_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取健康上报任务ID列表](https://developer.work.weixin.qq.com/document/path/93677) | `health.getReportJobIds()` | `POST /cgi-bin/health/get_report_jobids` | WeCom、DownstreamClient | 存档匹配 |
| [获取员工字段配置](https://developer.work.weixin.qq.com/document/path/99131) | `hr.getFields()` | `GET /cgi-bin/hr/get_fields` | WeCom、DownstreamClient | 存档匹配 |
| [获取员工花名册信息](https://developer.work.weixin.qq.com/document/path/99132) | `hr.getStaffInfo()` | `POST /cgi-bin/hr/get_staff_info` | WeCom、DownstreamClient | 存档匹配 |
| [更新员工花名册信息](https://developer.work.weixin.qq.com/document/path/99133) | `hr.updateStaffInfo()` | `POST /cgi-bin/hr/update_staff_info` | WeCom、DownstreamClient | 存档匹配 |
| [提交审批申请](https://developer.work.weixin.qq.com/document/path/91853) | `oa.applyEvent()` | `POST /cgi-bin/oa/applyevent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [复制/更新模板到企业](https://developer.work.weixin.qq.com/document/path/92630) | `oa.approval.copyTemplate()` | `POST /cgi-bin/oa/approval/copytemplate` | AuthorizedClient | 存档匹配 |
| [创建审批模板](https://developer.work.weixin.qq.com/document/path/97437) | `oa.approval.createTemplate()` | `POST /cgi-bin/oa/approval/create_template` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [更新审批模板](https://developer.work.weixin.qq.com/document/path/97438) | `oa.approval.updateTemplate()` | `POST /cgi-bin/oa/approval/update_template` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [创建日历](https://developer.work.weixin.qq.com/document/path/92618) | `oa.calendar.add()` | `POST /cgi-bin/oa/calendar/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/93647) |
| [删除日历](https://developer.work.weixin.qq.com/document/path/92620) | `oa.calendar.delete()` | `POST /cgi-bin/oa/calendar/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97718) |
| [获取日历](https://developer.work.weixin.qq.com/document/path/92621) | `oa.calendar.get()` | `POST /cgi-bin/oa/calendar/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97717) |
| [更新日历](https://developer.work.weixin.qq.com/document/path/92619) | `oa.calendar.update()` | `POST /cgi-bin/oa/calendar/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97716) |
| [获取审批申请详情](https://developer.work.weixin.qq.com/document/path/91983) | `oa.getApprovalDetail()` | `POST /cgi-bin/oa/getapprovaldetail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量获取审批单号](https://developer.work.weixin.qq.com/document/path/91816) | `oa.getApprovalInfo()` | `POST /cgi-bin/oa/getapprovalinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取审批模板详情](https://developer.work.weixin.qq.com/document/path/91982) | `oa.getTemplateDetail()` | `POST /cgi-bin/oa/gettemplatedetail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [下载微盘文件](https://developer.work.weixin.qq.com/document/path/98021) | `oa.journal.downloadWeDriveFile()` | `POST /cgi-bin/oa/journal/download_wedrive_file` | WeCom、DownstreamClient | 存档匹配 |
| [获取汇报记录详情](https://developer.work.weixin.qq.com/document/path/93394) | `oa.journal.getRecordDetail()` | `POST /cgi-bin/oa/journal/get_record_detail` | WeCom、DownstreamClient | 存档匹配 |
| [批量获取汇报记录单号](https://developer.work.weixin.qq.com/document/path/93393) | `oa.journal.getRecordList()` | `POST /cgi-bin/oa/journal/get_record_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取汇报统计数据](https://developer.work.weixin.qq.com/document/path/93395) | `oa.journal.getStatList()` | `POST /cgi-bin/oa/journal/get_stat_list` | WeCom、DownstreamClient | 存档匹配 |
| [添加会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.add()` | `POST /cgi-bin/oa/meetingroom/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.book()` | `POST /cgi-bin/oa/meetingroom/book` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [通过会议预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.bookByMeeting()` | `POST /cgi-bin/oa/meetingroom/book_by_meeting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [通过日程预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.bookBySchedule()` | `POST /cgi-bin/oa/meetingroom/book_by_schedule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [根据会议室预定ID查询预定详情](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.bookInfo.get()` | `POST /cgi-bin/oa/meetingroom/bookinfo/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [取消预定会议室](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.cancelBook()` | `POST /cgi-bin/oa/meetingroom/cancel_book` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.delete()` | `POST /cgi-bin/oa/meetingroom/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.edit()` | `POST /cgi-bin/oa/meetingroom/edit` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询会议室的预定信息](https://developer.work.weixin.qq.com/document/path/93620) | `oa.meetingRoom.getBookingInfo()` | `POST /cgi-bin/oa/meetingroom/get_booking_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询会议室](https://developer.work.weixin.qq.com/document/path/93619) | `oa.meetingRoom.list()` | `POST /cgi-bin/oa/meetingroom/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建日程](https://developer.work.weixin.qq.com/document/path/92622) | `oa.schedule.add()` | `POST /cgi-bin/oa/schedule/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/93648) |
| [新增日程参与者](https://developer.work.weixin.qq.com/document/path/97721) | `oa.schedule.addAttendees()` | `POST /cgi-bin/oa/schedule/add_attendees` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [取消日程](https://developer.work.weixin.qq.com/document/path/92625) | `oa.schedule.delete()` | `POST /cgi-bin/oa/schedule/del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97725) |
| [删除日程参与者](https://developer.work.weixin.qq.com/document/path/97722) | `oa.schedule.delAttendees()` | `POST /cgi-bin/oa/schedule/del_attendees` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取日程](https://developer.work.weixin.qq.com/document/path/92624) | `oa.schedule.get()` | `POST /cgi-bin/oa/schedule/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97724) |
| [获取日历下的日程列表](https://developer.work.weixin.qq.com/document/path/92626) | `oa.schedule.getByCalendar()` | `POST /cgi-bin/oa/schedule/get_by_calendar` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97723) |
| [更新日程](https://developer.work.weixin.qq.com/document/path/92623) | `oa.schedule.update()` | `POST /cgi-bin/oa/schedule/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97720) |
| [获取企业假期管理配置](https://developer.work.weixin.qq.com/document/path/93375) | `oa.vacation.getCorpConf()` | `GET /cgi-bin/oa/vacation/getcorpconf` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员假期余额](https://developer.work.weixin.qq.com/document/path/93376) | `oa.vacation.getUserVacationQuota()` | `POST /cgi-bin/oa/vacation/getuservacationquota` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改成员假期余额](https://developer.work.weixin.qq.com/document/path/93377) | `oa.vacation.setOneUserQuota()` | `POST /cgi-bin/oa/vacation/setoneuserquota` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加网格](https://developer.work.weixin.qq.com/document/path/94478) | `reports.grid.add()` | `POST /cgi-bin/report/grid/add` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [添加事件类别](https://developer.work.weixin.qq.com/document/path/94536) | `reports.grid.addCata()` | `POST /cgi-bin/report/grid/add_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [删除网格](https://developer.work.weixin.qq.com/document/path/94480) | `reports.grid.delete()` | `POST /cgi-bin/report/grid/delete` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [删除事件类别](https://developer.work.weixin.qq.com/document/path/94538) | `reports.grid.deleteCata()` | `POST /cgi-bin/report/grid/delete_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [获取用户负责及参与的网格列表](https://developer.work.weixin.qq.com/document/path/94482) | `reports.grid.getUserGridInfo()` | `POST /cgi-bin/report/grid/get_user_grid_info` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [获取网格列表](https://developer.work.weixin.qq.com/document/path/94481) | `reports.grid.list()` | `POST /cgi-bin/report/grid/list` | WeCom、DownstreamClient | 存档匹配 |
| [获取事件类别列表](https://developer.work.weixin.qq.com/document/path/94540) | `reports.grid.listCata()` | `POST /cgi-bin/report/grid/list_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [编辑网格](https://developer.work.weixin.qq.com/document/path/94479) | `reports.grid.update()` | `POST /cgi-bin/report/grid/update` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [修改事件类别](https://developer.work.weixin.qq.com/document/path/94537) | `reports.grid.updateCata()` | `POST /cgi-bin/report/grid/update_cata` | WeCom、CustomizedClient、DownstreamClient | 存档匹配 |
| [获取上报事件分类统计](https://developer.work.weixin.qq.com/document/path/93534) | `reports.patrol.categoryStatistic()` | `POST /cgi-bin/report/patrol/category_statistic` | WeCom、DownstreamClient | 存档匹配 |
| [获取单位巡查上报数据统计](https://developer.work.weixin.qq.com/document/path/93532) | `reports.patrol.getCorpStatus()` | `POST /cgi-bin/report/patrol/get_corp_status` | WeCom、DownstreamClient | 存档匹配 |
| [获取配置的网格及网格负责人](https://developer.work.weixin.qq.com/document/path/93531) | `reports.patrol.getGridInfo()` | `GET /cgi-bin/report/patrol/get_grid_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取巡查上报的事件详情信息](https://developer.work.weixin.qq.com/document/path/93535) | `reports.patrol.getOrderInfo()` | `POST /cgi-bin/report/patrol/get_order_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取巡查上报事件列表](https://developer.work.weixin.qq.com/document/path/93536) | `reports.patrol.getOrderList()` | `POST /cgi-bin/report/patrol/get_order_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取个人巡查上报数据统计](https://developer.work.weixin.qq.com/document/path/93533) | `reports.patrol.getUserStatus()` | `POST /cgi-bin/report/patrol/get_user_status` | WeCom、DownstreamClient | 存档匹配 |
| [获取上报事件分类统计](https://developer.work.weixin.qq.com/document/path/93517) | `reports.resident.categoryStatistic()` | `POST /cgi-bin/report/resident/category_statistic` | WeCom、DownstreamClient | 存档匹配 |
| [获取单位居民上报数据统计](https://developer.work.weixin.qq.com/document/path/93515) | `reports.resident.getCorpStatus()` | `POST /cgi-bin/report/resident/get_corp_status` | WeCom、DownstreamClient | 存档匹配 |
| [获取配置的网格及网格负责人](https://developer.work.weixin.qq.com/document/path/93514) | `reports.resident.getGridInfo()` | `GET /cgi-bin/report/resident/get_grid_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取居民上报的事件详情信息](https://developer.work.weixin.qq.com/document/path/93519) | `reports.resident.getOrderInfo()` | `POST /cgi-bin/report/resident/get_order_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取居民上报事件列表](https://developer.work.weixin.qq.com/document/path/93518) | `reports.resident.getOrderList()` | `POST /cgi-bin/report/resident/get_order_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取个人居民上报数据统计](https://developer.work.weixin.qq.com/document/path/93516) | `reports.resident.getUserStatus()` | `POST /cgi-bin/report/resident/get_user_status` | WeCom、DownstreamClient | 存档匹配 |
| [获取可使用的家长范围](https://developer.work.weixin.qq.com/document/path/94895) | `school.agent.getAllowScope()` | `GET /cgi-bin/school/agent/get_allow_scope` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建部门](https://developer.work.weixin.qq.com/document/path/92340) | `school.department.create()` | `POST /cgi-bin/school/department/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除部门](https://developer.work.weixin.qq.com/document/path/92342) | `school.department.delete()` | `GET /cgi-bin/school/department/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取部门列表](https://developer.work.weixin.qq.com/document/path/92343) | `school.department.list()` | `GET /cgi-bin/school/department/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新部门](https://developer.work.weixin.qq.com/document/path/92341) | `school.department.update()` | `POST /cgi-bin/school/department/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取创建方式](https://developer.work.weixin.qq.com/document/path/92430) | `school.getChatCreateMode()` | `GET /cgi-bin/school/get_chat_create_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取学生付款结果](https://developer.work.weixin.qq.com/document/path/94470) | `school.getPaymentResult()` | `POST /cgi-bin/school/get_payment_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取「老师可查看班级」的模式](https://developer.work.weixin.qq.com/document/path/92652) | `school.getTeacherViewMode()` | `GET /cgi-bin/school/get_teacher_view_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/94471) | `school.getTrade()` | `POST /cgi-bin/school/get_trade` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取家校访问用户身份](https://developer.work.weixin.qq.com/document/path/95791) | `school.getUserInfo()` | `GET /cgi-bin/school/getuserinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取直播详情](https://developer.work.weixin.qq.com/document/path/93740) | `school.living.getLivingInfo()` | `GET /cgi-bin/school/living/get_living_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取未观看直播统计](https://developer.work.weixin.qq.com/document/path/93742) | `school.living.getUnwatchStat()` | `POST /cgi-bin/school/living/get_unwatch_stat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取未观看直播统计V2](https://developer.work.weixin.qq.com/document/path/95795) | `school.living.getUnwatchStatV2()` | `POST /cgi-bin/school/living/get_unwatch_stat_v2` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取观看直播统计](https://developer.work.weixin.qq.com/document/path/93741) | `school.living.getWatchStat()` | `POST /cgi-bin/school/living/get_watch_stat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取观看直播统计V2](https://developer.work.weixin.qq.com/document/path/95793) | `school.living.getWatchStatV2()` | `POST /cgi-bin/school/living/get_watch_stat_v2` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置家校通讯录自动同步模式](https://developer.work.weixin.qq.com/document/path/92345) | `school.setArchSyncMode()` | `POST /cgi-bin/school/set_arch_sync_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置创建方式](https://developer.work.weixin.qq.com/document/path/92430) | `school.setChatCreateMode()` | `POST /cgi-bin/school/set_chat_create_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置家长可使用的应用](https://developer.work.weixin.qq.com/document/path/92822) | `school.setParentVisibleAgent()` | `POST /cgi-bin/school/set_parent_visible_agent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [设置「老师可查看班级」的模式](https://developer.work.weixin.qq.com/document/path/92652) | `school.setTeacherViewMode()` | `POST /cgi-bin/school/set_teacher_view_mode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改自动升年级的配置](https://developer.work.weixin.qq.com/document/path/92949) | `school.setUpgradeInfo()` | `POST /cgi-bin/school/set_upgrade_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量创建家长](https://developer.work.weixin.qq.com/document/path/92334) | `school.user.batchCreateParent()` | `POST /cgi-bin/school/user/batch_create_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量创建学生](https://developer.work.weixin.qq.com/document/path/92328) | `school.user.batchCreateStudent()` | `POST /cgi-bin/school/user/batch_create_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量删除家长](https://developer.work.weixin.qq.com/document/path/92335) | `school.user.batchDeleteParent()` | `POST /cgi-bin/school/user/batch_delete_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量删除学生](https://developer.work.weixin.qq.com/document/path/92329) | `school.user.batchDeleteStudent()` | `POST /cgi-bin/school/user/batch_delete_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量更新家长](https://developer.work.weixin.qq.com/document/path/92336) | `school.user.batchUpdateParent()` | `POST /cgi-bin/school/user/batch_update_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量更新学生](https://developer.work.weixin.qq.com/document/path/92330) | `school.user.batchUpdateStudent()` | `POST /cgi-bin/school/user/batch_update_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建家长](https://developer.work.weixin.qq.com/document/path/92331) | `school.user.createParent()` | `POST /cgi-bin/school/user/create_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建学生](https://developer.work.weixin.qq.com/document/path/92325) | `school.user.createStudent()` | `POST /cgi-bin/school/user/create_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除家长](https://developer.work.weixin.qq.com/document/path/92332) | `school.user.deleteParent()` | `GET /cgi-bin/school/user/delete_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除学生](https://developer.work.weixin.qq.com/document/path/92326) | `school.user.deleteStudent()` | `GET /cgi-bin/school/user/delete_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [读取学生或家长](https://developer.work.weixin.qq.com/document/path/92337) | `school.user.get()` | `GET /cgi-bin/school/user/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取企业成员健康码](https://developer.work.weixin.qq.com/document/path/96794) | `school.user.getHealthQrCode()` | `POST /cgi-bin/school/user/get_health_qrcode` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取企业成员健康信息](https://developer.work.weixin.qq.com/document/path/96793) | `school.user.getTeacherCustomizeHealthInfo()` | `POST /cgi-bin/school/user/get_teacher_customize_health_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取部门学生详情](https://developer.work.weixin.qq.com/document/path/92338) | `school.user.list()` | `GET /cgi-bin/school/user/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取部门家长详情](https://developer.work.weixin.qq.com/document/path/92446) | `school.user.listParent()` | `GET /cgi-bin/school/user/list_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新家长](https://developer.work.weixin.qq.com/document/path/92333) | `school.user.updateParent()` | `POST /cgi-bin/school/user/update_parent` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新学生](https://developer.work.weixin.qq.com/document/path/92327) | `school.user.updateStudent()` | `POST /cgi-bin/school/user/update_student` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取待办详情](https://developer.work.weixin.qq.com/document/path/101524) | `todos.get()` | `POST /cgi-bin/todo/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新待办状态](https://developer.work.weixin.qq.com/document/path/101534) | `todos.update()` | `POST /cgi-bin/todo/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |

## B6

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [获取文件内容存档授权信息](https://developer.work.weixin.qq.com/document/path/101488) | `docData.getAuthInfo()` | `POST /cgi-bin/docdata/get_auth_info` | AuthorizedClient | 参考契约 |
| [获取文件内容存档授权成员列表](https://developer.work.weixin.qq.com/document/path/101873) | `docData.getAuthUserList()` | `POST /cgi-bin/docdata/get_auth_user_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [新建文档](https://developer.work.weixin.qq.com/document/path/97460) | `docs.createDoc()` | `POST /cgi-bin/wedoc/create_doc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建收集表](https://developer.work.weixin.qq.com/document/path/97462) | `docs.createForm()` | `POST /cgi-bin/wedoc/create_form` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除文档](https://developer.work.weixin.qq.com/document/path/97735) | `docs.delDoc()` | `POST /cgi-bin/wedoc/del_doc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取文档权限信息](https://developer.work.weixin.qq.com/document/path/97461) | `docs.docGetAuth()` | `POST /cgi-bin/wedoc/doc_get_auth` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分享文档](https://developer.work.weixin.qq.com/document/path/97733) | `docs.docShare()` | `POST /cgi-bin/wedoc/doc_share` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑文档内容](https://developer.work.weixin.qq.com/document/path/97626) | `docs.document.batchUpdate()` | `POST /cgi-bin/wedoc/document/batch_update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取文档数据](https://developer.work.weixin.qq.com/document/path/101161) | `docs.document.get()` | `POST /cgi-bin/wedoc/document/get` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [上传文档文件](https://developer.work.weixin.qq.com/document/path/101870) | `docs.fileUpload()` | `POST /cgi-bin/wedoc/file_upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分块上传完成](https://developer.work.weixin.qq.com/document/path/101871) | `docs.fileUploadFinish()` | `POST /cgi-bin/wedoc/file_upload_finish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分块上传初始化](https://developer.work.weixin.qq.com/document/path/101871) | `docs.fileUploadInit()` | `POST /cgi-bin/wedoc/file_upload_init` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分块上传文件](https://developer.work.weixin.qq.com/document/path/101871) | `docs.fileUploadPart()` | `POST /cgi-bin/wedoc/file_upload_part` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取文档基础信息](https://developer.work.weixin.qq.com/document/path/97734) | `docs.getDocBaseInfo()` | `POST /cgi-bin/wedoc/get_doc_base_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [读取收集表答案](https://developer.work.weixin.qq.com/document/path/97819) | `docs.getFormAnswer()` | `POST /cgi-bin/wedoc/get_form_answer` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取收集表信息](https://developer.work.weixin.qq.com/document/path/97817) | `docs.getFormInfo()` | `POST /cgi-bin/wedoc/get_form_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [收集表的统计信息查询](https://developer.work.weixin.qq.com/document/path/97818) | `docs.getFormStatistic()` | `POST /cgi-bin/wedoc/get_form_statistic` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [上传文档图片](https://developer.work.weixin.qq.com/document/path/99933) | `docs.imageUpload()` | `POST /cgi-bin/wedoc/image_upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改文档加入规则](https://developer.work.weixin.qq.com/document/path/97778) | `docs.modDocJoinRule()` | `POST /cgi-bin/wedoc/mod_doc_join_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改文档成员与权限](https://developer.work.weixin.qq.com/document/path/97781) | `docs.modDocMember()` | `POST /cgi-bin/wedoc/mod_doc_member` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改文档安全设置](https://developer.work.weixin.qq.com/document/path/97782) | `docs.modDocSaftySetting()` | `POST /cgi-bin/wedoc/mod_doc_safty_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [编辑收集表](https://developer.work.weixin.qq.com/document/path/97816) | `docs.modifyForm()` | `POST /cgi-bin/wedoc/modify_form` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [重命名文档](https://developer.work.weixin.qq.com/document/path/97736) | `docs.renameDoc()` | `POST /cgi-bin/wedoc/rename_doc` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加内容块](https://developer.work.weixin.qq.com/document/path/101623) | `docs.smartDoc.addBlocks()` | `POST /cgi-bin/wedoc/smartdoc/add_blocks` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加页面](https://developer.work.weixin.qq.com/document/path/101620) | `docs.smartDoc.addPage()` | `POST /cgi-bin/wedoc/smartdoc/add_page` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加数据表](https://developer.work.weixin.qq.com/document/path/101629) | `docs.smartDoc.addSmartSheet()` | `POST /cgi-bin/wedoc/smartdoc/add_smartsheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [取消发布智能文档](https://developer.work.weixin.qq.com/document/path/101617) | `docs.smartDoc.cancelPublish()` | `POST /cgi-bin/wedoc/smartdoc/cancel_publish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除内容块](https://developer.work.weixin.qq.com/document/path/101625) | `docs.smartDoc.deleteBlocks()` | `POST /cgi-bin/wedoc/smartdoc/delete_blocks` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除页面](https://developer.work.weixin.qq.com/document/path/101622) | `docs.smartDoc.deletePage()` | `POST /cgi-bin/wedoc/smartdoc/delete_page` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除数据表](https://developer.work.weixin.qq.com/document/path/101630) | `docs.smartDoc.deleteSmartSheet()` | `POST /cgi-bin/wedoc/smartdoc/delete_smartsheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [提交导出任务](https://developer.work.weixin.qq.com/document/path/101627) | `docs.smartDoc.exportTask()` | `POST /cgi-bin/wedoc/smartdoc/export_task` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取内容块列表](https://developer.work.weixin.qq.com/document/path/101626) | `docs.smartDoc.getBlockList()` | `POST /cgi-bin/wedoc/smartdoc/get_block_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询任务结果](https://developer.work.weixin.qq.com/document/path/101627) | `docs.smartDoc.getExportResult()` | `POST /cgi-bin/wedoc/smartdoc/get_export_result` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取页面结构](https://developer.work.weixin.qq.com/document/path/101619) | `docs.smartDoc.getPageHierarchy()` | `POST /cgi-bin/wedoc/smartdoc/get_page_hierarchy` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取数据源](https://developer.work.weixin.qq.com/document/path/101628) | `docs.smartDoc.getSmartSheetInfo()` | `POST /cgi-bin/wedoc/smartdoc/get_smartsheet_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [发布智能文档](https://developer.work.weixin.qq.com/document/path/101616) | `docs.smartDoc.publish()` | `POST /cgi-bin/wedoc/smartdoc/publish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改发布页可查看范围](https://developer.work.weixin.qq.com/document/path/101618) | `docs.smartDoc.publishSetting()` | `POST /cgi-bin/wedoc/smartdoc/publish_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新内容块](https://developer.work.weixin.qq.com/document/path/101624) | `docs.smartDoc.updateBlocks()` | `POST /cgi-bin/wedoc/smartdoc/update_blocks` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新页面](https://developer.work.weixin.qq.com/document/path/101621) | `docs.smartDoc.updatePage()` | `POST /cgi-bin/wedoc/smartdoc/update_page` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新数据表](https://developer.work.weixin.qq.com/document/path/101631) | `docs.smartDoc.updateSmartSheet()` | `POST /cgi-bin/wedoc/smartdoc/update_smartsheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加编组](https://developer.work.weixin.qq.com/document/path/101100) | `docs.smartSheet.addFieldGroup()` | `POST /cgi-bin/wedoc/smartsheet/add_field_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加字段](https://developer.work.weixin.qq.com/document/path/99904) | `docs.smartSheet.addFields()` | `POST /cgi-bin/wedoc/smartsheet/add_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加记录](https://developer.work.weixin.qq.com/document/path/99907) | `docs.smartSheet.addRecords()` | `POST /cgi-bin/wedoc/smartsheet/add_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加子表](https://developer.work.weixin.qq.com/document/path/99896) | `docs.smartSheet.addSheet()` | `POST /cgi-bin/wedoc/smartsheet/add_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加视图](https://developer.work.weixin.qq.com/document/path/99900) | `docs.smartSheet.addView()` | `POST /cgi-bin/wedoc/smartsheet/add_view` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [新增智能表格指定成员额外权限](https://developer.work.weixin.qq.com/document/path/99935) | `docs.smartSheet.contentPriv.createRule()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/create_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除智能表格指定成员额外权限](https://developer.work.weixin.qq.com/document/path/99935) | `docs.smartSheet.contentPriv.deleteRule()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/delete_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询智能表格子表权限](https://developer.work.weixin.qq.com/document/path/99935) | `docs.smartSheet.contentPriv.getSheetPriv()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/get_sheet_priv` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新智能表格指定成员额外权限](https://developer.work.weixin.qq.com/document/path/99935) | `docs.smartSheet.contentPriv.modRuleMember()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/mod_rule_member` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新智能表格子表权限](https://developer.work.weixin.qq.com/document/path/99935) | `docs.smartSheet.contentPriv.updateSheetPriv()` | `POST /cgi-bin/wedoc/smartsheet/content_priv/update_sheet_priv` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除编组](https://developer.work.weixin.qq.com/document/path/101102) | `docs.smartSheet.deleteFieldGroups()` | `POST /cgi-bin/wedoc/smartsheet/delete_field_groups` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除字段](https://developer.work.weixin.qq.com/document/path/99905) | `docs.smartSheet.deleteFields()` | `POST /cgi-bin/wedoc/smartsheet/delete_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除记录](https://developer.work.weixin.qq.com/document/path/99908) | `docs.smartSheet.deleteRecords()` | `POST /cgi-bin/wedoc/smartsheet/delete_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除子表](https://developer.work.weixin.qq.com/document/path/99899) | `docs.smartSheet.deleteSheet()` | `POST /cgi-bin/wedoc/smartsheet/delete_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除视图](https://developer.work.weixin.qq.com/document/path/99901) | `docs.smartSheet.deleteViews()` | `POST /cgi-bin/wedoc/smartsheet/delete_views` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取编组](https://developer.work.weixin.qq.com/document/path/101103) | `docs.smartSheet.getFieldGroups()` | `POST /cgi-bin/wedoc/smartsheet/get_field_groups` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询字段](https://developer.work.weixin.qq.com/document/path/101157) | `docs.smartSheet.getFields()` | `POST /cgi-bin/wedoc/smartsheet/get_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询记录](https://developer.work.weixin.qq.com/document/path/101158) | `docs.smartSheet.getRecords()` | `POST /cgi-bin/wedoc/smartsheet/get_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询子表](https://developer.work.weixin.qq.com/document/path/101154) | `docs.smartSheet.getSheet()` | `POST /cgi-bin/wedoc/smartsheet/get_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询视图](https://developer.work.weixin.qq.com/document/path/101155) | `docs.smartSheet.getViews()` | `POST /cgi-bin/wedoc/smartsheet/get_views` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取群聊会话](https://developer.work.weixin.qq.com/document/path/101028) | `docs.smartSheet.groupChats.get()` | `POST /cgi-bin/wedoc/smartsheet/groupchat/get` | WeCom、DownstreamClient | 存档匹配 |
| [获取群聊列表](https://developer.work.weixin.qq.com/document/path/100989) | `docs.smartSheet.groupChats.list()` | `POST /cgi-bin/wedoc/smartsheet/groupchat/list` | WeCom、DownstreamClient | 存档匹配 |
| [修改群聊会话](https://developer.work.weixin.qq.com/document/path/101029) | `docs.smartSheet.groupChats.update()` | `POST /cgi-bin/wedoc/smartsheet/groupchat/update` | WeCom、DownstreamClient | 存档匹配 |
| [更新编组](https://developer.work.weixin.qq.com/document/path/101101) | `docs.smartSheet.updateFieldGroup()` | `POST /cgi-bin/wedoc/smartsheet/update_field_group` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新字段](https://developer.work.weixin.qq.com/document/path/99906) | `docs.smartSheet.updateFields()` | `POST /cgi-bin/wedoc/smartsheet/update_fields` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新记录](https://developer.work.weixin.qq.com/document/path/99909) | `docs.smartSheet.updateRecords()` | `POST /cgi-bin/wedoc/smartsheet/update_records` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新子表](https://developer.work.weixin.qq.com/document/path/99898) | `docs.smartSheet.updateSheet()` | `POST /cgi-bin/wedoc/smartsheet/update_sheet` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新视图](https://developer.work.weixin.qq.com/document/path/99902) | `docs.smartSheet.updateView()` | `POST /cgi-bin/wedoc/smartsheet/update_view` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [通过 Webhook 添加或更新智能表格记录](https://developer.work.weixin.qq.com/document/path/101240) | `sendRecords()` | `POST /cgi-bin/wedoc/smartsheet/webhook` | SheetWebhookClient | 存档匹配 |
| [编辑表格内容](https://developer.work.weixin.qq.com/document/path/101168) | `docs.spreadsheet.batchUpdate()` | `POST /cgi-bin/wedoc/spreadsheet/batch_update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取表格行列信息](https://developer.work.weixin.qq.com/document/path/97711) | `docs.spreadsheet.getSheetProperties()` | `POST /cgi-bin/wedoc/spreadsheet/get_sheet_properties` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取表格数据](https://developer.work.weixin.qq.com/document/path/97661) | `docs.spreadsheet.getSheetRangeData()` | `POST /cgi-bin/wedoc/spreadsheet/get_sheet_range_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99516) | `docs.vip.batchAdd()` | `POST /cgi-bin/wedoc/vip/batch_add` | WeCom、DownstreamClient | 存档匹配 |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99517) | `docs.vip.batchDel()` | `POST /cgi-bin/wedoc/vip/batch_del` | WeCom、DownstreamClient | 存档匹配 |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99518) | `docs.vip.list()` | `POST /cgi-bin/wedoc/vip/list` | WeCom、DownstreamClient | 存档匹配 |
| [新增指定人](https://developer.work.weixin.qq.com/document/path/93039) | `drive.fileAclAdd()` | `POST /cgi-bin/wedrive/file_acl_add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/93658) |
| [删除指定人](https://developer.work.weixin.qq.com/document/path/93040) | `drive.fileAclDel()` | `POST /cgi-bin/wedrive/file_acl_del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97888) |
| [新建文件/微文档](https://developer.work.weixin.qq.com/document/path/93034) | `drive.fileCreate()` | `POST /cgi-bin/wedrive/file_create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97882) |
| [删除文件](https://developer.work.weixin.qq.com/document/path/93037) | `drive.fileDelete()` | `POST /cgi-bin/wedrive/file_delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97885) |
| [下载文件](https://developer.work.weixin.qq.com/document/path/93033) | `drive.fileDownload()` | `POST /cgi-bin/wedrive/file_download` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97881) |
| [获取微盘文件信息](https://developer.work.weixin.qq.com/document/path/93038) | `drive.fileInfo()` | `POST /cgi-bin/wedrive/file_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97886) |
| [获取文件列表](https://developer.work.weixin.qq.com/document/path/93031) | `drive.fileList()` | `POST /cgi-bin/wedrive/file_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/93657) |
| [移动文件](https://developer.work.weixin.qq.com/document/path/93036) | `drive.fileMove()` | `POST /cgi-bin/wedrive/file_move` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97884) |
| [重命名文件](https://developer.work.weixin.qq.com/document/path/93035) | `drive.fileRename()` | `POST /cgi-bin/wedrive/file_rename` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97883) |
| [修改文件安全设置](https://developer.work.weixin.qq.com/document/path/97892) | `drive.fileSecureSetting()` | `POST /cgi-bin/wedrive/file_secure_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置微盘文件的分享权限](https://developer.work.weixin.qq.com/document/path/93041) | `drive.fileSetting()` | `POST /cgi-bin/wedrive/file_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97889) |
| [获取分享链接](https://developer.work.weixin.qq.com/document/path/93042) | `drive.fileShare()` | `POST /cgi-bin/wedrive/file_share` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97890) |
| [上传文件](https://developer.work.weixin.qq.com/document/path/93032) | `drive.fileUpload()` | `POST /cgi-bin/wedrive/file_upload` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97880) |
| [分块上传完成](https://developer.work.weixin.qq.com/document/path/98004) | `drive.fileUploadFinish()` | `POST /cgi-bin/wedrive/file_upload_finish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分块上传初始化](https://developer.work.weixin.qq.com/document/path/98004) | `drive.fileUploadInit()` | `POST /cgi-bin/wedrive/file_upload_init` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [分块上传文件](https://developer.work.weixin.qq.com/document/path/98004) | `drive.fileUploadPart()` | `POST /cgi-bin/wedrive/file_upload_part` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取文件权限信息](https://developer.work.weixin.qq.com/document/path/97891) | `drive.getFilePermission()` | `POST /cgi-bin/wedrive/get_file_permission` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取盘容量信息](https://developer.work.weixin.qq.com/document/path/95856) | `drive.mngCapacity()` | `POST /cgi-bin/wedrive/mng_capacity` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取盘专业版信息](https://developer.work.weixin.qq.com/document/path/95856) | `drive.mngProInfo()` | `POST /cgi-bin/wedrive/mng_pro_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取空间信息](https://developer.work.weixin.qq.com/document/path/97878) | `drive.newSpaceInfo()` | `POST /cgi-bin/wedrive/new_space_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加成员/部门](https://developer.work.weixin.qq.com/document/path/93027) | `drive.spaceAclAdd()` | `POST /cgi-bin/wedrive/space_acl_add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/93656) |
| [移除成员/部门](https://developer.work.weixin.qq.com/document/path/93028) | `drive.spaceAclDel()` | `POST /cgi-bin/wedrive/space_acl_del` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97875) |
| [新建空间](https://developer.work.weixin.qq.com/document/path/93023) | `drive.spaceCreate()` | `POST /cgi-bin/wedrive/space_create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/93655) |
| [解散空间](https://developer.work.weixin.qq.com/document/path/93025) | `drive.spaceDismiss()` | `POST /cgi-bin/wedrive/space_dismiss` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97857) |
| [获取空间信息](https://developer.work.weixin.qq.com/document/path/93026) | `drive.spaceInfo()` | `POST /cgi-bin/wedrive/space_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97858) |
| [重命名空间](https://developer.work.weixin.qq.com/document/path/93024) | `drive.spaceRename()` | `POST /cgi-bin/wedrive/space_rename` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97856) |
| [修改微盘空间权限](https://developer.work.weixin.qq.com/document/path/93029) | `drive.spaceSetting()` | `POST /cgi-bin/wedrive/space_setting` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97876) |
| [获取邀请链接](https://developer.work.weixin.qq.com/document/path/93030) | `drive.spaceShare()` | `POST /cgi-bin/wedrive/space_share` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | [存档匹配](https://developer.work.weixin.qq.com/document/path/97877) |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99512) | `drive.vip.batchAdd()` | `POST /cgi-bin/wedrive/vip/batch_add` | WeCom、DownstreamClient | 存档匹配 |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99513) | `drive.vip.batchDel()` | `POST /cgi-bin/wedrive/vip/batch_del` | WeCom、DownstreamClient | 存档匹配 |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99514) | `drive.vip.list()` | `POST /cgi-bin/wedrive/vip/list` | WeCom、DownstreamClient | 存档匹配 |

## B7

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [获取公费电话拨打记录](https://developer.work.weixin.qq.com/document/path/93662) | `dial.getDialRecord()` | `POST /cgi-bin/dial/get_dial_record` | WeCom、DownstreamClient | 存档匹配 |
| [取消预约直播](https://developer.work.weixin.qq.com/document/path/93638) | `liveStreams.cancel()` | `POST /cgi-bin/living/cancel` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建预约直播](https://developer.work.weixin.qq.com/document/path/93637) | `liveStreams.create()` | `POST /cgi-bin/living/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除直播回放](https://developer.work.weixin.qq.com/document/path/93743) | `liveStreams.deleteReplayData()` | `POST /cgi-bin/living/delete_replay_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取在微信中观看直播及回放的凭证](https://developer.work.weixin.qq.com/document/path/93641) | `liveStreams.getLivingCode()` | `POST /cgi-bin/living/get_living_code` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取直播详情](https://developer.work.weixin.qq.com/document/path/93635) | `liveStreams.getLivingInfo()` | `GET /cgi-bin/living/get_living_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取跳转小程序商城的直播观众信息](https://developer.work.weixin.qq.com/document/path/94442) | `liveStreams.getLivingShareInfo()` | `POST /cgi-bin/living/get_living_share_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取老师直播ID列表](https://developer.work.weixin.qq.com/document/path/93739) | `liveStreams.getUserAllLivingId()` | `POST /cgi-bin/living/get_user_all_livingid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员直播ID列表](https://developer.work.weixin.qq.com/document/path/92735) | `liveStreams.getUserLivingId()` | `POST /cgi-bin/living/get_user_livingid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 参考契约 |
| [获取直播观看明细](https://developer.work.weixin.qq.com/document/path/93636) | `liveStreams.getWatchStat()` | `POST /cgi-bin/living/get_watch_stat` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改预约直播](https://developer.work.weixin.qq.com/document/path/93640) | `liveStreams.modify()` | `POST /cgi-bin/living/modify` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加会议高级布局](https://developer.work.weixin.qq.com/document/path/98861) | `meetings.advancedLayout.add()` | `POST /cgi-bin/meeting/advanced_layout/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置高级布局](https://developer.work.weixin.qq.com/document/path/98869) | `meetings.advancedLayout.apply()` | `POST /cgi-bin/meeting/advanced_layout/apply` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量删除布局](https://developer.work.weixin.qq.com/document/path/98866) | `meetings.advancedLayout.batchDelete()` | `POST /cgi-bin/meeting/advanced_layout/batch_delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取用户布局](https://developer.work.weixin.qq.com/document/path/98865) | `meetings.advancedLayout.getUserLayout()` | `POST /cgi-bin/meeting/advanced_layout/get_user_layout` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会议布局列表](https://developer.work.weixin.qq.com/document/path/98862) | `meetings.advancedLayout.list()` | `POST /cgi-bin/meeting/advanced_layout/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改会议高级布局](https://developer.work.weixin.qq.com/document/path/98868) | `meetings.advancedLayout.update()` | `POST /cgi-bin/meeting/advanced_layout/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [取消预约会议](https://developer.work.weixin.qq.com/document/path/99048) | `meetings.cancel()` | `POST /cgi-bin/meeting/cancel` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员设备是否入会](https://developer.work.weixin.qq.com/document/path/98165) | `meetings.checkDeviceInMeeting()` | `POST /cgi-bin/meeting/check_device_in_meeting` | WeCom、DownstreamClient | 存档匹配 |
| [创建预约会议](https://developer.work.weixin.qq.com/document/path/99104) | `meetings.create()` | `POST /cgi-bin/meeting/create` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [创建用户专属参会链接](https://developer.work.weixin.qq.com/document/path/98818) | `meetings.createCustomerShortUrl()` | `POST /cgi-bin/meeting/create_customer_short_url` | WeCom、DownstreamClient | 存档匹配 |
| [审批会议报名信息](https://developer.work.weixin.qq.com/document/path/98807) | `meetings.enroll.approve()` | `POST /cgi-bin/meeting/enroll/approve` | WeCom、DownstreamClient | 存档匹配 |
| [删除会议报名信息](https://developer.work.weixin.qq.com/document/path/98817) | `meetings.enroll.delete()` | `POST /cgi-bin/meeting/enroll/delete` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议报名配置](https://developer.work.weixin.qq.com/document/path/98800) | `meetings.enroll.getConfig()` | `POST /cgi-bin/meeting/enroll/get_config` | WeCom、DownstreamClient | 存档匹配 |
| [导入会议报名信息](https://developer.work.weixin.qq.com/document/path/98816) | `meetings.enroll.import()` | `POST /cgi-bin/meeting/enroll/import` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议报名信息](https://developer.work.weixin.qq.com/document/path/98810) | `meetings.enroll.list()` | `POST /cgi-bin/meeting/enroll/list` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议成员报名 ID](https://developer.work.weixin.qq.com/document/path/98794) | `meetings.enroll.queryByTmpOpenId()` | `POST /cgi-bin/meeting/enroll/query_by_tmp_openid` | WeCom、DownstreamClient | 存档匹配 |
| [修改会议报名配置](https://developer.work.weixin.qq.com/document/path/98797) | `meetings.enroll.setConfig()` | `POST /cgi-bin/meeting/enroll/set_config` | WeCom、DownstreamClient | 存档匹配 |
| [获取已参会成员列表](https://developer.work.weixin.qq.com/document/path/98156) | `meetings.getAttendeeList()` | `POST /cgi-bin/meeting/get_attendee_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取用户专属参会链接](https://developer.work.weixin.qq.com/document/path/98819) | `meetings.getCustomerShortUrl()` | `POST /cgi-bin/meeting/get_customer_short_url` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议嘉宾列表](https://developer.work.weixin.qq.com/document/path/99039) | `meetings.getGuests()` | `POST /cgi-bin/meeting/get_guests` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议详情](https://developer.work.weixin.qq.com/document/path/99049) | `meetings.getInfo()` | `POST /cgi-bin/meeting/get_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会议受邀成员列表](https://developer.work.weixin.qq.com/document/path/98160) | `meetings.getInvitees()` | `POST /cgi-bin/meeting/get_invitees` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议健康度](https://developer.work.weixin.qq.com/document/path/98821) | `meetings.getQuality()` | `POST /cgi-bin/meeting/get_quality` | WeCom、DownstreamClient | 存档匹配 |
| [获取实时会中成员列表](https://developer.work.weixin.qq.com/document/path/98157) | `meetings.getRealTimeAttendeeList()` | `POST /cgi-bin/meeting/get_realtime_attendee_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取成员会议ID列表](https://developer.work.weixin.qq.com/document/path/99050) | `meetings.getUserMeetingId()` | `POST /cgi-bin/meeting/get_user_meetingid` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加会议基础布局](https://developer.work.weixin.qq.com/document/path/98845) | `meetings.layout.add()` | `POST /cgi-bin/meeting/layout/add` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [添加会议背景](https://developer.work.weixin.qq.com/document/path/98851) | `meetings.layout.addBackground()` | `POST /cgi-bin/meeting/layout/add_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量删除会议背景](https://developer.work.weixin.qq.com/document/path/98854) | `meetings.layout.batchDeleteBackground()` | `POST /cgi-bin/meeting/layout/batch_delete_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除会议背景](https://developer.work.weixin.qq.com/document/path/98853) | `meetings.layout.deleteBackground()` | `POST /cgi-bin/meeting/layout/delete_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会议背景列表](https://developer.work.weixin.qq.com/document/path/98856) | `meetings.layout.listBackground()` | `POST /cgi-bin/meeting/layout/list_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取布局模板列表](https://developer.work.weixin.qq.com/document/path/98844) | `meetings.layout.listTemplate()` | `GET /cgi-bin/meeting/layout/list_template` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置会议默认布局](https://developer.work.weixin.qq.com/document/path/98847) | `meetings.layout.setDefault()` | `POST /cgi-bin/meeting/layout/set_default` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [设置会议默认背景](https://developer.work.weixin.qq.com/document/path/98852) | `meetings.layout.setDefaultBackground()` | `POST /cgi-bin/meeting/layout/set_default_background` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改会议基础布局](https://developer.work.weixin.qq.com/document/path/98846) | `meetings.layout.update()` | `POST /cgi-bin/meeting/layout/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [挂断 MRA 呼叫](https://developer.work.weixin.qq.com/document/path/98789) | `meetings.mra.hangUp()` | `POST /cgi-bin/meeting/mra/hangup` | WeCom、DownstreamClient | 存档匹配 |
| [获取 MRA 状态信息](https://developer.work.weixin.qq.com/document/path/98786) | `meetings.mra.queryStatus()` | `POST /cgi-bin/meeting/mra/query_status` | WeCom、DownstreamClient | 存档匹配 |
| [切换 MRA 默认布局](https://developer.work.weixin.qq.com/document/path/98787) | `meetings.mra.setDefaultLayout()` | `POST /cgi-bin/meeting/mra/set_default_layout` | WeCom、DownstreamClient | 存档匹配 |
| [设置 MRA 举手或手放下](https://developer.work.weixin.qq.com/document/path/98788) | `meetings.mra.setRaiseHand()` | `POST /cgi-bin/meeting/mra/set_raise_hand` | WeCom、DownstreamClient | 存档匹配 |
| [批量外呼](https://developer.work.weixin.qq.com/document/path/98823) | `meetings.phone.callOut()` | `POST /cgi-bin/meeting/phone/callout` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议的外呼状态](https://developer.work.weixin.qq.com/document/path/98824) | `meetings.phone.getCallOutStatus()` | `POST /cgi-bin/meeting/phone/get_callout_status` | WeCom、DownstreamClient | 存档匹配 |
| [获取电话入会的成员ID](https://developer.work.weixin.qq.com/document/path/98825) | `meetings.phone.getTmpOpenId()` | `POST /cgi-bin/meeting/phone/get_tmp_openid` | WeCom、DownstreamClient | 存档匹配 |
| [创建会议投票主题](https://developer.work.weixin.qq.com/document/path/98834) | `meetings.poll.createTheme()` | `POST /cgi-bin/meeting/poll/create_theme` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除会议投票](https://developer.work.weixin.qq.com/document/path/98839) | `meetings.poll.delete()` | `POST /cgi-bin/meeting/poll/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [结束会议投票](https://developer.work.weixin.qq.com/document/path/98841) | `meetings.poll.finish()` | `POST /cgi-bin/meeting/poll/finish` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会议投票详情](https://developer.work.weixin.qq.com/document/path/98838) | `meetings.poll.getPollDetail()` | `POST /cgi-bin/meeting/poll/get_poll_detail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会议投票列表](https://developer.work.weixin.qq.com/document/path/98836) | `meetings.poll.getPollList()` | `POST /cgi-bin/meeting/poll/get_poll_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取会议投票主题信息](https://developer.work.weixin.qq.com/document/path/98837) | `meetings.poll.getThemeInfo()` | `POST /cgi-bin/meeting/poll/get_theme_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [发起会议投票](https://developer.work.weixin.qq.com/document/path/98840) | `meetings.poll.start()` | `POST /cgi-bin/meeting/poll/start` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改会议投票主题](https://developer.work.weixin.qq.com/document/path/98835) | `meetings.poll.updateTheme()` | `POST /cgi-bin/meeting/poll/update_theme` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [关闭成员屏幕共享](https://developer.work.weixin.qq.com/document/path/98185) | `meetings.realControl.closeScreenShare()` | `POST /cgi-bin/meeting/realcontrol/close_screen_share` | WeCom、DownstreamClient | 存档匹配 |
| [结束会议](https://developer.work.weixin.qq.com/document/path/98187) | `meetings.realControl.dismiss()` | `POST /cgi-bin/meeting/realcontrol/dismiss` | WeCom、DownstreamClient | 存档匹配 |
| [移出成员](https://developer.work.weixin.qq.com/document/path/98181) | `meetings.realControl.kickOutUsers()` | `POST /cgi-bin/meeting/realcontrol/kickout_users` | WeCom、DownstreamClient | 存档匹配 |
| [管理等候室成员](https://developer.work.weixin.qq.com/document/path/98186) | `meetings.realControl.manageWaitingRoomUsers()` | `POST /cgi-bin/meeting/realcontrol/manage_waiting_room_users` | WeCom、DownstreamClient | 存档匹配 |
| [静音成员](https://developer.work.weixin.qq.com/document/path/98184) | `meetings.realControl.muteUser()` | `POST /cgi-bin/meeting/realcontrol/mute_user` | WeCom、DownstreamClient | 存档匹配 |
| [管理会中设置](https://developer.work.weixin.qq.com/document/path/98175) | `meetings.realControl.set()` | `POST /cgi-bin/meeting/realcontrol/set` | WeCom、DownstreamClient | 存档匹配 |
| [管理联席主持人](https://developer.work.weixin.qq.com/document/path/98180) | `meetings.realControl.setCoHost()` | `POST /cgi-bin/meeting/realcontrol/set_cohost` | WeCom、DownstreamClient | 存档匹配 |
| [修改成员在会中显示的昵称](https://developer.work.weixin.qq.com/document/path/98188) | `meetings.realControl.setNicknames()` | `POST /cgi-bin/meeting/realcontrol/set_nicknames` | WeCom、DownstreamClient | 存档匹配 |
| [关闭或开启成员视频](https://developer.work.weixin.qq.com/document/path/98189) | `meetings.realControl.switchUserVideo()` | `POST /cgi-bin/meeting/realcontrol/switch_user_video` | WeCom、DownstreamClient | 存档匹配 |
| [删除会议录制](https://developer.work.weixin.qq.com/document/path/98206) | `meetings.record.delete()` | `POST /cgi-bin/meeting/record/delete` | WeCom、DownstreamClient | 存档匹配 |
| [删除单个录制文件](https://developer.work.weixin.qq.com/document/path/98207) | `meetings.record.deleteFile()` | `POST /cgi-bin/meeting/record/delete_file` | WeCom、DownstreamClient | 存档匹配 |
| [获取单个录制文件详情](https://developer.work.weixin.qq.com/document/path/98205) | `meetings.record.getFile()` | `POST /cgi-bin/meeting/record/get_file` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议录制地址](https://developer.work.weixin.qq.com/document/path/98196) | `meetings.record.getFileList()` | `POST /cgi-bin/meeting/record/get_file_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取录制文件访问统计](https://developer.work.weixin.qq.com/document/path/98209) | `meetings.record.getStatistics()` | `POST /cgi-bin/meeting/record/get_statistics` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议录制列表](https://developer.work.weixin.qq.com/document/path/98192) | `meetings.record.list()` | `POST /cgi-bin/meeting/record/list` | WeCom、DownstreamClient | 存档匹配 |
| [获取录制转写详情](https://developer.work.weixin.qq.com/document/path/98211) | `meetings.record.transcript.getDetail()` | `POST /cgi-bin/meeting/record/transcript/get_detail` | WeCom、DownstreamClient | 存档匹配 |
| [获取录制转写段落信息](https://developer.work.weixin.qq.com/document/path/98212) | `meetings.record.transcript.getParagraphList()` | `POST /cgi-bin/meeting/record/transcript/get_paragraph_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取录制转写搜索结果](https://developer.work.weixin.qq.com/document/path/98213) | `meetings.record.transcript.search()` | `POST /cgi-bin/meeting/record/transcript/search` | WeCom、DownstreamClient | 存档匹配 |
| [修改会议录制共享设置](https://developer.work.weixin.qq.com/document/path/98208) | `meetings.record.updateSharingConfig()` | `POST /cgi-bin/meeting/record/update_sharing_config` | WeCom、DownstreamClient | 存档匹配 |
| [预定Rooms会议室](https://developer.work.weixin.qq.com/document/path/98791) | `meetings.rooms.book()` | `POST /cgi-bin/meeting/rooms/book` | WeCom、DownstreamClient | 存档匹配 |
| [呼叫Rooms会议室](https://developer.work.weixin.qq.com/document/path/98804) | `meetings.rooms.call()` | `POST /cgi-bin/meeting/rooms/call` | WeCom、DownstreamClient | 存档匹配 |
| [取消呼叫Rooms会议室](https://developer.work.weixin.qq.com/document/path/98805) | `meetings.rooms.cancelCall()` | `POST /cgi-bin/meeting/rooms/cancel_call` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取Rooms会议室配置项](https://developer.work.weixin.qq.com/document/path/98802) | `meetings.rooms.getConfig()` | `POST /cgi-bin/meeting/rooms/get_config` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取Rooms会议室详情](https://developer.work.weixin.qq.com/document/path/98793) | `meetings.rooms.getInfo()` | `POST /cgi-bin/meeting/rooms/get_info` | WeCom、DownstreamClient | 存档匹配 |
| [获取Rooms会议室资源](https://developer.work.weixin.qq.com/document/path/98809) | `meetings.rooms.getInventory()` | `POST /cgi-bin/meeting/rooms/get_inventory` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取Rooms会议室应答状态](https://developer.work.weixin.qq.com/document/path/98806) | `meetings.rooms.getResponseStatus()` | `POST /cgi-bin/meeting/rooms/get_response_status` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取Rooms会议室列表](https://developer.work.weixin.qq.com/document/path/98795) | `meetings.rooms.list()` | `POST /cgi-bin/meeting/rooms/list` | WeCom、DownstreamClient | 存档匹配 |
| [获取控制器列表](https://developer.work.weixin.qq.com/document/path/98799) | `meetings.rooms.listControllers()` | `POST /cgi-bin/meeting/rooms/list_controllers` | WeCom、DownstreamClient | 存档匹配 |
| [获取设备列表](https://developer.work.weixin.qq.com/document/path/98798) | `meetings.rooms.listDevices()` | `POST /cgi-bin/meeting/rooms/list_devices` | WeCom、DownstreamClient | 存档匹配 |
| [获取Rooms会议室下的会议列表](https://developer.work.weixin.qq.com/document/path/98796) | `meetings.rooms.listMeetings()` | `POST /cgi-bin/meeting/rooms/list_meetings` | WeCom、DownstreamClient | 存档匹配 |
| [释放Rooms会议室](https://developer.work.weixin.qq.com/document/path/98792) | `meetings.rooms.release()` | `POST /cgi-bin/meeting/rooms/release` | WeCom、DownstreamClient | 存档匹配 |
| [更新会议嘉宾列表](https://developer.work.weixin.qq.com/document/path/99040) | `meetings.setGuests()` | `POST /cgi-bin/meeting/set_guests` | WeCom、DownstreamClient | 存档匹配 |
| [更新会议受邀成员列表](https://developer.work.weixin.qq.com/document/path/98162) | `meetings.setInvitees()` | `POST /cgi-bin/meeting/set_invitees` | WeCom、DownstreamClient | 存档匹配 |
| [获取会议发起记录](https://developer.work.weixin.qq.com/document/path/99651) | `meetings.statistics.getStartList()` | `POST /cgi-bin/meeting/statistics/get_start_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改预约会议](https://developer.work.weixin.qq.com/document/path/99047) | `meetings.update()` | `POST /cgi-bin/meeting/update` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询分配高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99508) | `meetings.vip.batchAddJobResult()` | `POST /cgi-bin/meeting/vip/batch_add_job_result` | WeCom、DownstreamClient | 存档匹配 |
| [查询取消高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99509) | `meetings.vip.batchDelJobResult()` | `POST /cgi-bin/meeting/vip/batch_del_job_result` | WeCom、DownstreamClient | 存档匹配 |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99510) | `meetings.vip.list()` | `POST /cgi-bin/meeting/vip/list` | WeCom、DownstreamClient | 存档匹配 |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99508) | `meetings.vip.submitBatchAddJob()` | `POST /cgi-bin/meeting/vip/submit_batch_add_job` | WeCom、DownstreamClient | 存档匹配 |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99509) | `meetings.vip.submitBatchDelJob()` | `POST /cgi-bin/meeting/vip/submit_batch_del_job` | WeCom、DownstreamClient | 存档匹配 |
| [获取实时等候室成员列表](https://developer.work.weixin.qq.com/document/path/98163) | `meetings.waitingRoom.getCurrentUserList()` | `POST /cgi-bin/meeting/waitingroom/get_current_user_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取等候室成员记录](https://developer.work.weixin.qq.com/document/path/98164) | `meetings.waitingRoom.getUserList()` | `POST /cgi-bin/meeting/waitingroom/get_user_list` | WeCom、DownstreamClient | 存档匹配 |
| [取消网络研讨会](https://developer.work.weixin.qq.com/document/path/98870) | `meetings.webinar.cancel()` | `POST /cgi-bin/meeting/webinar/cancel` | WeCom、DownstreamClient | 存档匹配 |
| [创建网络研讨会](https://developer.work.weixin.qq.com/document/path/98842) | `meetings.webinar.create()` | `POST /cgi-bin/meeting/webinar/create` | WeCom、DownstreamClient | 存档匹配 |
| [审批网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98877) | `meetings.webinar.enroll.approve()` | `POST /cgi-bin/meeting/webinar/enroll/approve` | WeCom、DownstreamClient | 存档匹配 |
| [删除网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98881) | `meetings.webinar.enroll.delete()` | `POST /cgi-bin/meeting/webinar/enroll/delete` | WeCom、DownstreamClient | 存档匹配 |
| [获取网络研讨会报名配置](https://developer.work.weixin.qq.com/document/path/98874) | `meetings.webinar.enroll.getConfig()` | `POST /cgi-bin/meeting/webinar/enroll/get_config` | WeCom、DownstreamClient | 存档匹配 |
| [导入网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98880) | `meetings.webinar.enroll.import()` | `POST /cgi-bin/meeting/webinar/enroll/import` | WeCom、DownstreamClient | 存档匹配 |
| [获取网络研讨会报名信息](https://developer.work.weixin.qq.com/document/path/98876) | `meetings.webinar.enroll.list()` | `POST /cgi-bin/meeting/webinar/enroll/list` | WeCom、DownstreamClient | 存档匹配 |
| [获取网络研讨会成员报名 ID](https://developer.work.weixin.qq.com/document/path/98873) | `meetings.webinar.enroll.queryByTmpOpenId()` | `POST /cgi-bin/meeting/webinar/enroll/query_by_tmp_openid` | WeCom、DownstreamClient | 存档匹配 |
| [修改网络研讨会报名配置](https://developer.work.weixin.qq.com/document/path/98875) | `meetings.webinar.enroll.setConfig()` | `POST /cgi-bin/meeting/webinar/enroll/set_config` | WeCom、DownstreamClient | 存档匹配 |
| [获取网络研讨会详情](https://developer.work.weixin.qq.com/document/path/98860) | `meetings.webinar.get()` | `POST /cgi-bin/meeting/webinar/get` | WeCom、DownstreamClient | 存档匹配 |
| [获取网络研讨会嘉宾列表](https://developer.work.weixin.qq.com/document/path/98871) | `meetings.webinar.listGuest()` | `POST /cgi-bin/meeting/webinar/list_guest` | WeCom、DownstreamClient | 存档匹配 |
| [修改网络研讨会](https://developer.work.weixin.qq.com/document/path/98843) | `meetings.webinar.update()` | `POST /cgi-bin/meeting/webinar/update` | WeCom、DownstreamClient | 存档匹配 |
| [更新网络研讨会嘉宾列表](https://developer.work.weixin.qq.com/document/path/98872) | `meetings.webinar.updateGuestList()` | `POST /cgi-bin/meeting/webinar/update_guest_list` | WeCom、DownstreamClient | 存档匹配 |
| [管理网络研讨会暖场配置](https://developer.work.weixin.qq.com/document/path/98882) | `meetings.webinar.updateWarmUp()` | `POST /cgi-bin/meeting/webinar/update_warm_up` | WeCom、DownstreamClient | 存档匹配 |
| [发起语音电话](https://developer.work.weixin.qq.com/document/path/91627) | `pstnCc.call()` | `POST /cgi-bin/pstncc/call` | WeCom、DownstreamClient | 存档匹配 |
| [获取接听状态](https://developer.work.weixin.qq.com/document/path/91628) | `pstnCc.getStates()` | `POST /cgi-bin/pstncc/getstates` | WeCom、DownstreamClient | 存档匹配 |

## B8

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [取消订单](https://developer.work.weixin.qq.com/document/path/100298) | `advancedApi.cancelOrder()` | `POST /cgi-bin/advanced_api/cancel_order` | ProviderClient | 存档匹配 |
| [为企业下单购买高级接口](https://developer.work.weixin.qq.com/document/path/100297) | `advancedApi.createOrder()` | `POST /cgi-bin/advanced_api/create_order` | ProviderClient | 存档匹配 |
| [获取企业已购信息](https://developer.work.weixin.qq.com/document/path/100302) | `advancedApi.getCorpBuyInfo()` | `POST /cgi-bin/advanced_api/get_corp_buy_info` | ProviderClient | 存档匹配 |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/100301) | `advancedApi.getOrder()` | `POST /cgi-bin/advanced_api/get_order` | ProviderClient | 存档匹配 |
| [获取订单列表](https://developer.work.weixin.qq.com/document/path/100300) | `advancedApi.listOrder()` | `POST /cgi-bin/advanced_api/list_order` | ProviderClient | 存档匹配 |
| [使用余额支付订单](https://developer.work.weixin.qq.com/document/path/100299) | `advancedApi.submitPay()` | `POST /cgi-bin/advanced_api/submit_pay` | ProviderClient | 存档匹配 |
| [批量获取申请单ID](https://developer.work.weixin.qq.com/document/path/99883) | `advancedFeature.getApplyIdList()` | `POST /cgi-bin/advanced_feature/get_apply_id_list` | WeCom、DownstreamClient | 存档匹配 |
| [获取申请单详细信息](https://developer.work.weixin.qq.com/document/path/99885) | `advancedFeature.getApprovalInfo()` | `POST /cgi-bin/advanced_feature/get_approval_info` | WeCom、DownstreamClient | 存档匹配 |
| [设置审批单审批信息](https://developer.work.weixin.qq.com/document/path/99880) | `advancedFeature.setApprovalDetail()` | `POST /cgi-bin/advanced_feature/set_approval_detail` | WeCom、DownstreamClient | 存档匹配 |
| [查询电子发票](https://developer.work.weixin.qq.com/document/path/90284) | `cards.invoice.reimburse.getInvoiceInfo()` | `POST /cgi-bin/card/invoice/reimburse/getinvoiceinfo` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量查询电子发票](https://developer.work.weixin.qq.com/document/path/90287) | `cards.invoice.reimburse.getInvoiceInfoBatch()` | `POST /cgi-bin/card/invoice/reimburse/getinvoiceinfobatch` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [更新发票状态](https://developer.work.weixin.qq.com/document/path/90285) | `cards.invoice.reimburse.updateInvoiceStatus()` | `POST /cgi-bin/card/invoice/reimburse/updateinvoicestatus` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [批量更新发票状态](https://developer.work.weixin.qq.com/document/path/90286) | `cards.invoice.reimburse.updateStatusBatch()` | `POST /cgi-bin/card/invoice/reimburse/updatestatusbatch` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取对外收款记录](https://developer.work.weixin.qq.com/document/path/93667) | `externalPay.getBillList()` | `POST /cgi-bin/externalpay/get_bill_list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取资金流水](https://developer.work.weixin.qq.com/document/path/98100) | `externalPay.getFundFlow()` | `POST /cgi-bin/externalpay/get_fund_flow` | WeCom、DownstreamClient | 存档匹配 |
| [获取收款项目的商户单号](https://developer.work.weixin.qq.com/document/path/95944) | `externalPay.getPaymentInfo()` | `POST /cgi-bin/externalpay/get_payment_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询商户号详情](https://developer.work.weixin.qq.com/document/path/93666) | `externalPay.getMerchant()` | `POST /cgi-bin/externalpay/getmerchant` | WeCom、DownstreamClient | 存档匹配 |
| [设置商户号使用范围](https://developer.work.weixin.qq.com/document/path/93666) | `externalPay.setMchUseScope()` | `POST /cgi-bin/externalpay/set_mch_use_scope` | WeCom、DownstreamClient | 存档匹配 |
| [激活账号](https://developer.work.weixin.qq.com/document/path/95553) | `licenses.activeAccount()` | `POST /cgi-bin/license/active_account` | ProviderClient | 存档匹配 |
| [指定账号类型激活](https://developer.work.weixin.qq.com/document/path/95553) | `licenses.activeAccountByType()` | `POST /cgi-bin/license/active_account_by_type` | ProviderClient | 存档匹配 |
| [批量激活账号](https://developer.work.weixin.qq.com/document/path/95553) | `licenses.batchActiveAccount()` | `POST /cgi-bin/license/batch_active_account` | ProviderClient | 存档匹配 |
| [批量获取激活码详情](https://developer.work.weixin.qq.com/document/path/95552) | `licenses.batchGetActiveInfoByCode()` | `POST /cgi-bin/license/batch_get_active_info_by_code` | ProviderClient | 存档匹配 |
| [分配激活码给下游/下级企业](https://developer.work.weixin.qq.com/document/path/96059) | `licenses.batchShareActiveCode()` | `POST /cgi-bin/license/batch_share_active_code` | ProviderClient | 存档匹配 |
| [账号继承](https://developer.work.weixin.qq.com/document/path/95673) | `licenses.batchTransferLicense()` | `POST /cgi-bin/license/batch_transfer_license` | ProviderClient | 存档匹配 |
| [取消订单](https://developer.work.weixin.qq.com/document/path/96106) | `licenses.cancelOrder()` | `POST /cgi-bin/license/cancel_order` | ProviderClient | 存档匹配 |
| [下单购买账号](https://developer.work.weixin.qq.com/document/path/95644) | `licenses.createNewOrder()` | `POST /cgi-bin/license/create_new_order` | ProviderClient | 存档匹配 |
| [创建多企业新购任务](https://developer.work.weixin.qq.com/document/path/98892) | `licenses.createNewOrderJob()` | `POST /cgi-bin/license/create_new_order_job` | ProviderClient | 存档匹配 |
| [创建续期任务](https://developer.work.weixin.qq.com/document/path/95646) | `licenses.createRenewOrderJob()` | `POST /cgi-bin/license/create_renew_order_job` | ProviderClient | 存档匹配 |
| [获取激活码详情](https://developer.work.weixin.qq.com/document/path/95552) | `licenses.getActiveInfoByCode()` | `POST /cgi-bin/license/get_active_info_by_code` | ProviderClient | 存档匹配 |
| [获取成员的激活详情](https://developer.work.weixin.qq.com/document/path/95555) | `licenses.getActiveInfoByUser()` | `POST /cgi-bin/license/get_active_info_by_user` | ProviderClient | 存档匹配 |
| [获取应用的接口许可状态](https://developer.work.weixin.qq.com/document/path/95844) | `licenses.getAppLicenseInfo()` | `POST /cgi-bin/license/get_app_license_info` | ProviderClient | 存档匹配 |
| [查询企业的许可自动激活状态](https://developer.work.weixin.qq.com/document/path/95874) | `licenses.getAutoActiveStatus()` | `POST /cgi-bin/license/get_auto_active_status` | ProviderClient | 存档匹配 |
| [获取订单详情](https://developer.work.weixin.qq.com/document/path/95648) | `licenses.getOrder()` | `POST /cgi-bin/license/get_order` | ProviderClient | 存档匹配 |
| [获取多企业订单详情](https://developer.work.weixin.qq.com/document/path/98893) | `licenses.getUnionOrder()` | `POST /cgi-bin/license/get_union_order` | ProviderClient | 存档匹配 |
| [获取企业的账号列表](https://developer.work.weixin.qq.com/document/path/95544) | `licenses.listActivedAccount()` | `POST /cgi-bin/license/list_actived_account` | ProviderClient | 存档匹配 |
| [获取订单列表](https://developer.work.weixin.qq.com/document/path/95647) | `licenses.listOrder()` | `POST /cgi-bin/license/list_order` | ProviderClient | 存档匹配 |
| [获取订单中的账号列表](https://developer.work.weixin.qq.com/document/path/95649) | `licenses.listOrderAccount()` | `POST /cgi-bin/license/list_order_account` | ProviderClient | 存档匹配 |
| [获取多企业新购订单提交结果](https://developer.work.weixin.qq.com/document/path/98892) | `licenses.newOrderJobResult()` | `POST /cgi-bin/license/new_order_job_result` | ProviderClient | 存档匹配 |
| [获取订单支付结果](https://developer.work.weixin.qq.com/document/path/99415) | `licenses.payJobResult()` | `POST /cgi-bin/license/pay_job_result` | ProviderClient | 存档匹配 |
| [设置企业的许可自动激活状态](https://developer.work.weixin.qq.com/document/path/95873) | `licenses.setAutoActiveStatus()` | `POST /cgi-bin/license/set_auto_active_status` | ProviderClient | 存档匹配 |
| [提交多企业新购订单](https://developer.work.weixin.qq.com/document/path/98892) | `licenses.submitNewOrderJob()` | `POST /cgi-bin/license/submit_new_order_job` | ProviderClient | 存档匹配 |
| [提交续期订单](https://developer.work.weixin.qq.com/document/path/95646) | `licenses.submitOrderJob()` | `POST /cgi-bin/license/submit_order_job` | ProviderClient | 存档匹配 |
| [提交余额支付订单任务](https://developer.work.weixin.qq.com/document/path/99415) | `licenses.submitPayJob()` | `POST /cgi-bin/license/submit_pay_job` | ProviderClient | 存档匹配 |
| [民生优惠条件查询](https://developer.work.weixin.qq.com/document/path/96515) | `licenses.supportPolicyQuery()` | `POST /cgi-bin/license/support_policy_query` | ProviderClient | 存档匹配 |
| [提交创建对外收款账户的申请单](https://developer.work.weixin.qq.com/document/path/98973) | `miniAppPay.applyMch()` | `POST /cgi-bin/miniapppay/apply_mch` | WeCom、DownstreamClient | 存档匹配 |
| [关闭订单](https://developer.work.weixin.qq.com/document/path/97324) | `miniAppPay.closeOrder()` | `POST /cgi-bin/miniapppay/close_order` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [小程序下单](https://developer.work.weixin.qq.com/document/path/97322) | `miniAppPay.createOrder()` | `POST /cgi-bin/miniapppay/create_order` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询申请单状态](https://developer.work.weixin.qq.com/document/path/98974) | `miniAppPay.getApplymentStatus()` | `POST /cgi-bin/miniapppay/get_applyment_status` | WeCom、DownstreamClient | 存档匹配 |
| [交易账单申请](https://developer.work.weixin.qq.com/document/path/98115) | `miniAppPay.getBill()` | `POST /cgi-bin/miniapppay/get_bill` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询订单](https://developer.work.weixin.qq.com/document/path/97323) | `miniAppPay.getOrder()` | `POST /cgi-bin/miniapppay/get_order` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询退款](https://developer.work.weixin.qq.com/document/path/97352) | `miniAppPay.getRefundDetail()` | `POST /cgi-bin/miniapppay/get_refund_detail` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取支付签名](https://developer.work.weixin.qq.com/document/path/98130) | `miniAppPay.getSign()` | `POST /cgi-bin/miniapppay/get_sign` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [申请退款](https://developer.work.weixin.qq.com/document/path/97333) | `miniAppPay.refund()` | `POST /cgi-bin/miniapppay/refund` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [提交图片](https://developer.work.weixin.qq.com/document/path/98972) | `miniAppPay.uploadImage()` | `POST /cgi-bin/miniapppay/upload_image` | WeCom、DownstreamClient | 存档匹配 |
| [取消收款订单](https://developer.work.weixin.qq.com/document/path/98046) | `payTool.closeOrder()` | `POST /cgi-bin/paytool/close_order` | ProviderClient | 存档匹配 |
| [获取发票列表](https://developer.work.weixin.qq.com/document/path/99436) | `payTool.getInvoiceList()` | `POST /cgi-bin/paytool/get_invoice_list` | ProviderClient | 存档匹配 |
| [获取收款订单详情](https://developer.work.weixin.qq.com/document/path/98054) | `payTool.getOrderDetail()` | `POST /cgi-bin/paytool/get_order_detail` | ProviderClient | 存档匹配 |
| [获取收款订单列表](https://developer.work.weixin.qq.com/document/path/98053) | `payTool.getOrderList()` | `POST /cgi-bin/paytool/get_order_list` | ProviderClient | 存档匹配 |
| [标记开票状态](https://developer.work.weixin.qq.com/document/path/99437) | `payTool.markInvoiceStatus()` | `POST /cgi-bin/paytool/mark_invoice_status` | ProviderClient | 存档匹配 |
| [创建收款订单](https://developer.work.weixin.qq.com/document/path/98045) | `payTool.openOrder()` | `POST /cgi-bin/paytool/open_order` | ProviderClient | 存档匹配 |

## B9

| 操作 | 方法 | 接口 | 身份 | 依据 |
| --- | --- | --- | --- | --- |
| [写入门禁通行规则](https://developer.work.weixin.qq.com/document/path/96031) | `deviceData.addAccessControlRule()` | `POST /cgi-bin/devicedata/add_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除门禁通行规则](https://developer.work.weixin.qq.com/document/path/96227) | `deviceData.delAccessControlRule()` | `POST /cgi-bin/devicedata/del_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取门禁通行原始数据](https://developer.work.weixin.qq.com/document/path/96029) | `deviceData.getAccessControlData()` | `POST /cgi-bin/devicedata/get_accesscontrol_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [读取门禁通行规则](https://developer.work.weixin.qq.com/document/path/96030) | `deviceData.getAccessControlRule()` | `POST /cgi-bin/devicedata/get_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取硬件授权结果](https://developer.work.weixin.qq.com/document/path/96097) | `deviceData.getAuthInfo()` | `POST /cgi-bin/devicedata/get_auth_info` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取考勤打卡原始数据](https://developer.work.weixin.qq.com/document/path/96027) | `deviceData.getCheckInData()` | `POST /cgi-bin/devicedata/get_checkin_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取温度检测原始数据](https://developer.work.weixin.qq.com/document/path/96028) | `deviceData.getTemperatureData()` | `POST /cgi-bin/devicedata/get_temperature_data` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [修改门禁通行规则](https://developer.work.weixin.qq.com/document/path/96221) | `deviceData.modAccessControlRule()` | `POST /cgi-bin/devicedata/mod_accesscontrol_rule` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取设备自定义参数](https://developer.work.weixin.qq.com/document/path/92739) | `hardwareData.getDeviceFeature()` | `POST /cgi-bin/hardware/get_device_feature` | ProviderClient | 参考契约 |
| [获取设备打卡数据](https://developer.work.weixin.qq.com/document/path/94126) | `hardwareData.getHardwareCheckInData()` | `POST /cgi-bin/hardware/get_hardware_checkin_data` | WeCom、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取管理端操作日志](https://developer.work.weixin.qq.com/document/path/100179) | `security.adminOperLog.list()` | `POST /cgi-bin/security/admin_oper_log/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询成员的文件操作记录](https://developer.work.weixin.qq.com/document/path/98079) | `security.getFileOperRecord()` | `POST /cgi-bin/security/get_file_oper_record` | WeCom、DownstreamClient | 存档匹配 |
| [查询成员的截屏及录屏操作记录](https://developer.work.weixin.qq.com/document/path/100128) | `security.getScreenOperRecord()` | `POST /cgi-bin/security/get_screen_oper_record` | WeCom、DownstreamClient | 存档匹配 |
| [获取企业微信域名IP信息](https://developer.work.weixin.qq.com/document/path/100079) | `security.getServerDomainIp()` | `GET /cgi-bin/security/get_server_domain_ip` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员操作记录](https://developer.work.weixin.qq.com/document/path/100178) | `security.memberOperLog.list()` | `POST /cgi-bin/security/member_oper_log/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [确认为可信设备](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.approve()` | `POST /cgi-bin/security/trustdevice/approve` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [删除设备信息](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.delete()` | `POST /cgi-bin/security/trustdevice/delete` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取成员使用设备](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.getByUser()` | `POST /cgi-bin/security/trustdevice/get_by_user` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [导入可信企业设备](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.import()` | `POST /cgi-bin/security/trustdevice/import` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [获取设备信息](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.list()` | `POST /cgi-bin/security/trustdevice/list` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [驳回可信设备申请](https://developer.work.weixin.qq.com/document/path/98920) | `security.trustDevice.reject()` | `POST /cgi-bin/security/trustdevice/reject` | WeCom、CustomizedClient、AuthorizedClient、DownstreamClient | 存档匹配 |
| [查询分配高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99503) | `security.vip.batchAddJobResult()` | `POST /cgi-bin/security/vip/batch_add_job_result` | WeCom、DownstreamClient | 存档匹配 |
| [查询取消高级功能账号结果](https://developer.work.weixin.qq.com/document/path/99505) | `security.vip.batchDelJobResult()` | `POST /cgi-bin/security/vip/batch_del_job_result` | WeCom、DownstreamClient | 存档匹配 |
| [获取高级功能账号列表](https://developer.work.weixin.qq.com/document/path/99506) | `security.vip.list()` | `POST /cgi-bin/security/vip/list` | WeCom、DownstreamClient | 存档匹配 |
| [分配高级功能账号](https://developer.work.weixin.qq.com/document/path/99503) | `security.vip.submitBatchAddJob()` | `POST /cgi-bin/security/vip/submit_batch_add_job` | WeCom、DownstreamClient | 存档匹配 |
| [取消高级功能账号](https://developer.work.weixin.qq.com/document/path/99505) | `security.vip.submitBatchDelJob()` | `POST /cgi-bin/security/vip/submit_batch_del_job` | WeCom、DownstreamClient | 存档匹配 |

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
