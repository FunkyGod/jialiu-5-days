/* 甲流 5 天闯关 —— 游戏引擎（零依赖）
 * 负责：屏幕切换、关卡流程、数值、2D 卡通 SVG 绘制、小实验互动
 */
(function () {
  'use strict';

  var DATA = window.GAME_DATA;
  var ART = window.GAME_ART || {};
  var INK = '#2E2A4A';
  var LIMITS = { temp: [36.2, 39.8], energy: [0, 100], virus: [0, 100] };

  /* ============================================================
   *  SVG 图标
   * ============================================================ */
  var ICONS = {
    temp: '<path d="M12 3a2.5 2.5 0 0 0-2.5 2.5v7.2a4.5 4.5 0 1 0 5 0V5.5A2.5 2.5 0 0 0 12 3Z" fill="#FF6B6B" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><path d="M12 8v6" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>',
    energy: '<path d="M13 2 5 13h5l-1 9 8-11h-5l1-9Z" fill="#FFD93D" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>',
    virus: '<g stroke="' + INK + '" stroke-width="1.8"><circle cx="12" cy="4" r="2" fill="#B388FF"/><circle cx="12" cy="20" r="2" fill="#B388FF"/><circle cx="4" cy="12" r="2" fill="#B388FF"/><circle cx="20" cy="12" r="2" fill="#B388FF"/><circle cx="6.4" cy="6.4" r="2" fill="#B388FF"/><circle cx="17.6" cy="6.4" r="2" fill="#B388FF"/><circle cx="6.4" cy="17.6" r="2" fill="#B388FF"/><circle cx="17.6" cy="17.6" r="2" fill="#B388FF"/><circle cx="12" cy="12" r="5.5" fill="#9B5DE5"/></g><circle cx="10.3" cy="11.3" r="1.4" fill="#fff"/><circle cx="13.7" cy="11.3" r="1.4" fill="#fff"/>',
    clock: '<circle cx="12" cy="12" r="9" fill="#FFE9A8" stroke="' + INK + '" stroke-width="2.2"/><path d="M12 7v5l3.5 2.5" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    pill: '<rect x="3" y="9" width="18" height="8" rx="4" transform="rotate(-45 12 12)" fill="#fff" stroke="' + INK + '" stroke-width="2.2"/><path d="M8.2 8.2l7.6 7.6" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6L12 3Z" fill="#8ED1FC" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M8.5 12.5 11 15l4.5-5" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    cup: '<path d="M6 8h11v7a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8Z" fill="#BFE6FF" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M17 10h1.6a2.6 2.6 0 0 1 0 5.2H17" fill="none" stroke="' + INK + '" stroke-width="2.2"/><path d="M9 3.5c0 1-1 1-1 2s1 1 1 2M12.5 3.5c0 1-1 1-1 2s1 1 1 2" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linecap="round" transform="translate(1 1)"/>',
    vaccine: '<path d="M15.5 3.5 20.5 8.5M17.5 5.5 19 4M16.5 8.5 6 19l-2.5.5.5-2.5L14.5 6.5" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 10l3 3M13.5 4.5l6 6" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" transform="translate(1 1)"/>',
    star: '<path d="M12 2.8l2.8 5.7 6.3.9-4.5 4.4 1 6.2L12 17l-5.6 3 1-6.2L2.9 9.4l6.3-.9L12 2.8Z" fill="currentColor" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>',
    warn: '<path d="M12 3.2 21 19H3L12 3.2Z" fill="#FFD5D5" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 9.5v4.5" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1.4" fill="' + INK + '"/>',
    arrow: '<path d="M9 5l7 7-7 7" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    restart: '<path d="M20 12a8 8 0 1 1-2.3-5.6" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/><path d="M20 3.5V9h-5.5" fill="none" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
    soundOn: '<path d="M4 9h4l5-4v14l-5-4H4V9Z" fill="#FFD93D" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>',
    soundOff: '<path d="M4 9h4l5-4v14l-5-4H4V9Z" fill="#fff" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>'
  };

  function icon(name, cls) {
    if (ART.icons && ART.icons[name]) {
      return '<img class="icon icon-img ' + (cls || '') + '" src="' + ART.icons[name] + '" alt="" draggable="false">';
    }
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ============================================================
   *  轻量音效（WebAudio 合成，无需音频文件）
   * ============================================================ */
  var sfx = (function () {
    var ctx = null;
    var enabled = true;
    try { enabled = localStorage.getItem('jialiu_sound') !== '0'; } catch (e) {}
    function ensure() {
      if (!enabled) return null;
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
        return ctx;
      } catch (e) { return null; }
    }
    function tone(freq, start, dur, type, vol) {
      try {
        var c = ensure();
        if (!c) return;
        var t0 = c.currentTime + start;
        var o = c.createOscillator();
        var g = c.createGain();
        o.type = type || 'sine';
        o.frequency.setValueAtTime(freq, t0);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(vol || 0.06, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(c.destination);
        o.start(t0); o.stop(t0 + dur + 0.03);
      } catch (e) {}
    }
    return {
      get enabled() { return enabled; },
      unlock: function () { ensure(); },
      setEnabled: function (v) {
        enabled = !!v;
        try { localStorage.setItem('jialiu_sound', enabled ? '1' : '0'); } catch (e) {}
        if (enabled) ensure();
      },
      tap: function () { tone(620, 0, 0.06, 'triangle', 0.035); },
      good: function () { tone(660, 0, 0.11, 'triangle', 0.065); tone(880, 0.09, 0.16, 'triangle', 0.065); },
      ok: function () { tone(520, 0, 0.13, 'triangle', 0.055); },
      bad: function () { tone(300, 0, 0.14, 'sawtooth', 0.04); tone(200, 0.11, 0.2, 'sawtooth', 0.04); },
      card: function () { tone(523, 0, 0.1, 'triangle', 0.06); tone(659, 0.09, 0.1, 'triangle', 0.06); tone(784, 0.18, 0.18, 'triangle', 0.06); },
      win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.11, 0.22, 'triangle', 0.06); }); }
    };
  })();

  /* ============================================================
   *  2D 卡通 SVG 角色：小甲
   *  mood: sick | ok | worried | happy
   * ============================================================ */
  function heroSVG(mood) {
    mood = mood || 'ok';
    var face = '';
    var arms = '';

    var downArms =
      '<path d="M74 162 C58 170 52 184 54 196" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M74 162 C58 170 52 184 54 196" fill="none" stroke="#8ED1FC" stroke-width="6.5" stroke-linecap="round"/>' +
      '<circle cx="54" cy="197" r="8" fill="#FFE3C8" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<path d="M146 162 C162 170 168 184 166 196" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M146 162 C162 170 168 184 166 196" fill="none" stroke="#8ED1FC" stroke-width="6.5" stroke-linecap="round"/>' +
      '<circle cx="166" cy="197" r="8" fill="#FFE3C8" stroke="' + INK + '" stroke-width="3.5"/>';

    var upArms =
      '<path d="M76 156 C54 148 42 130 46 112" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M76 156 C54 148 42 130 46 112" fill="none" stroke="#8ED1FC" stroke-width="6.5" stroke-linecap="round"/>' +
      '<circle cx="46" cy="110" r="8" fill="#FFE3C8" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<path d="M144 156 C166 148 178 130 174 112" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linecap="round"/>' +
      '<path d="M144 156 C166 148 178 130 174 112" fill="none" stroke="#8ED1FC" stroke-width="6.5" stroke-linecap="round"/>' +
      '<circle cx="174" cy="110" r="8" fill="#FFE3C8" stroke="' + INK + '" stroke-width="3.5"/>';

    if (mood === 'sick') {
      face =
        '<path d="M80 84 L91 90 L80 96" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M140 84 L129 90 L140 96" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M99 114 q5.5 -5 11 0 t11 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path class="sweat" d="M176 56 C184 68 181 78 175 78 C169 78 167 68 176 56 Z" fill="#8ED1FC" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<rect x="118" y="58" width="36" height="14" rx="7" transform="rotate(7 136 65)" fill="#CFEBFF" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M126 65 h20" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" opacity=".35" transform="rotate(7 136 65)"/>';
      arms = downArms;
    } else if (mood === 'happy') {
      face =
        '<path d="M80 92 Q90 80 100 92" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M120 92 Q130 80 140 92" fill="none" stroke="' + INK + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M94 108 Q110 130 126 108 Z" fill="#F47C7C" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M102 119 Q110 123 118 119" fill="none" stroke="#FFB3B3" stroke-width="4" stroke-linecap="round"/>';
      arms = upArms;
    } else if (mood === 'worried') {
      face =
        '<circle cx="90" cy="90" r="7" fill="' + INK + '"/><circle cx="130" cy="90" r="7" fill="' + INK + '"/>' +
        '<circle cx="87" cy="87" r="2.3" fill="#fff"/><circle cx="127" cy="87" r="2.3" fill="#fff"/>' +
        '<path d="M78 76 L98 80 M142 76 L122 80" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M99 116 q5.5 4 11 0 t11 0" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
      arms = downArms;
    } else {
      face =
        '<circle cx="90" cy="90" r="7" fill="' + INK + '"/><circle cx="130" cy="90" r="7" fill="' + INK + '"/>' +
        '<circle cx="87" cy="87" r="2.3" fill="#fff"/><circle cx="127" cy="87" r="2.3" fill="#fff"/>' +
        '<path d="M100 112 Q110 121 120 112" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
      arms = downArms;
    }

    var sparkles = '';
    if (mood === 'happy') {
      sparkles =
        '<g fill="#FFD93D" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round">' +
        '<path d="M28 40 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4 z"/>' +
        '<path d="M194 62 l3 6 6 3 -6 3 -3 6 -3 -6 -6 -3 6 -3 z"/>' +
        '</g>';
    }

    return (
      '<svg class="hero-svg mood-' + mood + '" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<ellipse cx="110" cy="205" rx="62" ry="9" fill="rgba(46,42,74,.10)"/>' +
        arms +
        /* 睡衣身体 */
        '<path d="M66 198 C62 162 78 142 110 142 C142 142 158 162 154 198 Z" fill="#8ED1FC" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M96 143 L110 156 L124 143" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="110" cy="172" r="3.6" fill="' + INK + '"/><circle cx="110" cy="186" r="3.6" fill="' + INK + '"/>' +
        '<circle cx="84" cy="188" r="4" fill="#FFD93D" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="136" cy="188" r="4" fill="#FFD93D" stroke="' + INK + '" stroke-width="2.4"/>' +
        /* 耳朵 */
        '<circle cx="58" cy="94" r="10" fill="#FFE3C8" stroke="' + INK + '" stroke-width="4"/>' +
        '<circle cx="162" cy="94" r="10" fill="#FFE3C8" stroke="' + INK + '" stroke-width="4"/>' +
        /* 头 */
        '<circle cx="110" cy="88" r="52" fill="#FFE3C8" stroke="' + INK + '" stroke-width="4"/>' +
        /* 头发 */
        '<path d="M60 80 C56 40 84 22 110 22 C142 22 166 44 160 82 C150 64 132 54 110 54 C88 54 70 62 60 80 Z" fill="#5B4636" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M104 24 C102 12 116 10 118 20" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        /* 腮红 */
        '<ellipse cx="76" cy="106" rx="9" ry="6" fill="#FF9EB5" opacity=".7"/>' +
        '<ellipse cx="144" cy="106" rx="9" ry="6" fill="#FF9EB5" opacity=".7"/>' +
        face +
        sparkles +
      '</svg>'
    );
  }

  /* ============================================================
   *  2D 卡通：病毒 / 细菌 / 头孢胶囊
   * ============================================================ */
  function virusSVG(cls) {
    var spikes = '';
    for (var i = 0; i < 8; i++) {
      var a = (i * 45) * Math.PI / 180;
      var x = (50 + 39 * Math.cos(a)).toFixed(1);
      var y = (50 + 39 * Math.sin(a)).toFixed(1);
      spikes += '<circle cx="' + x + '" cy="' + y + '" r="7.5" fill="#B388FF" stroke="' + INK + '" stroke-width="3"/>';
    }
    return (
      '<svg class="virus-svg ' + (cls || '') + '" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        spikes +
        '<circle cx="50" cy="50" r="32" fill="#9B5DE5" stroke="' + INK + '" stroke-width="3.5"/>' +
        '<path d="M34 42 L46 47" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M66 42 L54 47" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="40" cy="54" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="60" cy="54" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="41" cy="55" r="2.3" fill="' + INK + '"/><circle cx="59" cy="55" r="2.3" fill="' + INK + '"/>' +
        '<path d="M40 68 Q50 76 60 68" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
        '<path d="M45 71 l2 -6 3 6 z" fill="#fff" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M52 71 l2 -6 3 6 z" fill="#fff" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  function bacteriaSVG(cls) {
    return (
      '<svg class="bacteria-svg ' + (cls || '') + '" viewBox="0 0 120 84" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<path d="M20 42 q-6 -12 -14 -8 M22 56 q-8 12 -14 6 M100 42 q6 -12 14 -8 M98 56 q8 12 14 6" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="18" y="16" width="84" height="52" rx="26" fill="#7BD389" stroke="' + INK + '" stroke-width="4"/>' +
        '<circle cx="46" cy="38" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="74" cy="38" r="6" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<circle cx="47" cy="39" r="2.3" fill="' + INK + '"/><circle cx="73" cy="39" r="2.3" fill="' + INK + '"/>' +
        '<path d="M50 54 Q60 62 70 54" fill="none" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' +
        '<circle cx="30" cy="50" r="4" fill="#B7F0C0"/><circle cx="90" cy="32" r="4" fill="#B7F0C0"/>' +
      '</svg>'
    );
  }

  function capsuleSVG() {
    return (
      '<svg viewBox="0 0 110 54" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        '<rect x="8" y="10" width="94" height="34" rx="17" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M60 10 h25 a17 17 0 0 1 0 34 H60 Z" fill="#FF8A65" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M20 22 q6 -5 12 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<text x="20" y="37" font-size="12" font-weight="900" fill="' + INK + '" font-family="sans-serif">头孢</text>' +
      '</svg>'
    );
  }

  /* ---------- 原图优先，SVG 兑底 ---------- */
  function artHero(mood) {
    var src = ART.hero && ART.hero[mood || 'ok'];
    if (src) return '<img class="hero-svg hero-img" src="' + src + '" alt="小甲" draggable="false">';
    return heroSVG(mood);
  }
  function artVirus(cls) {
    if (ART.virus) return '<img class="virus-svg virus-img ' + (cls || '') + '" src="' + ART.virus + '" alt="甲流病毒" draggable="false">';
    return virusSVG(cls);
  }
  function artBacteria(cls) {
    if (ART.bacteria) return '<img class="bacteria-svg bacteria-img ' + (cls || '') + '" src="' + ART.bacteria + '" alt="细菌" draggable="false">';
    return bacteriaSVG(cls);
  }
  function artCapsule() {
    if (ART.capsule) return '<img class="capsule-img" src="' + ART.capsule + '" alt="头孢胶囊" draggable="false">';
    return capsuleSVG();
  }
  function sceneIllu(key) {
    var src = ART.scenes && ART.scenes[key];
    return src ? '<img class="scene-illu" src="' + src + '" alt="" draggable="false">' : '';
  }

  /* ============================================================
   *  DOM 工具
   * ============================================================ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var stageEl, actionBarEl, endEl, gameEl, startEl;

  /* ============================================================
   *  状态
   * ============================================================ */
  var state;

  function calcMaxScore() {
    return DATA.days.reduce(function (sum, d) {
      return sum + d.scenes.filter(function (s) { return s.type === 'choice'; }).reduce(function (s2, sc) {
        return s2 + Math.max.apply(null, sc.options.map(function (o) { return o.score; }));
      }, 0);
    }, 0);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function newState() {
    return {
      dayIndex: 0,
      step: -1,          // -1 天数开场；0..n-1 场景；n 知识卡
      stats: {
        temp: DATA.initialStats.temp,
        energy: DATA.initialStats.energy,
        virus: DATA.initialStats.virus
      },
      score: 0,
      maxScore: calcMaxScore(),
      cards: [],
      entered: {},
      finished: false,
      plan: [],          // 本局实际使用的关卡（选项随机、每日选一道题）
      orders: {},        // 每道选择题的打乱顺序
      log: []            // 选择题记录（用于错题复盘）
    };
  }

  function buildPlan() {
    return DATA.days.map(function (day) {
      return {
        day: day.day,
        title: day.title,
        intro: day.intro,
        card: day.card,
        scenes: day.scenes.map(function (sc) {
          if (sc.type !== 'choice') return sc;
          var pool = [sc].concat(day.altChoices || []);
          return pool[Math.floor(Math.random() * pool.length)];
        })
      };
    });
  }

  function applyDelta(delta) {
    if (!delta) return;
    ['temp', 'energy', 'virus'].forEach(function (k) {
      if (typeof delta[k] === 'number' && delta[k] !== 0) {
        var lim = LIMITS[k];
        var v = state.stats[k] + delta[k];
        v = Math.min(lim[1], Math.max(lim[0], v));
        state.stats[k] = (k === 'temp') ? Math.round(v * 10) / 10 : Math.round(v);
      }
    });
  }

  /* ============================================================
   *  屏幕与 HUD
   * ============================================================ */
  function showScreen(id) {
    ['screen-start', 'screen-game', 'screen-end'].forEach(function (s) {
      document.getElementById(s).classList.toggle('active', s === id);
    });
  }

  function barTemp(temp) {
    return Math.max(0, Math.min(100, ((temp - 36) / 4) * 100));
  }
  function clampPct(v) { return Math.max(0, Math.min(100, v)); }

  function setStatEl(key, valueText, pct, bump) {
    var valEl = document.getElementById('stat' + key + 'Val');
    var barEl = document.getElementById('stat' + key + 'Bar');
    valEl.textContent = valueText;
    barEl.style.width = clampPct(pct) + '%';
    if (bump) {
      var wrap = document.getElementById('stat' + key.charAt(0).toUpperCase() + key.slice(1));
      wrap.classList.remove('bump');
      void wrap.offsetWidth;
      wrap.classList.add('bump');
    }
  }

  function updateHud(bumpedKeys) {
    bumpedKeys = bumpedKeys || [];
    var idx = Math.min(state.dayIndex, DATA.days.length - 1);
    $('#hudDay').textContent = state.dayIndex >= DATA.days.length ? '已通关' : ('第 ' + (state.dayIndex + 1) + ' 天');
    $('#hudDots').innerHTML = DATA.days.map(function (d, i) {
      var cls = i < state.dayIndex ? 'done' : (i === state.dayIndex ? 'now' : '');
      return '<i class="' + cls + '"></i>';
    }).join('');
    setStatEl('Temp', state.stats.temp.toFixed(1) + '°C', barTemp(state.stats.temp), bumpedKeys.indexOf('temp') >= 0);
    setStatEl('Energy', String(state.stats.energy), state.stats.energy, bumpedKeys.indexOf('energy') >= 0);
    setStatEl('Virus', String(state.stats.virus), state.stats.virus, bumpedKeys.indexOf('virus') >= 0);
  }

  function setAction(opts) {
    if (!opts) {
      actionBarEl.hidden = true;
      actionBarEl.innerHTML = '';
      return;
    }
    actionBarEl.hidden = false;
    actionBarEl.innerHTML = '<button class="btn ' + (opts.cls || 'btn-primary') + '" id="btnAction">' + opts.label + '</button>';
    $('#btnAction').addEventListener('click', opts.onClick);
  }

  function scrollStageBottom(delay) {
    setTimeout(function () {
      if (stageEl) {
        stageEl.scrollTo({ top: stageEl.scrollHeight, behavior: 'smooth' });
      }
    }, delay || 80);
  }

  /* ============================================================
   *  流程
   * ============================================================ */
  function startGame() {
    state = newState();
    state.plan = buildPlan();
    state.plan.forEach(function (d) {
      d.scenes.forEach(function (sc) {
        if (sc.type === 'choice') {
          state.orders[sc.id] = shuffle(sc.options.map(function (_, i) { return i; }));
        }
      });
    });
    showScreen('screen-game');
    renderCurrent();
  }

  function renderCurrent() {
    if (state.dayIndex >= DATA.days.length) { showEnd(); return; }
    var baseDay = DATA.days[state.dayIndex];
    var day = state.plan[state.dayIndex];
    updateHud();
    stageEl.classList.remove('stage-center');
    stageEl.scrollTop = 0;
    if (state.step === -1) { renderIntro(baseDay); return; }
    if (state.step < day.scenes.length) { renderScene(day, day.scenes[state.step]); return; }
    renderCardUnlock(baseDay);
  }

  function nextStep() {
    var day = state.plan[state.dayIndex];
    if (state.step < day.scenes.length) {
      state.step += 1;
    } else {
      state.dayIndex += 1;
      state.step = -1;
    }
    if (state.dayIndex >= DATA.days.length) { showEnd(); return; }
    renderCurrent();
  }

  /* ---------- 天数开场 ---------- */
  function renderIntro(day) {
    if (!state.entered[state.dayIndex]) {
      state.entered[state.dayIndex] = true;
      var d = day.intro.onEnter;
      if (d) {
        applyDelta(d);
        updateHud(Object.keys(d));
      }
    }
    stageEl.classList.add('stage-center');
    stageEl.innerHTML =
      '<div class="day-intro pop-in">' +
        '<div class="day-pill">DAY ' + day.day + '</div>' +
        '<div class="big-art">' + artHero(day.intro.mood || 'ok') + '</div>' +
        '<h1>' + day.title + '</h1>' +
        '<p>' + day.intro.text + '</p>' +
      '</div>';
    setAction({
      label: '开始第 ' + day.day + ' 天',
      onClick: function () { nextStep(); }
    });
  }

  /* ---------- 通用：插画舞台 ---------- */
  function artStage(mood) {
    return (
      '<div class="art-stage">' +
        '<div class="art-chip float">' + icon('temp') + '<b>' + state.stats.temp.toFixed(1) + '°C</b></div>' +
        '<div class="art-virus v1 float2">' + artVirus() + '</div>' +
        artHero(mood) +
      '</div>'
    );
  }

  /* ---------- 场景分发 ---------- */
  function renderScene(day, scene) {
    setAction(null);
    if (scene.type === 'story') { renderStory(scene); return; }
    if (scene.type === 'choice') { renderChoice(scene); return; }
    if (scene.type === 'mini') { renderMini(scene); return; }
  }

  /* ---------- 剧情卡 ---------- */
  function renderStory(scene) {
    stageEl.innerHTML =
      '<div class="scene pop-in">' +
        artStage(scene.mood || 'ok') +
        '<div class="prompt-card story-card">' +
          '<h2 class="story-title">' + scene.title + '</h2>' +
          '<p class="story-body">' + scene.body + '</p>' +
        '</div>' +
      '</div>';
    setAction({ label: '继续', onClick: function () { nextStep(); } });
  }

  /* ---------- 选择关卡 ---------- */
  function deltaChips(delta) {
    if (!delta) return '';
    var meta = {
      temp: { label: '体温', unit: '°C', goodWhenNeg: true },
      energy: { label: '体力', unit: '', goodWhenNeg: false },
      virus: { label: '病毒量', unit: '', goodWhenNeg: true }
    };
    return ['temp', 'energy', 'virus'].filter(function (k) { return delta[k]; }).map(function (k) {
      var v = delta[k];
      var m = meta[k];
      var good = m.goodWhenNeg ? v < 0 : v > 0;
      var sign = v > 0 ? '+' : '-';
      var abs = Math.abs(v).toFixed(k === 'temp' ? 1 : 0);
      return '<span class="delta ' + (good ? 'd-good' : 'd-bad') + '">' + m.label + ' ' + sign + abs + m.unit + '</span>';
    }).join('');
  }

  function renderChoice(scene) {
    var order = state.orders[scene.id] || scene.options.map(function (_, i) { return i; });
    var opts = order.map(function (origIdx) { return scene.options[origIdx]; });
    stageEl.innerHTML =
      '<div class="scene pop-in">' +
        artStage(scene.mood || 'ok') +
        '<div class="prompt-card">' +
          '<p class="situation">' + scene.situation + '</p>' +
          '<h2 class="prompt">' + scene.prompt + '</h2>' +
        '</div>' +
        '<div class="options" id="options">' +
          opts.map(function (o, i) {
            return '<button class="opt" data-i="' + i + '" style="animation-delay:' + (i * 0.05) + 's">' +
              '<span class="opt-letter">' + 'ABCD'.charAt(i) + '</span><span>' + o.label + '</span></button>';
          }).join('') +
        '</div>' +
        '<div id="feedbackSlot"></div>' +
      '</div>';

    var locked = false;
    $$('#options .opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (locked) return;
        locked = true;
        var idx = parseInt(btn.dataset.i, 10);
        var opt = opts[idx];
        var best = scene.options.reduce(function (a, b) { return (b.score > a.score) ? b : a; }, scene.options[0]);
        state.log.push({
          day: state.dayIndex + 1,
          prompt: scene.prompt,
          chosen: opt.label,
          verdict: opt.verdict,
          best: best.label
        });
        $$('#options .opt').forEach(function (b, i) {
          b.style.animation = 'none';
          b.disabled = true;
          if (b.blur) b.blur();
          if (i === idx) { b.classList.add('chosen', opt.verdict); }
          else { b.classList.add('gone'); }
        });
        applyDelta(opt.delta);
        state.score += opt.score;
        updateHud(Object.keys(opt.delta || {}));
        if (opt.verdict === 'good') sfx.good();
        else if (opt.verdict === 'ok') sfx.ok();
        else sfx.bad();
        showFeedback(opt);
      });
    });
  }

  function showFeedback(opt) {
    var slot = $('#feedbackSlot');
    slot.innerHTML =
      '<div class="feedback ' + opt.verdict + ' pop-in">' +
        '<div class="fb-head"><span class="fb-chip ' + opt.verdict + '">' + opt.title + '</span></div>' +
        '<p class="fb-explain">' + opt.explain + '</p>' +
        (deltaChips(opt.delta) ? '<div class="fb-deltas">' + deltaChips(opt.delta) + '</div>' : '') +
      '</div>';
    setAction({ label: '继续', onClick: function () { nextStep(); } });
    setTimeout(function () {
      if (slot && slot.scrollIntoView) slot.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 90);
  }

  /* ---------- 小实验分发 ---------- */
  function renderMini(scene) {
    if (scene.id === 'window48') { renderWindow48(scene); return; }
    if (scene.id === 'ingredient') { renderIngredient(scene); return; }
    if (scene.id === 'antibiotic') { renderAntibiotic(scene); return; }
    if (scene.id === 'recovery') { renderRecovery(scene); return; }
    if (scene.id === 'shield') { renderShield(scene); return; }
  }

  /* ---------- 小实验 1：48 小时黄金窗口（先预测，再验证） ---------- */
  function renderWindow48(scene) {
    var preds = [
      { label: '越早越好，发病 48 小时内', correct: true, fb: '猜对了！发病 48 小时内是抗病毒治疗的黄金窗口。' },
      { label: '等烧到 40°C 再用', correct: false, fb: '不太对哦～等到烧得更高才用药就晚了，病毒已经复制了很多。' },
      { label: '等快好了再用', correct: false, fb: '不太对哦～症状快好时病毒已经扩散过一轮，效果会打折扣。' },
      { label: '什么时候用都一样', correct: false, fb: '不太对哦～抗病毒药讲究“趁早”，拖得越久效果越差。' }
    ];
    var steps = [
      { t: 0, n: 1, state: '刚进入', note: '甲流病毒刚进入呼吸道细胞，数量还很少——这是用药的黄金起点。' },
      { t: 12, n: 8, state: '在复制', note: '病毒在细胞里不断复制，12 小时就能翻好几倍。（数量为示意）' },
      { t: 24, n: 40, state: '变很多', note: '病毒越来越多，免疫系统拉响警报：你开始发烧、浑身酸痛。' },
      { t: 36, n: 180, state: '快扩散', note: '抗病毒药就像堵住病毒出逃的门。拖得越久，病毒越多，效果越打折扣。' },
      { t: 48, n: 0, state: '及时用药', note: '48 小时内开始抗病毒治疗效果最好！但是否需要用药、用什么药，要由医生评估，并遵医嘱完成疗程。' }
    ];

    stageEl.innerHTML =
      '<div class="scene mini-scene pop-in">' +
        '<div class="mini-head">' +
          '<span class="mini-tag">小实验 · 1</span>' +
          '<h2>' + scene.prompt + '</h2>' +
          '<p>' + scene.sub + '</p>' +
        '</div>' +
        '<div class="pred-card" id="m48Pred">' +
          '<div class="pred-q">先猜一猜：抗病毒药什么时候开始用效果最好？</div>' +
          '<div class="pred-opts" id="m48PredOpts">' +
            preds.map(function (p, i) {
              return '<button class="pred-opt" data-i="' + i + '">' + p.label + '</button>';
            }).join('') +
          '</div>' +
          '<div class="pred-result" id="m48PredRes" hidden></div>' +
        '</div>' +
        '<div id="m48LabWrap" hidden>' +
          '<div class="mini-panel">' +
            '<div class="m48-time-row"><span>已经过去</span><b id="m48Time">0 小时</b></div>' +
            '<div class="m48-track"><div class="m48-fill" id="m48Fill"></div></div>' +
            '<div class="m48-labels"><span>0h</span><span>12h</span><span>24h</span><span>36h</span><span>48h</span></div>' +
            '<div class="m48-lab" id="m48Lab">' +
              '<div class="m48-cell">' +
                '<div class="m48-cell-label">呼吸道细胞</div>' +
                '<div class="m48-viruses" id="m48Viruses"></div>' +
              '</div>' +
              '<div class="m48-count">' +
                '<span>病毒数量</span>' +
                '<b id="m48Num">1</b>' +
                '<small id="m48State">刚进入</small>' +
              '</div>' +
            '</div>' +
            '<div class="final-illu" id="m48Final" hidden>' + sceneIllu('window48') + '</div>' +
            '<div class="m48-note" id="m48Note"></div>' +
          '</div>' +
          '<button class="btn btn-yellow mini-btn" id="m48Btn">推进时间 +12 小时</button>' +
        '</div>' +
      '</div>';

    var predLocked = false;
    $$('#m48PredOpts .pred-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (predLocked) return;
        predLocked = true;
        var pi = parseInt(b.dataset.i, 10);
        var p = preds[pi];
        $$('#m48PredOpts .pred-opt').forEach(function (x, i) {
          x.disabled = true;
          if (x.blur) x.blur();
          if (i === pi) { x.classList.add(p.correct ? 'is-right' : 'is-wrong'); }
          else if (preds[i].correct) { x.classList.add('is-right-soft'); }
        });
        var res = $('#m48PredRes');
        res.hidden = false;
        res.className = 'pred-result ' + (p.correct ? 'good' : 'hint');
        res.textContent = p.fb + ' 用下面的时间轴来验证一下：';
        $('#m48LabWrap').hidden = false;
        if (p.correct) sfx.good(); else sfx.ok();
        setTimeout(function () {
          var wrap = $('#m48LabWrap');
          if (wrap && wrap.scrollIntoView) wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      });
    });

    var idx = 0;
    var btn = $('#m48Btn');

    function render() {
      var s = steps[idx];
      var final = (s.t === 48);
      $('#m48Time').textContent = final ? '48 小时 · 黄金窗口' : (s.t + ' 小时');
      $('#m48Fill').style.width = Math.min(100, (s.t / 48) * 100) + '%';
      var numEl = $('#m48Num');
      numEl.textContent = final ? '被拦住' : String(s.n);
      numEl.classList.toggle('long', final);
      $('#m48State').textContent = s.state;
      $('#m48Viruses').innerHTML = final
        ? '<div class="m48-stop">' + icon('shield') + '<span>抗病毒药堵住了病毒出逃的门</span></div>'
        : Array.from({ length: Math.min(12, s.n) }, function (_, i) {
            return '<span class="m48-v" style="animation-delay:' + ((i % 5) * 0.13) + 's">' + artVirus() + '</span>';
          }).join('');
      $('#m48Note').textContent = s.note;

      if (sceneIllu('window48')) {
        $('#m48Lab').hidden = final;
        $('#m48Final').hidden = !final;
      }

      if (idx >= steps.length - 1) {
        btn.hidden = true;
        setAction({ label: '继续', onClick: function () { nextStep(); } });
        sfx.card();
        setTimeout(function () {
          var note = $('#m48Note');
          if (note && note.scrollIntoView) note.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      } else if (idx === steps.length - 2) {
        btn.textContent = '请医生评估，48 小时内开始抗病毒治疗';
      } else {
        btn.textContent = '推进时间 +12 小时';
      }
    }

    btn.addEventListener('click', function () {
      idx = Math.min(idx + 1, steps.length - 1);
      sfx.tap();
      render();
    });
    render();
  }

  /* ---------- 小实验 2：复方感冒药「照妖镜」 ---------- */
  function renderIngredient(scene) {
    var boxA = { name: '复方氨酚烷胺胶囊', tag: '药盒 A', ings: ['对乙酰氨基酚', '马来酸氯苯那敏', '人工牛黄', '咖啡因', '盐酸金刚烷胺'] };
    var boxB = { name: '某复方感冒颗粒', tag: '药盒 B', ings: ['咖啡因', '对乙酰氨基酚', '人工牛黄', '马来酸氯苯那敏'] };

    function chipsHTML(box, key) {
      return box.ings.map(function (ing) {
        return '<button class="chip-ing" data-box="' + key + '" data-ing="' + ing + '">' + ing + '</button>';
      }).join('');
    }

    stageEl.innerHTML =
      '<div class="scene mini-scene pop-in">' +
        '<div class="mini-head">' +
          '<span class="mini-tag">小实验 · 2</span>' +
          '<h2>' + scene.prompt + '</h2>' +
          '<p>' + scene.sub + '</p>' +
        '</div>' +
        '<div class="med-card" id="medA">' +
          '<div class="med-name"><span class="box-tag">' + boxA.tag + '</span>' + boxA.name + '</div>' +
          '<div class="med-sub">示意成分表 · 看包装上的【成分】一栏</div>' +
          '<div class="chips">' + chipsHTML(boxA, 'A') + '</div>' +
        '</div>' +
        '<div class="med-card" id="medB">' +
          '<div class="med-name"><span class="box-tag">' + boxB.tag + '</span>' + boxB.name + '</div>' +
          '<div class="med-sub">示意成分表 · 看包装上的【成分】一栏</div>' +
          '<div class="chips">' + chipsHTML(boxB, 'B') + '</div>' +
        '</div>' +
        '<div class="final-illu" id="ingIllu" hidden>' + sceneIllu('ingredient') + '</div>' +
        '<div class="mini-msg" id="ingMsg">先点一个 A 盒里的成分，再点 B 盒里相同的成分，找出「退烧止痛成分」～</div>' +
      '</div>';

    var msg = $('#ingMsg');
    var chips = $$('.chip-ing');
    var sel = { A: null, B: null };
    var busy = false;
    var done = false;

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        if (done || busy) return;
        var box = chip.dataset.box;
        var cards = $$('.med-card');
        cards.forEach(function (c) { c.classList.remove('shake'); });
        $$('.chip-ing[data-box="' + box + '"]').forEach(function (c) { c.classList.remove('sel'); });
        sel[box] = chip.dataset.ing;
        chip.classList.add('sel');

        if (sel.A && sel.B) {
          if (sel.A === sel.B && sel.A === '对乙酰氨基酚') {
            done = true;
            chips.forEach(function (c) {
              c.classList.add('dead');
              if (c.dataset.ing === sel.A) c.classList.add('hit');
            });
            cards.forEach(function (m) { m.classList.add('correct'); });
            if (sceneIllu('ingredient')) {
              $('#medA').hidden = true;
              $('#medB').hidden = true;
              $('#ingIllu').hidden = false;
            }
            msg.className = 'mini-msg success';
            msg.innerHTML = '找到了！<b>「对乙酰氨基酚」</b>是两个药盒里共同的退烧止痛成分——一起吃等于同一种成分吃了两份，可能伤肝！<br>' +
              '很多退烧药里也有它。感冒药只选一种，别叠加。';
            setAction({ label: '继续', onClick: function () { nextStep(); } });
            sfx.good();
            setTimeout(function () {
              if (msg && msg.scrollIntoView) msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
          } else if (sel.A === sel.B) {
            busy = true;
            msg.className = 'mini-msg hint';
            msg.innerHTML = '「<b>' + sel.A + '</b>」确实也重复了！不过最需要当心的是<b>退烧止痛成分</b>（过量伤肝），再找找看～';
            var target2 = box === 'A' ? $('#medA') : $('#medB');
            target2.classList.remove('shake');
            void target2.offsetWidth;
            target2.classList.add('shake');
            sfx.ok();
            setTimeout(function () {
              sel = { A: null, B: null };
              busy = false;
              chips.forEach(function (c) { c.classList.remove('sel'); });
              cards.forEach(function (c) { c.classList.remove('shake'); });
            }, 950);
          } else {
            busy = true;
            msg.className = 'mini-msg hint';
            msg.textContent = '这两个不是同一种成分哦，再找找看～';
            var target = box === 'A' ? $('#medA') : $('#medB');
            target.classList.remove('shake');
            void target.offsetWidth;
            target.classList.add('shake');
            sfx.ok();
            setTimeout(function () {
              sel = { A: null, B: null };
              busy = false;
              chips.forEach(function (c) { c.classList.remove('sel'); });
              cards.forEach(function (c) { c.classList.remove('shake'); });
            }, 520);
          }
        } else if (sel.A) {
          msg.className = 'mini-msg';
          msg.innerHTML = '已选中 A 盒的「<b>' + sel.A + '</b>」，再点 B 盒里相同的成分确认一下是不是它～';
        } else if (sel.B) {
          msg.className = 'mini-msg';
          msg.innerHTML = '已选中 B 盒的「<b>' + sel.B + '</b>」，再点 A 盒里相同的成分确认一下是不是它～';
        }
      });
    });
  }

  /* ---------- 小实验 3：头孢出击 ---------- */
  function renderAntibiotic(scene) {
    stageEl.innerHTML =
      '<div class="scene mini-scene pop-in">' +
        '<div class="mini-head">' +
          '<span class="mini-tag">小实验 · 3</span>' +
          '<h2>' + scene.prompt + '</h2>' +
          '<p>' + scene.sub + '</p>' +
        '</div>' +
        '<div class="ab-arena">' +
          '<button class="ab-target ab-virus" data-target="virus">' +
            '<div class="ab-art">' + artVirus() + '</div>' +
            '<div class="ab-name">甲流病毒</div>' +
            '<div class="ab-state">点我试试</div>' +
          '</button>' +
          '<button class="ab-target ab-bacteria" data-target="bacteria">' +
            '<div class="ab-art">' + artBacteria() + '</div>' +
            '<div class="ab-name">细菌</div>' +
            '<div class="ab-state">点我试试</div>' +
          '</button>' +
        '</div>' +
        '<div class="ab-capsule" id="abCapsule">' + artCapsule() + '<span>头孢（抗生素）</span></div>' +
        '<div class="final-illu" id="abIllu" hidden>' + sceneIllu('antibiotic') + '</div>' +
        '<div class="mini-msg" id="abMsg">分别点一下病毒和细菌，派头孢去攻击！</div>' +
      '</div>';

    var done = { virus: false, bacteria: false };
    var msg = $('#abMsg');
    var capsule = $('#abCapsule');

    function checkDone() {
      if (done.virus && done.bacteria) {
        if (sceneIllu('antibiotic')) {
          capsule.hidden = true;
          $('#abIllu').hidden = false;
        }
        msg.className = 'mini-msg success';
        msg.innerHTML = '实验结论：<b>抗生素只对细菌有效，对甲流病毒完全没用！</b>要不要用抗生素，要听医生的，别自己乱吃。';
        setAction({ label: '继续', onClick: function () { nextStep(); } });
        sfx.good();
        setTimeout(function () {
          if (msg && msg.scrollIntoView) msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    }

    $$('.ab-target').forEach(function (t) {
      t.addEventListener('click', function () {
        var kind = t.dataset.target;
        if (done[kind]) return;
        done[kind] = true;
        if (kind === 'bacteria') sfx.good(); else sfx.ok();
        capsule.classList.remove('bump');
        void capsule.offsetWidth;
        capsule.classList.add('bump');
        var stateEl = $('.ab-state', t);

        if (kind === 'virus') {
          t.classList.add('done', 'hit-virus');
          t.classList.remove('shake');
          void t.offsetWidth;
          t.classList.add('shake');
          setTimeout(function () { t.classList.remove('shake'); }, 450);
          stateEl.textContent = '没反应！头孢只打细菌，对病毒无效';
          msg.className = 'mini-msg hint';
          msg.innerHTML = '头孢打在病毒身上一点用都没有！<b>甲流是病毒引起的</b>，抗生素管不了它。';
        } else {
          t.classList.add('done', 'hit-bac', 'bac-defeated');
          stateEl.textContent = '有效！头孢能杀死细菌';
          msg.className = 'mini-msg hint';
          msg.innerHTML = '头孢对细菌有效！这就是<b>抗生素</b>的作用。';
        }
        checkDone();
      });
    });
  }

  /* ---------- 小实验 4：恢复期照护清单 ---------- */
  function renderRecovery(scene) {
    var items = [
      { text: '清淡好消化的一日三餐', good: true },
      { text: '少量多次喝水', good: true },
      { text: '保证充足睡眠', good: true },
      { text: '散步等轻缓活动', good: true },
      { text: '熬夜把作业/工作补完', good: false },
      { text: '去健身房猛练一场', good: false }
    ];
    var order = shuffle(items.map(function (_, i) { return i; }));
    stageEl.innerHTML =
      '<div class="scene mini-scene pop-in">' +
        '<div class="mini-head">' +
          '<span class="mini-tag">小实验 · 4</span>' +
          '<h2>' + scene.prompt + '</h2>' +
          '<p>' + scene.sub + '</p>' +
        '</div>' +
        '<div class="rc-list" id="rcList">' +
          order.map(function (oi) {
            return '<button class="rc-item" data-i="' + oi + '">' +
              '<span class="rc-box"></span><span class="rc-text">' + items[oi].text + '</span><span class="rc-mark"></span></button>';
          }).join('') +
        '</div>' +
        '<button class="btn btn-yellow mini-btn" id="rcCheck">检查清单</button>' +
        '<div class="mini-msg" id="rcMsg">选出 4 件对恢复有帮助的事，再点「检查清单」～</div>' +
      '</div>';

    var picked = {};
    var locked = false;
    var msg = $('#rcMsg');
    var itemsEls = $$('.rc-item');
    var defaultMsg = '选出 4 件对恢复有帮助的事，再点「检查清单」～';

    function clearMarks() {
      itemsEls.forEach(function (el) { el.classList.remove('ok', 'bad', 'miss'); });
    }

    itemsEls.forEach(function (el) {
      el.addEventListener('click', function () {
        if (locked) return;
        var i = parseInt(el.dataset.i, 10);
        picked[i] = !picked[i];
        el.classList.toggle('picked', !!picked[i]);
        el.classList.remove('ok', 'bad', 'miss');
        msg.className = 'mini-msg';
        msg.textContent = defaultMsg;
        sfx.tap();
      });
    });

    $('#rcCheck').addEventListener('click', function () {
      if (locked) return;
      var selected = Object.keys(picked).filter(function (k) { return picked[k]; }).map(function (k) { return parseInt(k, 10); });
      if (!selected.length) {
        msg.className = 'mini-msg hint';
        msg.textContent = '先选几项，再点「检查清单」哦～';
        return;
      }
      var bad = selected.filter(function (i) { return !items[i].good; });
      var missed = items.map(function (_, i) { return i; }).filter(function (i) { return items[i].good && !picked[i]; });
      clearMarks();
      itemsEls.forEach(function (el) {
        var i = parseInt(el.dataset.i, 10);
        if (items[i].good) {
          if (picked[i]) el.classList.add('ok'); else el.classList.add('miss');
        } else if (picked[i]) {
          el.classList.add('bad');
        }
      });
      if (!bad.length && !missed.length) {
        locked = true;
        itemsEls.forEach(function (el) { el.disabled = true; });
        msg.className = 'mini-msg success';
        msg.innerHTML = '清单全对！清淡饮食、少量多次喝水、保证睡眠、散步等轻活动——这些比补品都管用，帮免疫系统好好修复。';
        setAction({ label: '继续', onClick: function () { nextStep(); } });
        sfx.good();
        setTimeout(function () { msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 100);
      } else {
        var parts = [];
        if (bad.length) parts.push('带 ✗ 的事会让身体更累、恢复变慢，先去掉它们');
        if (missed.length) parts.push('还有对身体有帮助的事没选上（虚线框的），补上再试试');
        msg.className = 'mini-msg hint';
        msg.textContent = parts.join('；') + '～';
        sfx.ok();
        setTimeout(function () { msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 100);
      }
    });
  }

  /* ---------- 小实验 5：出门前防护盾 ---------- */
  function renderShield(scene) {
    var tokensDef = [
      { text: '戴口罩', good: true },
      { text: '勤洗手', good: true },
      { text: '开窗通风', good: true },
      { text: '吃头孢预防', good: false, why: '头孢是抗生素，对甲流病毒没用，也不能拿来预防甲流。' },
      { text: '捂汗退烧', good: false, why: '捂汗不利于散热，可能让体温更高。' },
      { text: '只喝甜饮料', good: false, why: '含糖饮料不能替代补水，少量多次喝温水更好。' }
    ];
    var tokens = shuffle(tokensDef);
    stageEl.innerHTML =
      '<div class="scene mini-scene pop-in">' +
        '<div class="mini-head">' +
          '<span class="mini-tag">小实验 · 5</span>' +
          '<h2>' + scene.prompt + '</h2>' +
          '<p>' + scene.sub + '</p>' +
        '</div>' +
        '<div class="sh-panel">' +
          '<div class="sh-shield">' +
            '<div class="sh-shield-ic">' + icon('shield') + '</div>' +
            '<div class="sh-slots" id="shSlots">' +
              '<div class="sh-slot">?</div><div class="sh-slot">?</div><div class="sh-slot">?</div>' +
            '</div>' +
          '</div>' +
          '<div class="sh-grid" id="shGrid">' +
            tokens.map(function (t, i) { return '<button class="sh-token" data-i="' + i + '">' + t.text + '</button>'; }).join('') +
          '</div>' +
        '</div>' +
        '<div class="mini-msg" id="shMsg">从下面选出 3 件能挡住病毒的防护措施，填满防护盾！</div>' +
      '</div>';

    var collected = 0;
    var done = false;
    var msg = $('#shMsg');
    var slots = $$('.sh-slot');
    var tokenEls = $$('.sh-token');

    tokenEls.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (done || btn.classList.contains('taken')) return;
        var t = tokens[parseInt(btn.dataset.i, 10)];
        if (t.good) {
          btn.classList.add('taken');
          btn.disabled = true;
          var slot = slots[collected];
          slot.textContent = t.text;
          slot.classList.add('filled');
          collected += 1;
          if (collected >= 3) {
            done = true;
            tokenEls.forEach(function (x) { x.disabled = true; });
            msg.className = 'mini-msg success';
            msg.innerHTML = '防护三件套集齐：<b>戴口罩、勤洗手、开窗通风！</b><br>再加上每年接种流感疫苗，就更稳了。';
            setAction({ label: '继续', onClick: function () { nextStep(); } });
            sfx.card();
            setTimeout(function () { msg.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 100);
          } else {
            msg.className = 'mini-msg';
            msg.textContent = '已装好 ' + collected + ' / 3 件防护，继续选～';
            sfx.good();
          }
        } else {
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
          msg.className = 'mini-msg hint';
          msg.innerHTML = '「<b>' + t.text + '</b>」不行：' + t.why;
          sfx.bad();
        }
      });
    });
  }

  /* ---------- 知识卡解锁 ---------- */
  function renderCardUnlock(day) {
    var card = day.card;
    var exists = state.cards.some(function (c) { return c.id === card.id; });
    if (!exists) state.cards.push(card);
    stageEl.classList.add('stage-center');

    stageEl.innerHTML =
      '<div class="card-unlock pop-in">' +
        '<div class="unlock-label">' + icon('star', 'inline-ic') + ' 第 ' + day.day + ' 天完成 · 解锁一张知识卡</div>' +
        '<div class="kcard theme-' + day.day + '">' +
          '<div class="kcard-top">' +
            '<div class="kcard-no">NO.' + day.day + '</div>' +
            '<div class="kcard-icon">' + icon(card.icon) + '</div>' +
            '<h2 class="kcard-title">' + card.title + '</h2>' +
          '</div>' +
          '<div class="kcard-body">' + card.detail + '</div>' +
        '</div>' +
        '<div class="card-count">已收集 ' + state.cards.length + ' / ' + DATA.days.length + ' 张知识卡</div>' +
      '</div>';

    var isLast = state.dayIndex >= DATA.days.length - 1;
    setAction({
      label: isLast ? '查看我的健康成绩' : ('进入第 ' + (day.day + 1) + ' 天'),
      onClick: function () { nextStep(); }
    });
  }

  /* ---------- 结算页 ---------- */
  var posterBusy = false;

  function showEnd() {
    state.finished = true;
    setAction(null);
    var ratio = state.maxScore > 0 ? state.score / state.maxScore : 0;
    var stars = ratio >= 0.8 ? 3 : (ratio >= 0.5 ? 2 : 1);
    var summary = DATA.ending.summary[stars] || DATA.ending.summary[1];

    var goodEnd = stars >= 2;
    var endTitle = goodEnd ? '5 天通关！' : '5 天闯关结束！';
    var reminderText = '';
    var badWords = [];
    if (state.stats.temp >= 38.5) badWords.push('体温还偏高');
    if (state.stats.virus >= 60) badWords.push('病毒量还很高');
    if (state.stats.energy <= 15) badWords.push('体力还没恢复');
    if (badWords.length) {
      reminderText = '<p class="end-reminder">' + icon('warn') + '<span>你的' + badWords.join('、') +
        '——现实中如果持续高烧或很不舒服，请及时就医、好好休息。</span></p>';
    }
    var endMood = goodEnd ? 'happy' : (reminderText ? 'worried' : 'ok');

    var starHTML = [0, 1, 2].map(function (i) {
      return '<span class="star-ic ' + (i < stars ? 'on' : '') + '" style="animation-delay:' + (0.15 + i * 0.18) + 's">' + icon('star') + '</span>';
    }).join('');

    var cardsHTML = state.cards.map(function (c, i) {
      return '<div class="kitem">' +
        '<button class="kitem-head">' +
          '<span class="kicon kbg-' + (i + 1) + '">' + icon(c.icon) + '</span>' +
          '<span>' + c.title + '</span>' +
          '<span class="chev">' + icon('arrow') + '</span>' +
        '</button>' +
        '<div class="kitem-body">' + c.detail + '</div>' +
      '</div>';
    }).join('');

    var warnHTML = DATA.ending.warnings.map(function (t) { return '<li>' + t + '</li>'; }).join('');

    var wrongs = state.log.filter(function (e) { return e.verdict !== 'good'; });
    var reviewHTML;
    if (wrongs.length) {
      reviewHTML = '<div class="review-card">' +
        '<h3>' + icon('warn') + '这几题可以再看一眼</h3>' +
        wrongs.map(function (e) {
          return '<div class="review-item">' +
            '<div class="review-q">第 ' + e.day + ' 天 · ' + e.prompt + '</div>' +
            '<div class="review-line"><span>你选了</span>' + e.chosen + '</div>' +
            '<div class="review-best"><span>更合适的做法</span>' + e.best + '</div>' +
          '</div>';
        }).join('') +
        '<p class="review-tip">看完知识卡后点「再玩一次」——题目和选项都会重新随机！</p>' +
      '</div>';
    } else {
      reviewHTML = '<div class="review-card allgood">' + icon('star') + '<span>选择题全部答对，太棒了！换一局还有新题等着你。</span></div>';
    }

    endEl.innerHTML =
      '<div class="end-wrap pop-in">' +
        '<div class="end-hero">' + artHero(endMood) + '</div>' +
        '<h1>' + endTitle + '</h1>' +
        '<div class="stars">' + starHTML + '</div>' +
        '<p class="summary">' + summary + '</p>' +
        reminderText +
        '<div class="end-stats">' +
          '<span class="end-stat">' + icon('temp') + '体温 ' + state.stats.temp.toFixed(1) + '°C</span>' +
          '<span class="end-stat">' + icon('energy') + '体力 ' + state.stats.energy + '</span>' +
          '<span class="end-stat">' + icon('virus') + '病毒量 ' + state.stats.virus + '</span>' +
        '</div>' +
        reviewHTML +
        '<h2 class="section-title">' + icon('star', 'inline-ic') + '我解锁的知识卡</h2>' +
        '<div class="klist">' + cardsHTML + '</div>' +
        '<div class="warn-card">' +
          '<h3>' + icon('warn') + '这些情况要尽快就医</h3>' +
          '<ul>' + warnHTML + '</ul>' +
        '</div>' +
        '<p class="disclaimer">' + DATA.disclaimer + '</p>' +
        '<div class="end-actions">' +
          '<button class="btn btn-yellow" id="btnPoster">生成成绩海报</button>' +
          '<button class="btn btn-primary" id="btnRestart">再玩一次</button>' +
        '</div>' +
      '</div>';

    $$('.kitem-head', endEl).forEach(function (h) {
      h.addEventListener('click', function () {
        h.parentElement.classList.toggle('open');
        sfx.tap();
      });
    });
    $('#btnRestart', endEl).addEventListener('click', function () { startGame(); });
    $('#btnPoster', endEl).addEventListener('click', showPoster);

    showScreen('screen-end');
    endEl.scrollTop = 0;
    if (stars >= 2) sfx.win(); else sfx.card();
  }

  /* ---------- 成绩海报（Canvas 生成可保存图片） ---------- */
  function posterMood() {
    var ratio = state.maxScore > 0 ? state.score / state.maxScore : 0;
    if (ratio >= 0.5) return 'happy';
    if (state.stats.temp >= 38.5 || state.stats.virus >= 60 || state.stats.energy <= 15) return 'worried';
    return 'ok';
  }

  function loadImg(src) {
    return new Promise(function (resolve) {
      if (!src) { resolve(null); return; }
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function svgDataUrl(svg) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var lines = [];
    var line = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      if (ctx.measureText(line + ch).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line += ch;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function buildPoster() {
    var W = 750, H = 1080;
    var canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var FONT = '"PingFang SC","HarmonyOS Sans SC","Microsoft YaHei",sans-serif';
    var ratio = state.maxScore > 0 ? state.score / state.maxScore : 0;
    var stars = ratio >= 0.8 ? 3 : (ratio >= 0.5 ? 2 : 1);
    var summary = DATA.ending.summary[stars] || DATA.ending.summary[1];
    var mood = posterMood();
    var heroSrc = ART.hero && ART.hero[mood];
    var starSrc = ART.icons && ART.icons.star;
    // 本地 file:// 打开相对路径 PNG 时，画到 canvas 上会污染画布，无法导出图片；
    // 这里改用内嵌 SVG 的 data URI（同理，单文件版或 http 服务下直接使用颜料原图）。
    if (location.protocol === 'file:' && ((heroSrc && !/^data:/.test(heroSrc)) || (starSrc && !/^data:/.test(starSrc)))) {
      heroSrc = svgDataUrl(heroSVG(mood));
      starSrc = svgDataUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' + ICONS.star.replace(/currentColor/g, '#FFD93D') + '</svg>');
    }
    return Promise.all([loadImg(heroSrc), loadImg(starSrc)]).then(function (imgs) {
      if (!imgs[0]) imgs[0] = null;
      var hero = imgs[0];
      var starImg = imgs[1];

      ctx.fillStyle = '#FFF7E8';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,159,67,.20)';
      for (var gy = 16; gy < H; gy += 34) {
        for (var gx = 16; gx < W; gx += 34) {
          ctx.beginPath();
          ctx.arc(gx, gy, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      rrect(ctx, 34, 34, W - 68, H - 68, 46);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = '#2E2A4A';
      ctx.stroke();

      if (hero) ctx.drawImage(hero, W / 2 - 150, 58, 300, 300);

      ctx.textAlign = 'center';
      ctx.fillStyle = '#2E2A4A';
      ctx.font = '900 46px ' + FONT;
      ctx.fillText('甲流 5 天闯关 · 通关成绩', W / 2, 418);

      for (var s = 0; s < 3; s++) {
        var sx = W / 2 - 86 + s * 86;
        if (starImg) {
          ctx.save();
          if (s >= stars) {
            ctx.globalAlpha = 0.22;
            ctx.filter = 'grayscale(1)';
          }
          ctx.drawImage(starImg, sx - 32, 438, 64, 64);
          ctx.restore();
        } else {
          ctx.fillStyle = s < stars ? '#FFD93D' : '#D9D2E8';
          ctx.beginPath();
          ctx.arc(sx, 470, 26, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = '#44405E';
      ctx.font = '700 29px ' + FONT;
      var lines = wrapLines(ctx, summary, W - 190);
      var y = 560;
      lines.forEach(function (l) { ctx.fillText(l, W / 2, y); y += 42; });
      y += 8;

      var stats = [['体温', state.stats.temp.toFixed(1) + '°C'], ['体力', String(state.stats.energy)], ['病毒量', String(state.stats.virus)]];
      var pillW = 196, pillH = 58, gap = 16;
      var startX = (W - (pillW * 3 + gap * 2)) / 2;
      stats.forEach(function (st, i) {
        var px = startX + i * (pillW + gap);
        rrect(ctx, px, y, pillW, pillH, 29);
        ctx.fillStyle = '#FFF3BF';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#2E2A4A';
        ctx.stroke();
        ctx.fillStyle = '#2E2A4A';
        ctx.font = '800 25px ' + FONT;
        ctx.fillText(st[0] + ' ' + st[1], px + pillW / 2, y + 39);
      });
      y += pillH + 52;

      ctx.textAlign = 'left';
      ctx.fillStyle = '#2E2A4A';
      ctx.font = '900 32px ' + FONT;
      ctx.fillText('我学会的 5 件事', 88, y);
      y += 46;
      ctx.fillStyle = '#44405E';
      ctx.font = '700 26px ' + FONT;
      state.cards.forEach(function (c) {
        ctx.fillText('· ' + c.title, 92, y);
        y += 38;
      });

      ctx.textAlign = 'center';
      ctx.fillStyle = '#8A84A3';
      ctx.font = '700 19px ' + FONT;
      ctx.fillText('科普小游戏 · 不替代医生诊断和处方，用药请遵医嘱或按说明书', W / 2, H - 74);
      try {
        return canvas.toDataURL('image/png');
      } catch (e) {
        return '';
      }
    });
  }

  function showPoster() {
    if (posterBusy) return;
    posterBusy = true;
    var modal = $('#posterModal');
    var img = $('#posterImg');
    var dl = $('#posterDownload');
    buildPoster().then(function (dataUrl) {
      posterBusy = false;
      if (!dataUrl) return;
      img.src = dataUrl;
      dl.href = dataUrl;
      modal.hidden = false;
      sfx.tap();
    }).catch(function () {
      posterBusy = false;
    });
  }

  /* ============================================================
   *  初始化
   * ============================================================ */
  function init() {
    stageEl = document.getElementById('stage');
    actionBarEl = document.getElementById('actionBar');
    endEl = document.getElementById('screen-end');
    gameEl = document.getElementById('screen-game');
    startEl = document.getElementById('screen-start');

    $('#icTemp').innerHTML = icon('temp');
    $('#icEnergy').innerHTML = icon('energy');
    $('#icVirus').innerHTML = icon('virus');
    $('#btnRestartHud').innerHTML = icon('restart');
    var soundBtn = $('#btnSound');
    soundBtn.innerHTML = icon(sfx.enabled ? 'soundOn' : 'soundOff');

    if (ART.cover) {
      $('#startArt').innerHTML = '<img class="cover-img" src="' + ART.cover + '" alt="甲流 5 天闯关" draggable="false">';
    } else {
      $('#startArt').innerHTML =
        '<div class="st-virus v1 float2">' + artVirus() + '</div>' +
        '<div class="st-virus v2 float">' + artVirus() + '</div>' +
        '<div class="hero-wrap">' + artHero('sick') + '</div>';
    }

    state = newState();

    $('#btnStart').addEventListener('click', function () {
      sfx.unlock();
      sfx.tap();
      startGame();
    });
    $('#btnRestartHud').addEventListener('click', function () {
      if (window.confirm('确定要重新开始 5 天闯关吗？')) startGame();
    });
    soundBtn.addEventListener('click', function () {
      sfx.setEnabled(!sfx.enabled);
      soundBtn.innerHTML = icon(sfx.enabled ? 'soundOn' : 'soundOff');
      if (sfx.enabled) sfx.tap();
    });
    var posterModal = $('#posterModal');
    $('#posterClose').addEventListener('click', function () {
      posterModal.hidden = true;
    });
    posterModal.addEventListener('click', function (ev) {
      if (ev.target === posterModal) posterModal.hidden = true;
    });

    // 供调试/自动化测试使用
    window.__jialiu = {
      getState: function () { return state; },
      start: startGame
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
