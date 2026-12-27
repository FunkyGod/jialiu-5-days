# 《甲流 5 天闯关》发布说明（给发布助理）

> 本文件由游戏开发任务维护，供发布与平台适配时参考；每完成一个平台的发布请把结果追加到文末「发布记录」。

## 一、基本信息

- **游戏名**：甲流 5 天闯关（副标题：我的免疫保卫战 · 科普小游戏）
- **类型**：竖屏 H5 科普小游戏（2D 卡通 UI + 彩色颜料/水粉手绘风格原创原图，23 张）
- **一局时长**：约 4–6 分钟。5 天病程，每天 1 道四选一选择题（题库共 10 道，每天随机抽 + 选项随机打乱）、共 5 个互动小实验（48 小时黄金窗口预测验证、复方感冒药照妖镜、头孢出击、恢复期照护清单、出门前防护盾）、5 张知识卡、结算（1–3 星 + 错题复盘 + 成绩海报 + 重玩）。
- **技术**：纯 HTML/CSS/JS，**零依赖、零外部网络请求、无账号/支付/广告 SDK、无外部字体与音频文件**（音效为 WebAudio 合成，可关闭），可离线运行。单文件版约 1.5 MB。
- **作者/主体名**：待确认（可用「甲流闯关小组」或用户指定名称；上线前先和用户确认一次）。
- **用户授权**：用户已明确授予发布助理**全权处理游戏发布**：在**各个常用、用户可见的平台**上确保发布成功（能适配的就单独适配，不要因适配麻烦跳过）；需要时可在本项目内单独改造（建议放 `dist/<平台名>/`），保持主版本可用。发布助理拥有本机电脑操作权限，可直接操作电脑上的文件、命令行、浏览器/后台完成发布；遇到阻塞点（扫码登录、实名、资质、人工审核等需要用户本人操作）时，请及时通知用户（通过 `send_to_session` 发回本任务并说明需要用户做什么），同时继续推进其他平台。

## 二、文件清单（D:/Code/game_jialiu）

| 路径 | 说明 |
| --- | --- |
| `index.html` | 网页入口 |
| `css/style.css` | 样式与动效 |
| `js/data.js` | 关卡、题目、科普文案、就医警示 |
| `js/engine.js` | 流程、数值、SVG 兜底、Canvas 成绩海报、WebAudio 音效 |
| `js/art-config.js` | 原图路径配置（单文件版被内联为 data URI） |
| `assets/art/*.png` | 23 张原创彩色颜料风原图（`manifest.md` 为清单；`preview.png` 仅审图，不必随包发布；`source/` 为绘制源码，不必随包发布） |
| `dist/甲流5天闯关-单文件版.html` | 单文件离线版（图片/代码全部内嵌，可直接分发） |
| `dist/甲流5天闯关-完整包.zip` | 完整运行包（含 index/css/js/assets） |
| `RELEASE.md` | 本文件：发布说明 + 发布记录 |

## 三、适配与发布要点

1. **建议输出结构**：每个平台单独放 `dist/<平台名>/`（例如 `dist/douyin/`、`dist/bilibili-toy/`、`dist/xiaohongshu/`），保留根目录主版本不动。
2. **已知可用工具/技能（本机）**：
   - 抖音：`douyin-game-publisher` 插件 / `douyin-interact-bridge-skill`（H5/Canvas 互动内容转换、校验、预览、ZIP、上传投稿，CLI：douyin-interact-bridge-cli）
   - B 站 Toy：`bilibili-toy-publisher` 插件（HTML 游戏/zip/构建产物发布到 B 站 Toy、预览、提交审核、更新）
   - 小红书小工具：`redapp-cli` 技能 + `minitool-zip-builder` 技能（离线 zip，按 minitool 规范校验打包后用 redapp 上传/预览/送审）
   - TapTap：`taptap-cli` / `taptap-play` 插件（按平台要求评估是否适合 TapTap Play 或开发者发布）
   - 其他常见 H5/小游戏平台（QQ 小游戏、4399、itch.io 等）：如账号/工具可用则按同样流程发布，不可用如实记录原因。**不含微信小游戏（用户明确排除，无需适配/发布）。**
