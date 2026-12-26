/* 甲流 5 天闯关 —— 关卡与科普内容数据
 * 说明：只讲用药原则和药物大类，不写具体剂量；所有用药均需遵医嘱或按说明书。
 */
window.GAME_DATA = {
  initialStats: { temp: 39.0, energy: 45, virus: 65 },
  disclaimer: '本游戏为科普内容，不替代医生诊断和处方。用药请遵医嘱或按说明书。',

  days: [
    /* ============================ DAY 1 ============================ */
    {
      day: 1,
      title: '突然发烧了',
      intro: {
        mood: 'sick',
        text: '早上醒来头昏昏沉沉，一量体温 39.0°C，浑身酸痛还发冷……你可能是得了甲流。'
      },
      scenes: [
        {
          type: 'choice',
          id: 'd1c1',
          mood: 'sick',
          situation: '早上起床：体温 39.0°C，浑身酸痛、发冷、没力气，嗓子也有点干。',
          prompt: '第一步，你该做什么？',
          options: [
            {
              label: '量体温、请假在家休息，并联系医生或去发热门诊评估',
              verdict: 'good', score: 2,
              delta: { temp: 0, energy: 5, virus: 0 },
              title: '做对了！',
              explain: '甲流发病 48 小时内是抗病毒治疗的黄金窗口。医生评估后，可能需要用抗病毒药（如奥司他韦类，属于处方药，要遵医嘱用）。同时请假休息、多喝水，别硬撑。'
            },
            {
              label: '硬撑着去上班，中午再说',
              verdict: 'bad', score: 0,
              delta: { temp: 0.1, energy: -15, virus: 10 },
              title: '不太对哦',
              explain: '甲流通过飞沫和接触传播，带病上班很容易传染给同事；身体也很需要休息来对抗病毒。发烧时最好居家休息。'
            },
            {
              label: '自己翻出头孢（抗生素）吃两粒',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 0 },
              title: '踩坑了！',
              explain: '头孢是抗生素，只对细菌有效，对甲流病毒完全没用，还可能有副作用。要不要用抗生素，要由医生判断。'
            },
            {
              label: '几种感冒药一起吃，好得快一点',
              verdict: 'bad', score: 0,
              delta: { temp: -0.2, energy: -15, virus: 5 },
              title: '踩坑了！',
              explain: '很多复方感冒药都含有对乙酰氨基酚（退烧止痛成分）。几种药一起吃，等于同一种成分吃了好几份，可能伤肝。'
            }
          ]
        },
        {
          type: 'mini',
          id: 'window48',
          prompt: '为什么抗病毒药要趁早？',
          sub: '先猜一猜，再点「推进时间」验证你的想法。'
        }
      ],
      altChoices: [
        {
          type: 'choice',
          id: 'd1c2',
          mood: 'sick',
          situation: '家人听说你发烧了，纷纷出主意：“吃点消炎药？”“感冒药加退烧药一起吃？”',
          prompt: '发烧第一天，关于用药下面哪个说法是对的？',
          options: [
            {
              label: '抗病毒药（如奥司他韦类）由医生评估后使用，发病 48 小时内开始效果最好',
              verdict: 'good', score: 2,
              delta: { temp: 0, energy: 5, virus: -5 },
              title: '做对了！',
              explain: '抗病毒药能抑制病毒扩散，越早用效果越好。它是处方药，要不要用、怎么用，要由医生评估；同时别忘了休息和补水。'
            },
            {
              label: '抗生素能杀死甲流病毒，吃了好得快',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 0 },
              title: '踩坑了！',
              explain: '头孢等抗生素只对细菌有效，对甲流病毒完全没用，还可能有副作用。'
            },
            {
              label: '把复方感冒药和退烧药一起吃，烧退得更快',
              verdict: 'bad', score: 0,
              delta: { temp: -0.2, energy: -15, virus: 5 },
              title: '踩坑了！',
              explain: '复方感冒药里常含对乙酰氨基酚，再加退烧药等于重复用药，可能伤肝。'
            },
            {
              label: '只喝热水、捂在被子里发汗，其他不用管',
              verdict: 'ok', score: 1,
              delta: { temp: 0.1, energy: -10, virus: 0 },
              title: '还不够好',
              explain: '多喝水是好的，但捂汗不利于散热；发烧时要量体温、休息，并联系医生评估。'
            }
          ]
        }
      ],
      card: {
        id: 'c1',
        icon: 'clock',
        title: '48 小时黄金窗口',
        detail: '甲流是甲型流感病毒引起的。抗病毒药（如奥司他韦类）能阻止病毒在体内扩散，发病 48 小时内开始使用效果最好。这类药是处方药，需要医生评估后使用，并遵医嘱完成疗程，不要自己随便吃或停。'
      }
    },

    /* ============================ DAY 2 ============================ */
    {
      day: 2,
      title: '症状高峰',
      intro: {
        mood: 'sick',
        text: '一觉醒来烧还没退，嗓子像吞了刀片，浑身酸痛，翻来覆去睡不好……'
      },
      scenes: [
        {
          type: 'choice',
          id: 'd2c1',
          mood: 'sick',
          situation: '高烧还没退，嗓子疼得厉害，肌肉酸痛，没胃口。',
          prompt: '高烧难受、嗓子疼，怎么让自己舒服一点？',
          options: [
            {
              label: '少量多次喝温水，少穿一点散热；难受时按说明书用单一成分退烧药',
              verdict: 'good', score: 2,
              delta: { temp: -0.7, energy: 10, virus: -5 },
              title: '做得好！',
              explain: '发烧是免疫系统在升温对抗病毒，但烧得太高会让人很难受。可以多喝温水、穿宽松透气的衣服散热；体温较高或很难受时，按说明书用单一成分的退烧药（对乙酰氨基酚或布洛芬二选一），别超量、别叠加。'
            },
            {
              label: '盖上厚被子捂汗，出一身汗就好了',
              verdict: 'bad', score: 0,
              delta: { temp: 0.2, energy: -10, virus: 0 },
              title: '不太对哦',
              explain: '捂汗不利于散热，可能让体温升得更高；大量出汗还会带走水分和电解质，让人更虚。发烧时要帮身体散热，而不是捂着。'
            },
            {
              label: '复方感冒药 + 退烧药一起吃，双管齐下',
              verdict: 'bad', score: 0,
              delta: { temp: -0.2, energy: -15, virus: 0 },
              title: '踩坑了！',
              explain: '复方感冒药里通常已经含有对乙酰氨基酚等退烧成分，再加退烧药就是重复用药，可能导致药物过量、伤肝。用药前先看成分表。'
            },
            {
              label: '只喝甜饮料，反正也是补水',
              verdict: 'ok', score: 1,
              delta: { temp: 0, energy: -5, virus: 0 },
              title: '还不够好',
              explain: '含糖饮料不能很好地替代补水。少量多次喝温开水更好；出汗多、吃不下饭时，可以喝点淡盐水或口服补液盐。'
            }
          ]
        },
        {
          type: 'mini',
          id: 'ingredient',
          prompt: '复方感冒药「照妖镜」',
          sub: '找出两个药盒里重复的「退烧止痛成分」，点一下它！'
        }
      ],
      altChoices: [
        {
          type: 'choice',
          id: 'd2c2',
          mood: 'sick',
          situation: '高烧反复，出了一身汗，嗓子疼得咽不下东西，嘴里也干。',
          prompt: '补水和饮食，下面哪个做法更合适？',
          options: [
            {
              label: '少量多次喝温开水；出汗多、吃不下时，可以喝点口服补液盐',
              verdict: 'good', score: 2,
              delta: { temp: -0.4, energy: 8, virus: 0 },
              title: '做得好！',
              explain: '发烧和出汗会带走水分和电解质，少量多次补水最稳妥；出汗多、吃不下饭时，口服补液盐能帮忙补充水分和盐分。'
            },
            {
              label: '尽量不喝水，免得老跑厕所',
              verdict: 'bad', score: 0,
              delta: { temp: 0.1, energy: -10, virus: 0 },
              title: '不太对哦',
              explain: '不喝水容易脱水，反而让人更难受、恢复更慢。'
            },
            {
              label: '用酒精擦全身，可以快速降温',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 0 },
              title: '踩坑了！',
              explain: '不推荐酒精擦浴，酒精可能刺激皮肤甚至被吸收中毒，儿童尤其危险。想散热可以少穿一点、用温水擦身。'
            },
            {
              label: '只喝白粥，别的都不吃',
              verdict: 'ok', score: 1,
              delta: { temp: 0, energy: 2, virus: 0 },
              title: '还不够好',
              explain: '白粥清淡好消化，但恢复期还需要蛋白质和维生素，可以搭配鸡蛋、鱼肉、蔬菜，少量多餐。'
            }
          ]
        }
      ],
      card: {
        id: 'c2',
        icon: 'pill',
        title: '感冒药别叠着吃',
        detail: '许多复方感冒药都含有对乙酰氨基酚，它也是常见退烧药的成分。同时吃两种含相同成分的药，等于重复用药，可能损伤肝脏。用药前先看成分表；退烧时选单一成分的退烧药（对乙酰氨基酚或布洛芬二选一），按说明书用量和时间间隔使用。'
      }
    },

    /* ============================ DAY 3 ============================ */
    {
      day: 3,
      title: '用药误区',
      intro: {
        mood: 'ok',
        text: '今天烧退了一点，但还在咳嗽、没力气。家人和同事纷纷发来各种“建议”……'
      },
      scenes: [
        {
          type: 'choice',
          id: 'd3c1',
          mood: 'ok',
          situation: '体温比昨天低了一点，还在咳嗽，有点乏力。同事说：“吃头孢消炎快！”',
          prompt: '症状好转了一点，下面哪个做法是对的？',
          options: [
            {
              label: '按医生的交代继续抗病毒治疗，继续休息、多喝水；咳嗽难受可以咨询医生',
              verdict: 'good', score: 2,
              delta: { temp: -0.5, energy: 10, virus: -15 },
              title: '做对了！',
              explain: '症状好转不等于病毒已经清干净，身体还在修复。抗病毒药要不要继续吃、吃多久，要听医生的，不要自己随便停。咳嗽是身体在清理气道，通常会慢慢减轻。'
            },
            {
              label: '症状好多了，把药全停了，明天去跑步',
              verdict: 'bad', score: 0,
              delta: { temp: 0.1, energy: -15, virus: 10 },
              title: '不太对哦',
              explain: '恢复期剧烈运动会让身体更累，还可能让症状反复。至少等退烧满 24 小时、症状明显好转后，再慢慢恢复活动。'
            },
            {
              label: '听同事的，自己加吃头孢“消炎”',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 0 },
              title: '踩坑了！',
              explain: '头孢是抗生素，只对抗细菌，对甲流病毒没用。只有医生判断合并了细菌感染，才需要用抗生素。自己乱吃还可能带来副作用和耐药问题。'
            },
            {
              label: '把家里几种止咳药、感冒药混着吃',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -10, virus: 0 },
              title: '踩坑了！',
              explain: '很多复方止咳、感冒药成分重叠，混着吃容易重复用药。需要用药时，看说明书或问医生，别自己叠加。'
            }
          ]
        },
        {
          type: 'mini',
          id: 'antibiotic',
          prompt: '头孢出击！',
          sub: '分别点一下病毒和细菌，看看头孢对谁有效。'
        }
      ],
      altChoices: [
        {
          type: 'choice',
          id: 'd3c2',
          mood: 'ok',
          situation: '同事把自己上次吃剩的头孢塞给你：“拿着，消炎快！”',
          prompt: '面对“好心”的剩药，你会怎么做？',
          options: [
            {
              label: '谢谢，不用。头孢是抗生素，对甲流病毒没用；要不要用听医生的',
              verdict: 'good', score: 2,
              delta: { temp: -0.3, energy: 5, virus: -10 },
              title: '做对了！',
              explain: '头孢等抗生素只对细菌有效，对甲流病毒完全没用。只有医生判断合并细菌感染时，才需要用抗生素。'
            },
            {
              label: '先吃两粒，预防合并细菌感染',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 0 },
              title: '踩坑了！',
              explain: '抗生素不能用来预防细菌感染，乱吃还可能带来副作用和耐药问题。'
            },
            {
              label: '把剩的头孢和止咳药一起吃',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -10, virus: 0 },
              title: '踩坑了！',
              explain: '剩药成分和作用不明确，混着吃既可能没用，也可能重复用药或增加副作用。'
            },
            {
              label: '不吃头孢，但把上次剩下的抗病毒药翻出来自己吃',
              verdict: 'ok', score: 1,
              delta: { temp: 0, energy: -3, virus: 0 },
              title: '还不够好',
              explain: '剩药不要自己翻出来吃。抗病毒药是处方药，是否用、怎么用、吃多久，都要听医生的。'
            }
          ]
        }
      ],
      card: {
        id: 'c3',
        icon: 'shield',
        title: '抗生素不抗病毒',
        detail: '头孢等抗生素只对细菌有效，对甲流病毒完全没用。甲流是病毒引起的，多数情况下不需要抗生素；只有医生判断合并细菌感染时才需要用。不要自己吃抗生素，也别把没吃完的抗生素留到下一次。'
      }
    },

    /* ============================ DAY 4 ============================ */
    {
      day: 4,
      title: '恢复期',
      intro: {
        mood: 'ok',
        text: '体温终于正常了！不过一动就累，胃口也差，还时不时咳几声。',
        onEnter: { temp: -0.5, energy: 0, virus: -10 }
      },
      scenes: [
        {
          type: 'choice',
          id: 'd4c1',
          mood: 'ok',
          situation: '体温基本正常了，容易累，胃口一般，偶尔咳嗽。',
          prompt: '恢复期的周末，怎么安排更有利于康复？',
          options: [
            {
              label: '吃清淡好消化的三餐，少量多次喝水，保证睡眠，先不剧烈运动',
              verdict: 'good', score: 2,
              delta: { temp: -0.2, energy: 15, virus: -10 },
              title: '做得好！',
              explain: '免疫系统刚打完一场硬仗，需要营养和睡眠来修复。清淡饮食、多喝水、睡够觉，比什么补品都管用。咳嗽是气道在清理分泌物，通常会慢慢好转。'
            },
            {
              label: '去健身房猛练一场，出一身汗就好了',
              verdict: 'bad', score: 0,
              delta: { temp: 0.2, energy: -15, virus: 5 },
              title: '不太对哦',
              explain: '身体还在恢复，剧烈运动可能让症状反复，还会增加身体负担。可以先从散步开始，循序渐进。'
            },
            {
              label: '没胃口，干脆不吃饭了',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -10, virus: 0 },
              title: '不太对哦',
              explain: '恢复期需要能量和营养。吃不下可以少量多餐，选粥、鸡蛋、蔬菜等清淡好消化的食物。'
            },
            {
              label: '熬夜把落下的工作、作业补完',
              verdict: 'bad', score: 0,
              delta: { temp: 0.1, energy: -15, virus: 5 },
              title: '不太对哦',
              explain: '睡眠不足会拖慢恢复。生病了就该好好休息，工作学习可以先放一放。'
            }
          ]
        },
        {
          type: 'mini',
          id: 'recovery',
          prompt: '恢复期照护清单',
          sub: '选出 4 件对恢复有帮助的事，再点「检查清单」。'
        },
        {
          type: 'story',
          id: 'd4s2',
          mood: 'ok',
          title: '咳嗽是怎么回事？',
          body: '咳嗽虽然难受，但它是身体在清理气道里的病毒残骸和痰液，一般会慢慢减轻。如果咳嗽越来越重、喘不上气、胸痛，或者发烧好了几天又烧起来，要及时就医——要小心合并细菌感染。'
        }
      ],
      altChoices: [
        {
          type: 'choice',
          id: 'd4c2',
          mood: 'ok',
          situation: '恢复期第三天，同事约你周末去爬山：“出身汗，好得快！”',
          prompt: '恢复期遇到运动邀请，怎么回应更合适？',
          options: [
            {
              label: '先不爬山，从散步等轻活动开始，累了就休息',
              verdict: 'good', score: 2,
              delta: { temp: 0, energy: 10, virus: -5 },
              title: '做得好！',
              explain: '身体刚打完一场硬仗，剧烈运动可能让症状反复。先从散步等轻活动开始，循序渐进最稳妥。'
            },
            {
              label: '去爬山，出一身汗好得快',
              verdict: 'bad', score: 0,
              delta: { temp: 0.2, energy: -12, virus: 5 },
              title: '不太对哦',
              explain: '恢复期剧烈运动会让身体更累，还可能让症状反复。'
            },
            {
              label: '先熬两晚把落下的工作、作业补完，周末再补觉',
              verdict: 'bad', score: 0,
              delta: { temp: 0.1, energy: -12, virus: 3 },
              title: '不太对哦',
              explain: '睡眠不足会拖慢恢复，落下的工作可以慢慢补，先把身体养好。'
            },
            {
              label: '多喝功能饮料、吃补品，比好好吃饭管用',
              verdict: 'ok', score: 1,
              delta: { temp: 0, energy: 0, virus: 0 },
              title: '还不够好',
              explain: '功能饮料含糖多，补品也不能替代正餐。恢复期更需要均衡清淡的饮食、水分和睡眠。'
            }
          ]
        }
      ],
      card: {
        id: 'c4',
        icon: 'cup',
        title: '休息、补水也是“治疗”',
        detail: '发烧、出汗会带走水分，少量多次喝水（或口服补液盐）能防止脱水；清淡好消化的饮食和充足睡眠，给免疫系统提供能量。恢复期别急着剧烈运动，也别熬夜。'
      }
    },

    /* ============================ DAY 5 ============================ */
    {
      day: 5,
      title: '康复与防护',
      intro: {
        mood: 'happy',
        text: '体温已经正常一天多了，精神好多了！什么时候能出门呢？',
        onEnter: { temp: -0.2, energy: 5, virus: -10 }
      },
      scenes: [
        {
          type: 'choice',
          id: 'd5c1',
          mood: 'happy',
          situation: '体温正常已超过 24 小时，症状明显好转。',
          prompt: '什么时候可以出门、返工或上学？',
          options: [
            {
              label: '退烧满 24 小时（没吃退烧药）且症状明显好转后，戴口罩、勤洗手、开窗通风再出门',
              verdict: 'good', score: 2,
              delta: { temp: 0, energy: 10, virus: -5 },
              title: '做对了！',
              explain: '退烧满 24 小时且症状明显好转后，传染性大大降低。但恢复期仍要戴口罩、勤洗手、开窗通风，咳嗽打喷嚏时遮住口鼻，保护好身边的人。'
            },
            {
              label: '一退烧就约朋友聚餐庆祝',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 10 },
              title: '不太对哦',
              explain: '刚退烧时仍可能有传染性，聚餐、扎堆容易传染给朋友。再忍几天，等完全恢复再聚更安心。'
            },
            {
              label: '赶紧把落下的运动补回来，跑个五公里',
              verdict: 'bad', score: 0,
              delta: { temp: 0.1, energy: -15, virus: 0 },
              title: '不太对哦',
              explain: '大病初愈，身体还没完全恢复，剧烈运动要缓一缓，可以从散步等轻活动开始。'
            },
            {
              label: '戴口罩太闷了，出门就不戴了',
              verdict: 'bad', score: 0,
              delta: { temp: 0, energy: -5, virus: 5 },
              title: '不太对哦',
              explain: '恢复期还可能有传染性，去人多的地方或乘坐公共交通时，建议戴口罩。'
            }
          ]
        },
        {
          type: 'mini',
          id: 'shield',
          prompt: '出门前防护盾',
          sub: '选出 3 件能挡住病毒的防护措施，填满防护盾！'
        },
        {
          type: 'story',
          id: 'd5s2',
          mood: 'happy',
          title: '预防甲流，记住这几招',
          body: '每年接种流感疫苗是预防流感最有效的方法，建议在流感季前完成接种。平时勤洗手、多通风、咳嗽打喷嚏遮住口鼻、少去人多拥挤的地方，也能帮我们远离病毒。'
        }
      ],
      altChoices: [
        {
          type: 'choice',
          id: 'd5c2',
          mood: 'happy',
          situation: '朋友问：“你都得过甲流了，今年还用打流感疫苗吗？”',
          prompt: '下面哪个回答最科学？',
          options: [
            {
              label: '需要。流感病毒会变异，每年的疫苗也会更新，建议每年接种',
              verdict: 'good', score: 2,
              delta: { temp: 0, energy: 5, virus: -5 },
              title: '做对了！',
              explain: '每年接种流感疫苗是预防流感最有效的方法。病毒会变异，疫苗成分每年也会调整，所以建议每年接种；接种时间可以咨询当地接种点。'
            },
            {
              label: '不用了，得过一次甲流就永远不会再得了',
              verdict: 'bad', score: 0,
              delta: {},
              title: '不太对哦',
              explain: '甲流病毒有不同的型别和变异株，得过一次不代表以后都不会得。'
            },
            {
              label: '打了疫苗就 100% 不会得流感了',
              verdict: 'bad', score: 0,
              delta: {},
              title: '不太对哦',
              explain: '疫苗能大大降低感染和重症风险，但不能保证 100% 不感染。'
            },
            {
              label: '去年打过了，今年就不用再打了',
              verdict: 'bad', score: 0,
              delta: {},
              title: '不太对哦',
              explain: '流感疫苗的保护会随时间减弱，而且每年流行株可能不同，建议每年接种。'
            }
          ]
        }
      ],
      card: {
        id: 'c5',
        icon: 'vaccine',
        title: '康复防护与疫苗',
        detail: '退烧满 24 小时（没有服用退烧药）且症状明显好转后，再返工返校；恢复期戴口罩、勤洗手、开窗通风。每年接种流感疫苗是预防流感最有效的方法，老人、儿童、孕妇和慢性病患者更要重视。'
      }
    }
  ],

  ending: {
    summary: {
      3: '你是合格的抗甲流小达人！用药不踩坑，照护也到位。',
      2: '大部分都做对了！再看看知识卡里的细节，你会更棒。',
      1: '这次踩了不少坑，不过没关系——看完下面 5 张知识卡，下次一定行！'
    },
    warnings: [
      '持续高烧超过 3 天，或退烧后又再次发烧',
      '呼吸急促、呼吸困难、胸痛',
      '精神很差、嗜睡、意识模糊',
      '严重呕吐、腹泻，或出现脱水（口干、尿少）',
      '症状好转后又明显加重',
      '儿童、老人、孕妇、慢性病患者怀疑甲流，应尽早就医'
    ]
  }
};
