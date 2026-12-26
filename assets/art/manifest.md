# 《甲流 5 天闯关》彩色颜料插画

[查看全套预览](preview.png) · 23 张游戏用 PNG，均保留透明通道与四周留白。角色、封面、道具及图标可直接叠放在奶油色页面上。实验图带浅色纸纹和透明圆角。

| 文件 | 尺寸（像素） | 画面与用途 | 对应位置 |
| --- | --- | --- | --- |
| [hero-sick.png](hero-sick.png) | 1024×1024 | 贴退热贴、出汗、抱着星星打哆嗦 | 第 1、2 天开场和选择题 |
| [hero-ok.png](hero-ok.png) | 1024×1024 | 捧杯微笑，眼神略带倦意 | 第 3、4 天及普通结局 |
| [hero-worried.png](hero-worried.png) | 1024×1024 | 皱眉托腮，汗珠和问号 | 犹豫或选择反馈备用 |
| [hero-happy.png](hero-happy.png) | 1024×1024 | 举手跳起，星星点缀 | 第 5 天和康复结局 |
| [cover.png](cover.png) | 1024×1024 | 发烧的小甲与两只飞翔的病毒，无标题 | 开始页主视觉 |
| [virus.png](virus.png) | 512×512 | 紫色带刺小怪，坏笑露牙 | 第 1、3 天实验 |
| [bacteria.png](bacteria.png) | 512×512 | 绿色杆菌，圆眼睛和弯曲鞭毛 | 第 3 天实验 |
| [capsule.png](capsule.png) | 512×256 | 橙白胶囊，标有“头孢” | 第 3 天实验道具 |
| [icon-temp.png](icon-temp.png) | 256×256 | 体温计 | 状态栏、场景及结局 |
| [icon-energy.png](icon-energy.png) | 256×256 | 闪电 | 体力状态及结局 |
| [icon-virus.png](icon-virus.png) | 256×256 | 简化病毒头像 | 病毒量状态及结局 |
| [icon-clock.png](icon-clock.png) | 256×256 | 时钟 | 第 1 天知识卡 |
| [icon-pill.png](icon-pill.png) | 256×256 | 橙白药丸 | 第 2 天知识卡 |
| [icon-shield.png](icon-shield.png) | 256×256 | 蓝色盾牌 | 第 1 天实验和第 3 天知识卡 |
| [icon-cup.png](icon-cup.png) | 256×256 | 热水杯 | 第 4 天知识卡 |
| [icon-vaccine.png](icon-vaccine.png) | 256×256 | 针筒 | 第 5 天知识卡 |
| [icon-star.png](icon-star.png) | 256×256 | 金色星星 | 知识卡解锁及结局评分 |
| [icon-warn.png](icon-warn.png) | 256×256 | 感叹号三角牌 | 结局提醒 |
| [icon-arrow.png](icon-arrow.png) | 256×256 | 向右箭头 | 知识卡列表入口 |
| [icon-restart.png](icon-restart.png) | 256×256 | 环形箭头 | 顶部重玩按钮 |
| [scene-window48.png](scene-window48.png) | 1024×768 | 时间轴、带纤毛的细胞、病毒增多与盾牌阻挡 | 第 1 天 window48 |
| [scene-ingredient.png](scene-ingredient.png) | 1024×768 | 两个示意药盒和放大镜，标出共同成分“对乙酰氨基酚” | 第 2 天 ingredient |
| [scene-antibiotic.png](scene-antibiotic.png) | 1024×768 | 上下对比胶囊弹回和细菌晕眩 | 第 3 天 antibiotic |

## 绘制与复用

本套为项目原创的数字绘画。用 JavaScript 编写角色轮廓、表情、动作、道具和场景构图，以深墨蓝为基准色，用程序画笔模拟水粉叠色、彩铅排线、纸张颗粒与不规则墨线。没有使用外部角色、照片或商品包装素材。中文采用本机微软雅黑粗体栅格化，未附字体文件。

| 附件 | 用途 |
| --- | --- |
| [preview.png](preview.png) · 1280×1230 | 奶油底总览，仅供审图 |
| [source/paint.cjs](source/paint.cjs) | 造型、配色、文字与导出程序 |
| [source/gouache.cjs](source/gouache.cjs) | 水粉笔触、叠色、纸纹和墨线生成程序 |

导出环境为 Node.js 22、`@resvg/resvg-js` 2.6.2 和 `pngjs` 7.0.0。用上述依赖及 Windows 字体 `msyhbd.ttc` 执行 `node assets/art/source/paint.cjs` 会重新生成并覆盖整套 PNG。游戏直接加载 PNG，无需这些工具。

成分图与抗生素图已展示答案，适合在操作反馈或复盘时显示。封面已包含两只病毒。星星本身带颜色，未获得的星星可用 CSS 灰度和透明度区分。预览和源码无需随游戏加载。