3. **可能的适配点**（按平台实际要求处理）：
   - 需要打包成 zip / 单文件 HTML / 特定目录结构（如 `game.json`、`project.config.json`、小红书小工具入口要求）
   - 需要封面图、图标、截图、简介：可从 `assets/art/cover.png`、`assets/art/preview.png` 及本地截图产出；截图可用无头 Chrome 在 `C:/Program Files/Google/Chrome/Application/chrome.exe`、playwright-core 位于 `C:/Users/11316/AppData/Local/Temp/jl-test/node_modules`
   - 竖屏适配已按 320×568、360×640、390×844 验证；若平台需要横屏或特定安全区，再单独改 `dist/<平台名>/` 里的副本
   - 平台对保存图片/下载/外部链接/SDK 的限制：分数海报是 Canvas 生成 + 下载/长按保存，不依赖外链；若平台禁用下载，可隐藏「保存海报」按钮或改成提示长按保存
   - 平台对 WebAudio 的限制：首次点击「开始闯关」后才创建音频上下文，符合移动端手势要求；若平台不允许可默认关闭音效
4. **内容合规提示**：
   - 只讲用药原则和药物大类（抗病毒药、抗生素、退热成分、复方感冒药、疫苗），**不写具体剂量**，不出现真实商品包装或厂家商标；每局开头和结尾有“本游戏为科普内容，不替代医生诊断和处方。用药请遵医嘱或按说明书。”
   - 属于健康科普/医疗相关内容，部分平台可能要求医疗健康类资质或补充审核说明；请按平台规则如实申报，必要时在简介/说明中注明“科普演示，不构成医疗建议”。若平台要求删改文案以过审，改动 `js/data.js`（及少量界面文字）后重新构建单文件版；改动前保留一份备份。
   - 无暴力、赌博、付费、社交、UGC 内容。
5. **验证要求**：每完成一个平台的适配包，用无头 Chrome 以手机竖屏（390×844）走一遍「全对」流程确认能正常开始、进入游戏、结算与海报，再提交平台校验/预览/发布。
6. **需要用户操作的情况**：登录扫码、实名认证、资质提交、平台人工审核确认等，属于正常阻塞；请明确回报阻塞点与所需操作，不要绕过平台规则。
7. **回传方式**：进展、完成或阻塞时，用 `send_to_session` 发回派单任务 `dffe8430-5ae3-410f-836c-7b2e270cbe70`（可带 `receipt_status=done/failed/blocked`）；无法回传时直接在当前对话回复，我会来查看。每个平台完成后在下方「发布记录」追加一行。

## 四、发布记录

| 平台 | 状态（已发布/送审中/需用户操作/不适合） | 账号/主体 | 包或链接 | 审核状态 / 备注 | 时间 |
| --- | --- | --- | --- | --- | --- |
| TapTap Play（社区版） | ✅ 已上线 | 闲闲的号（TapTap Play 账号「古妞妞」） | https://play.taptap.com/p/48cvyx-jialiu-5-days （快照 `2f920204975873131346`） | check passed，社区版公开可玩；适配包 `dist/taptap-play/`（图片压缩为 webp/jpg，首屏估算 1.1MB；安全区与存档桥接） | 2026-12-26 11:25 |
| TapTap 开发者平台（taptap-cli） | ✅ 已上线 | 猫咪不吃愚的taptap工作室（developer 588792） | app_id `1212251`，版本 `V-20261226`（version_id `1591236`）；商店页 https://www.taptap.cn/app/1212251 （HTTP 200）；H5 包 `dist/taptap-platform/jialiu-h5.zip`；资料页 https://developer.taptap.cn/v3/588792/app/1212251/store/update | 经历多次素材/文案驳回后逐项修复：宣传图改 v7 原创海报、开发者的话删除引导评论句、实机视频裁切放大为 100% 游戏画面（videoId 6354092）。2026-12-26 16:48 审核通过并自动发布上线（日志 `review_approved` + `published`），当前已上线 | 2026-12-26 16:48 |
| 小红书小工具 | ✅ 已发布 | redapp 账号（thirdAgent） | appId `6b2f36838eb4360015121a59`，v1.0.0；包 `dist/jialiu-xhs-1.0.0.zip` | 预览码已生成并经用户扫码确认；已 `submit --confirm` 送审；2026-12-26 20:00 审核通过并发布（redapp status=2「已发布」，auditStatus=2「审核通过」）；类目 learning_education；已按规范移除下载按钮改为长按保存 | 2026-12-26 20:00 |
| B站 Toy | 已提交资格申请·等待官方审核 | B站账号「猫咪不吃愚」（已实名认证，LV6） | 申请帖：https://www.bilibili.com/opus/1286004068519510024 （Toy开发者小站【资格申请】分区）；发布包 `dist/bilibili-toy/`（预检 0 error/0 warning） | OAuth 回调提示账号不在 Toy CLI 白名单（TOY_AUTH_DENIED）；已按官方指引完成实名核验并在 Toy 开发者小站【资格申请】分区发帖申请（含身份/创意/成品链接三要素），官方审核通过后会私信通知并发放 Toy 发布权限，届时即可 toy_preview→toy_submit 上传提审。2026-12-26 14:33 回查：toy_status 仍未登录（logged_in=false），申请帖暂无回复/评论，资格未下发 | 2026-12-26 12:32 |
| 抖音小站 | ✅ 已投稿·审核中 | 抖音账号（CLI 已登录，v1.3.1） | 任务 `7723425225068776227`，app_id `ttaa4bdcf6356322fc21`，版本 `0.0.2`；作品页 https://creator.douyin.com/doubridge/?task_id=7723425225068776227 ；包 `dist/douyin/.douyin-interact-bridge-cli/douyin-interact-content.zip` | 已将界面迁移为 Canvas 2D（dist/douyin/，含安全区、音效预制 MP3、首屏就绪）；无头自检双 DPR 操作/往返/详情冷启动全部通过；上传处理成功，已通过门户提交投稿（投稿时间 2026-12-26 12:05，公开）；首屏样式校验曾因平台主按钮遮挡作品按钮被拒，修复后通过。2026-12-26 14:33 回查 CLI status：处理成功/已投稿（published=true），无失败原因，审核结果仍需平台侧确认 | 2026-12-26 12:05 |
| GitHub | ✅ 已开源 | FunkyGod | https://github.com/FunkyGod/jialiu-5-days （MIT） | 已去隐私信息，含源码、原图、截图与发布记录 | 2026-12-26 11:31 |
| Cloudflare Pages | ✅ 已部署 | funkygod.vip | https://jialiu.funkygod.vip （项目 jialiu-5-days） | 连接 GitHub main 自动构建（`node tools/build-pages.mjs` → `dist/pages`），自定义域 active | 2026-12-26 11:31 |

