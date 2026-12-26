/* 原图配置：团队美术「彩色颜料画风」原图（23 张，见 assets/art/manifest.md）。
 * 每一项都带有内置 2D 卡通 SVG 兜底：把对应项留空/删掉即可退回占位图。
 */
window.GAME_ART = {
  // 开始页主视觉（发烧的小甲 + 两只飞翔的病毒）
  cover: 'assets/art/cover.png',

  // 主角「小甲」四种表情
  hero: {
    sick: 'assets/art/hero-sick.png',
    ok: 'assets/art/hero-ok.png',
    worried: 'assets/art/hero-worried.png',
    happy: 'assets/art/hero-happy.png'
  },

  // 拟人化角色 / 道具
  virus: 'assets/art/virus.png',
  bacteria: 'assets/art/bacteria.png',
  capsule: 'assets/art/capsule.png',

  // 小实验复盘插画（含答案，仅在实验完成/结论阶段显示）
  scenes: {
    window48: 'assets/art/scene-window48.png',
    ingredient: 'assets/art/scene-ingredient.png',
    antibiotic: 'assets/art/scene-antibiotic.png'
  },

  // 小图标（key 与 engine.js 中 icon() 名称一致）
  icons: {
    temp: 'assets/art/icon-temp.png',
    energy: 'assets/art/icon-energy.png',
    virus: 'assets/art/icon-virus.png',
    clock: 'assets/art/icon-clock.png',
    pill: 'assets/art/icon-pill.png',
    shield: 'assets/art/icon-shield.png',
    cup: 'assets/art/icon-cup.png',
    vaccine: 'assets/art/icon-vaccine.png',
    star: 'assets/art/icon-star.png',
    warn: 'assets/art/icon-warn.png',
    arrow: 'assets/art/icon-arrow.png',
    restart: 'assets/art/icon-restart.png'
  }
};
