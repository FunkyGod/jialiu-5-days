# 甲流 5 天闯关 · 科普小游戏

竖屏 H5 科普小游戏：扮演得了甲流的小甲，用 5 天时间做对用药与照护选择——正确用药、照顾身体、赶走病毒。三章式 5 天病程、5 道选择题（题库 10 道随机抽取 + 选项打乱）、5 个互动小实验、5 张知识卡、结算 1–3 星与成绩海报。

- **在线试玩**：https://jialiu.funkygod.vip
- **TapTap Play 社区版**：https://play.taptap.com/p/48cvyx-jialiu-5-days
- **技术**：纯 HTML / CSS / JS，零依赖、零外部请求、无账号/支付/广告 SDK，可离线运行；音效为 WebAudio 合成（可关闭）；23 张原创彩色颜料风原图（`assets/art/`）。
- **发布记录与各平台适配**：见 `RELEASE.md` 与 `docs/PUBLISHING.md`。

> 本游戏为科普内容，不替代医生诊断和处方。用药请遵医嘱或按说明书。

## 运行

直接用浏览器打开 `index.html`（或 `dist/甲流5天闯关-单文件版.html`）。手机竖屏 320×568 / 360×640 / 390×844 已适配，电脑端居中显示。

## 目录

- `index.html`、`css/style.css`、`js/data.js`、`js/art-config.js`、`js/engine.js`：网页源码
- `assets/art/`：23 张原图（`manifest.md` 为清单）
- `dist/`：各平台适配包（`douyin/`、`taptap-play/` 等）与单文件版、完整包 zip
- `docs/screenshots/`：390×844 实机截图
- `tools/build-pages.mjs`：Cloudflare Pages 构建脚本（复制站点到 `dist/pages/`）
- `RELEASE.md`：发布说明与发布记录表