> 授权补充（用户 2026-12-26 再次确认）：发布助理全权处理，确保在各常用可见平台发布成功；可在电脑上直接操作（有电脑操作权限）；遇阻塞点及时通知用户。


> 平台范围说明（用户 2026-12-26）：发布平台**不包含微信小游戏**，无需为微信小游戏做适配或发布。

## 五、2026-12-26 15:21（北京时间）发布回查与修复

本次以实时后台结果为准。项目及父目录未找到 AGENTS.md；开始前 git status/diff 为空。主版本未改动，平台素材、回执仅保存在 dist/ 下。

| 平台 | 最新核验结果 | 本次处理与证据 |
| --- | --- | --- |
| 抖音小站 | **已上线** | 创作者中心 https://creator.douyin.com/creator-micro/content/manage 切换“审核状态→已发布”后仍列出《甲流5天闯关》，投稿时间 12:05，5 次播放。以此确认上线，不以 CLI published=true 推断审核通过。对应 task 7723425225068776227 / app_id ttaa4bdcf6356322fc21 / 0.0.2。 |
| TapTap 开发者平台 | **v7 宣传图已回填，第三次提审成功，审核中** | 实时发现二审已驳回，新增“直接使用原生截图，请后期排版”意见。用既有原创角色/实验美术重新制作横版与方形宣传海报，经 Art/Core 生成并核实成品 1920×1080、1440×1440，JPG 均小于 4MB。两图上传并 save-changes，updated_fields 含两图、stale=[]，随后回读 URL 一致。预检 passed、blockers=[]；历史驳回提醒保留，不视为本次通过保证。以稳定幂等键 jl-review-v7-20261226 提审成功，audit_id/version_id=1591236；get-version 回读 V-20261226 reviewing，最新 review_submitted 时间 15:19:13。审核通过后立即上线，Android/iOS 配置正式上线，小游戏广告关闭。未重传 H5 包，未重复提交旧 v5 图。 |
| 小红书小工具 | **1.0.0 审核中，无驳回原因** | redapp 1.0.7/prod/thirdAgent 实时查询 appId 6b2f36838eb4360015121a59，status=1、statusText=审核中、rejectReason 空；没有重复提交。 |
| B站 Toy（共享资格） | **未登录，当前白名单结果待 OAuth 回调确认** | 申请帖 https://www.bilibili.com/opus/1286004068519510024 为 0 评论；官方私信仅 12/24 的资格申请自动指引，无发放通知。本次 toy_login 打开既有“猫咪不吃愚”账号的基础信息授权页，按既有授权执行普通勾选、确认、滚动权限区，但页面仍提示“请先浏览完权限内容”，未进入回调。定位到 Cindy 管理的 Chrome 窗口处于最小化；原生恢复被宿主 USER_INPUT_ACTIVE 拒绝，未争抢前台。toy_status 仍 logged_in=false。**不能将本次未完成授权写成新一次 TOY_AUTH_DENIED**；此前白名单拒绝仅为历史记录。用户暂停鼠标键盘操作并恢复 Cindy 授权窗口后可续接同一登录；授权成功再查资格，有资格即预检→预览→提审。未重复申请、未发私信、未绕白名单。 |
| TapTap Play | **公开 live，check passed** | manage_game status 核对 u-d79mujzrbm / 快照 2f920204975873131346，公开地址 https://play.taptap.com/p/48cvyx-jialiu-5-days HTTP 200。 |
| 自有站 | **可访问** | https://jialiu.funkygod.vip HTTP 200，3777 bytes；本次仅验证可达性，未重做游戏全流程验收。 |

### 本次产物与回执

- 横版：`dist/taptap-platform/materials/banner-1920x1080-v7.jpg`；assetId 1763363；https://img-tc.tapimg.com/market/images/886b785cfe3c6b91e4aff35a8da16b73.jpg
- 方图：`dist/taptap-platform/materials/square-1440x1440-v7.jpg`；assetId 1763409；https://img-tc.tapimg.com/market/images/8b632e8002ed7ac5edd612857f676e64.jpg
- 原始上传、字段变更与审核读回：`dist/taptap-platform/receipts/20261226-v7.json`。dist/ 被 Git 忽略，文件保存在本机，不声称已经提交到远端仓库。
- 两张图为宣传插画，不是游戏截图；保留真实截图字段。确定性尺寸/大小已校验，语义与最终素材审核仍由平台判断。参照[游戏物料要求 5.1–5.2](https://developer.taptap.cn/docs/store/release/publish/material/)与[审核规范 2.7](https://developer.taptap.cn/docs/store/release/publish/agree/)。
- 当前待办：TapTap 与小红书等待审核；B站恢复上述授权流程后查资格。本轮无须重复上传或提审。
- 收尾复核：TapTap 同版仍为 reviewing；B站 `dist/bilibili-toy/` 再预检 errors=[]、warnings=[]，入口3860字节、29文件、总13107859字节。登录回调尚未完成，未上传或提审 Toy。
- 后续运营参考：当前为首次正式上线申请阶段，[首发上线期运营手册](https://developer.taptap.cn/docs/store/operation/events/events-handbook/)介绍首发期间平台资源及社区活动使用方式，不代表已获得推荐资格。

## 六、2026-12-26 15:37（北京时间）TapTap 开发者平台再次驳回并修复重提

- 平台通知《甲流 5 天闯关》未通过审核；`get-version` 回读 V-20261226（version_id `1591236`）`status=rejected`，驳回原因：「您的开发者的话中包含“欢迎在评论区告诉我你的建议，我会继续改进。”，存在引导用户前往评论区进行评价的内容，请删除相关表述后重新提交。」
- 处理：读取 `developer-info` 模块，删除「开发者的话」末尾引导评论的句子，其余内容保留（107 字）；`save-changes` 写入成功（`updated_fields: developer_message`，`stale: []`），回读确认已无「评论区」表述。
- `precheck-review`：`preaudit_status: passed`、`blockers: []`（仅保留历史驳回提醒）。
- 已重新提交审核：`audit_id 1591236`，`status: reviewing`；`get-version` 回读 V-20261226 审核中，最新事件 `review_submitted`。上线方式仍为审核通过后立即上线。宣传图 v7 与 H5 包体未改动、未重传。
- 其他平台无变化：抖音小站已上线；小红书 1.0.0 审核中；B站 Toy 等授权恢复。

## 七、2026-12-26 16:40（北京时间）TapTap 实机视频驳回修复重提 + B站 Toy 授权结果

- **TapTap 开发者平台**：第四次审核驳回，原因「请确保实机视频中游戏真实画面面积占比不低于 80%」。检查原 `gameplay-demo.mp4`（780×1688）发现游戏实际画面仅占左上 390×844，其余为灰色空白（有效面积约 25%）。已用 ffmpeg 裁出 390×844 游戏画面并放大到 780×1688（H.264，25fps，20.96s，3.94MB，全程 100% 游戏画面），生成 `dist/taptap-platform/materials/gameplay-demo-v2.mp4`；`upload-video --scene gameplay_demo_video` 上传得到 videoId `6354092`，`save-changes` 回填 `gameplay_demo_video`（updated_fields 含该字段、stale=[]）并回读确认；`precheck-review` passed、blockers=[]；已重新提交审核（audit_id `1591236`，status `reviewing`），`get-version` 回读 V-20261226 审核中。宣传图 v7、H5 包体未动。
- **B站 Toy**：已在 Cindy 管理的 Chrome 中完整浏览权限内容、勾选协议并点击「确认授权」，成功进入官方 OAuth 回调；回调页显示「TOY CLI 暂无权限 / 当前账号未在 Toy CLI 白名单内 / TOY_AUTH_DENIED」，CLI 不保存本次登录态。`toy_status` 仍 logged_in=false。结论：账号「猫咪不吃愚」尚未通过 Toy CLI 白名单准入，需等官方对资格申请帖（https://www.bilibili.com/opus/1286004068519510024）审核通过并下发权限后再执行 toy_login → toy_preview → toy_submit。当前无需用户重复授权，只需等待平台资格审核结果。
- **小红书小工具**：appId `6b2f36838eb4360015121a59` 仍 status=1 审核中，rejectReason 为空。

## 八、2026-12-26 17:40 回查：TapTap 开发者平台已上线

- `taptap-cli app get-version` 回读 app `1212251` 版本 `V-20261226`（version_id `1591236`）：`status=online`「已上线」；日志 `review_approved` 与 `published` 时间 1798274932（北京时间 16:48:52）。商店页 https://www.taptap.cn/app/1212251 HTTP 200。
- 上线路径回顾：15:37 修复「开发者的话」引导评论句后提审 → 16:40 又因实机视频游戏画面占比不足 80% 被驳回，裁切放大原视频为 780×1688 全程游戏画面（videoId 6354092）并回填重提 → 16:48 审核通过并自动上线。
- 小红书小工具：appId `6b2f36838eb4360015121a59` 仍 status=1「审核中」，rejectReason 为空。
- B站 Toy：16:39 完整完成官方 OAuth 后回调显示 `TOY_AUTH_DENIED`（账号不在 Toy CLI 白名单内），`toy_status` 仍 logged_in=false；等官方资格审核，不重复授权。

## 九、2026-12-26 21:00 回查：小红书小工具已发布

- 小红书小工具：redapp 实时查询 appId `6b2f36838eb4360015121a59` v1.0.0，`status=2`「已发布」，`rejectReason` 为空；history 显示 `auditStatus=2`「审核通过」（通过/发布时间 2026-12-26 20:00:11）。无需重复提审。
- 至此《甲流 5 天闯关》主要平台均已上线/发布：TapTap Play、TapTap 开发者平台（https://www.taptap.cn/app/1212251 ）、Cloudflare Pages、抖音小站、小红书小工具、GitHub。仅 B站 Toy 受账号 Toy CLI 白名单限制（TOY_AUTH_DENIED），等平台资格审核。

## 十、2026-12-27 06:36 回查（B站 Toy 白名单例行核实）

- B站 Toy：`toy_status` 仍 `logged_in=false`（未登录）；申请帖 https://www.bilibili.com/opus/1286004068519510024 评论数 0、无回复，未收到官方私信发放白名单通知；资格仍未通过，未重复授权/未上传提审。
- 小红书小工具：appId `6b2f36838eb4360015121a59` 仍 `status=2`「已发布」，无异常。
- 抖音小站：task `7723425225068776227` 仍处理成功/已投稿，无新增驳回或异常。
- TapTap 开发者平台商店页 https://www.taptap.cn/app/1212251 HTTP 200；其余平台无变化。

## 十一、2026-12-27 12:36 回查（B站 Toy 白名单，申请约 24 小时）

- B站 Toy：`toy_status` 仍 `logged_in=false`；申请帖 https://www.bilibili.com/opus/1286004068519510024 评论数 0、无回复，未见官方私信发放白名单通知；资格仍未通过，未重复授权/未上传提审。
- 小红书小工具：appId `6b2f36838eb4360015121a59` 仍 `status=2`「已发布」，无异常。
- 抖音小站：task `7723425225068776227` 仍处理成功/已投稿，无新增驳回或异常。

## 十二、2026-12-27 15:00 回查（B站 Toy 白名单）

- B站 Toy：`toy_status` 仍 `logged_in=false`；资格仍未通过，未重复授权/未上传提审。
- 小红书、抖音均无新增驳回或异常；其余平台无变化。

## 十三、2026-12-27 18:00 回查（B站 Toy 白名单）

- B站 Toy：`toy_status` 仍 `logged_in=false`；资格仍未通过，未重复授权/未上传提审。
- 小红书、抖音均无新增驳回或异常；其余平台无变化。
