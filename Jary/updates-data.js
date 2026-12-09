/* ==========================================================================
   动态栏目的内容 —— 只改这个文件就能发新动态，页面一行都不用动。
   --------------------------------------------------------------------------
   一条动态长这样：

     {
       date: '2026-09-22',          // 必填，YYYY-MM-DD；页面按它倒序排，写哪儿都行
       kind: { zh: '公告', en: 'Announcement' },   // 可选，日期后面的小红标签
       title: { zh: '...', en: '...' },            // 必填
       text: '第一段。\n\n第二段。',                // 可选，空一行就分成两段
       images: [                     // 可选，放几张都行；1 张铺满，2 张以上并排
         {
           src: 'assets/updates/xxx.svg',   // 路径从 Jary/ 目录写起
           alt: '图片说明（读屏用，写中文就行）',
           caption: { zh: '图注', en: 'Caption' }   // 可选
         }
       ],
       videos: [                     // 可选，字段跟 images 一样，另外多一个 poster
         {
           src: 'assets/updates/xxx.mp4',   // 竖拍/横拍都行，页面按原始比例放
           poster: 'assets/updates/xxx-poster.webp',  // 可选，点播放之前看到的那一帧
           alt: '视频说明（读屏用）',
           caption: { zh: '图注', en: 'Caption' }     // 可选
         }
       ],
       link: { href: 'games.html', label: { zh: '去游戏厅', en: 'To the game room' } }  // 可选
     }

   正文（text）照上面这样写成 { zh, en } 两段，中英各一份最好 —— 期刊里其他文案
   都是双语，只写中文的话切到 EN 会看到「英文标题 + 中文正文」，很突兀。
   真赶时间只写一边也行：缺的那边会自动用另一边顶上，至少不会留空。
   纯字符串就是中英共用同一句（日期、代码这类不需要翻译的才这么写）。
   图片放在 Jary/assets/updates/，详见那个目录里的 README。
   ========================================================================== */
export const UPDATES = [
  {
    date: '2026-11-22',
    kind: { zh: '观测记录', en: 'Field note' },
    title: { zh: '大提琴的新玩法五连发', en: 'Five new ways to abuse a cello' },
    text: {
      zh: '排练厅里连拍的五段，带声音，点开就能听，音量自己调。',
      en: 'Five clips straight from the rehearsal hall — with sound. Press play and set the volume '
        + 'however you like.'
    },
    videos: [
      {
        src: 'assets/updates/2026-11-22-jary-cello-1.mp4',
        poster: 'assets/updates/2026-11-22-jary-cello-1-poster.webp',
        alt: '排练厅里：JARY 抱着大提琴把它端起来，琴身侧对着镜头，他跟着挪了两步',
        caption: { zh: '把琴端起来', en: 'Hoisting the cello' }
      },
      {
        src: 'assets/updates/2026-11-22-jary-cello-2.mp4',
        poster: 'assets/updates/2026-11-22-jary-cello-2-poster.webp',
        alt: '排练厅里：JARY 把大提琴扛在肩上走来走去，琴头翘在脑袋旁边，他边走边笑',
        caption: { zh: '扛在肩上走来走去', en: 'Shouldered, strolling about' }
      },
      {
        src: 'assets/updates/2026-11-22-jary-cello-3.mp4',
        poster: 'assets/updates/2026-11-22-jary-cello-3-poster.webp',
        alt: '排练厅里：JARY 握着大提琴的琴颈来回大幅度抡动，琴身几乎横过来，动作像在耍兵器',
        caption: { zh: '抡起来了', en: 'Swinging it about' }
      },
      {
        src: 'assets/updates/2026-11-22-jary-cello-4.mp4',
        poster: 'assets/updates/2026-11-22-jary-cello-4-poster.webp',
        alt: '排练厅里：JARY 一次次把大提琴举过头顶再放下来，反复好几轮，脚下跟着小碎步挪',
        caption: { zh: '举过头顶', en: 'Over the head' }
      },
      {
        src: 'assets/updates/2026-11-22-jary-cello-5.mp4',
        poster: 'assets/updates/2026-11-22-jary-cello-5-poster.webp',
        alt: '排练厅里：JARY 把大提琴竖着抱在身前，琴身挡在胸前，他对着镜头站定摆姿势',
        caption: { zh: '竖着抱一会儿', en: 'Held upright for a while' }
      }
    ]
  },
  {
    date: '2026-11-16',
    kind: { zh: '观测记录', en: 'Field note' },
    title: { zh: 'Jary 又蹦起来了', en: 'Jary is bouncing again' },
    text: {
      zh: '走廊里没有音乐，他自己蹦出了节奏。',
      en: 'No music in the corridor — he found the rhythm anyway.'
    },
    images: [
      {
        src: 'assets/updates/2026-11-16-jary-bounce.gif',
        alt: '室内走廊：JARY 穿米白短袖、深色长裤，笑着半蹲又起身，手臂来回摆；身后是木门、'
          + '白色桌椅，椅子上搭着一个黑色背包',
        caption: { zh: '笑着蹦，蹦着笑', en: 'Bouncing while laughing, laughing while bouncing' }
      }
    ]
  },
  {
    date: '2026-09-27',
    kind: { zh: '往日回忆', en: 'Remember when' },
    title: { zh: '往日回忆：Jary 在清华', en: 'Remember when: Jary at Tsinghua' },
    images: [
      {
        src: 'assets/updates/2026-09-27-tsinghua.webp',
        alt: '清华园校门外：JARY 穿着浅蓝印花羽绒服、背着双肩包，头戴 TSU 1896 帽子；身后是二校门，'
          + '旁边停着一辆黄色共享单车，游客往来，天很蓝',
        caption: { zh: '在清华', en: 'At Tsinghua' }
      }
    ]
  },
  {
    date: '2026-09-27',
    kind: { zh: '观测记录', en: 'Field note' },
    title: { zh: '大提琴躺在 Jary 的身上', en: 'The cello is lying on Jary' },
    images: [
      {
        src: 'assets/updates/2026-09-27-cello.webp',
        alt: '排练厅里：JARY 躺在地板上拉琴，红棕色大提琴横在胸前压在身上，白色琴盒立在旁边的镜子里',
        caption: { zh: '大提琴躺在 Jary 的身上', en: 'The cello lies on Jary' }
      }
    ]
  },
  {
    date: '2026-09-22',
    kind: { zh: '观测记录', en: 'Field note' },
    title: { zh: 'JARY 说：大家好！', en: 'JARY says: hello, everyone!' },
    /* 这条没有正文：话就一句，当标题更醒目。想把它挪到正文里，
       就把 title 换成一个短标题，再给这里补一个 text。 */
    images: [
      {
        src: 'assets/updates/2026-09-22-cap.webp',
        alt: '室内：JARY 戴着鸭舌帽，帽子上夹着一台小相机',
        caption: { zh: '帽子上别了一台相机', en: 'A camera clipped onto the cap' }
      },
      {
        src: 'assets/updates/2026-09-22-bike.webp',
        alt: 'JARY 骑着蓝色共享单车，停在树荫底下',
        caption: { zh: '骑着那辆蓝色共享单车', en: 'Out on the blue shared bike' }
      },
      {
        src: 'assets/updates/2026-09-22-scooters.webp',
        alt: 'JARY 坐在共享单车上手托着腮，四周停满电动车',
        caption: { zh: '停下来，手托着腮', en: 'Stopped, chin in hand' }
      }
    ]
  },
  {
    date: '2026-09-22',
    kind: { zh: '公告', en: 'Announcement' },
    title: { zh: '游戏厅开张', en: 'The game room opens' },
    text: {
      zh: '第一号小游戏《JARY 逃离奶龙》开放试玩：奶龙在身后穷追不舍，跳过课桌、书堆与垃圾桶，'
        + '滑铲躲开贴地飞来的纸飞机，顺手捡走小红花把距离重新拉开。\n\n'
        + '游戏厅是本刊的非学术栏目，画风卡通校园，里面的数据不作数，请勿引用。',
      en: 'The first mini-game, JARY Escapes Nailong, is open for play: Nailong is right behind you — '
        + 'vault the desks, book piles and bins, slide under the paper planes skimming in low, and grab '
        + 'the little red flowers to open up the gap again.\n\n'
        + 'The game room is this journal’s non-academic section, drawn in a cartoon campus style. '
        + 'Nothing in it is data; please do not cite it.'
    },
    link: { href: 'games.html', label: { zh: '去游戏厅', en: 'To the game room' } }
  },
  {
    date: '2026-09-21',
    kind: { zh: '创刊', en: 'Launch' },
    title: { zh: '创刊号出版', en: 'Inaugural issue published' },
    text: {
      zh: '《JARY行为研究》创刊号今日出版。本期确立以 JARY 为唯一研究对象的长期观察框架，'
        + '并公布四项核心研究计划：行为机理、动态观测、认知分析、网络符号交互。\n\n'
        + '创刊社论《为什么是 JARY》说明了一件事：行为不是孤立事件，而是习惯、语言、环境与网络符号'
        + '共同构成的连续系统。本刊长期记录这个系统，不预设结论，也不遗漏微小变化。',
      en: 'The inaugural issue of JARY Behavior Research is out today. It establishes a longitudinal '
        + 'framework centered on JARY as its only subject, and sets out four core research programmes: '
        + 'behavioral mechanisms, longitudinal observation, cognitive analysis, and interaction with '
        + 'internet symbols.\n\n'
        + 'The founding editorial, “Why JARY”, makes one point: behavior is not an isolated event but a '
        + 'continuous system of habit, language, environment and internet symbolism. The journal records '
        + 'that system over time, without predetermined conclusions and without missing small changes.'
    },
    images: [
      {
        src: 'assets/updates/inaugural-plate.svg',
        alt: '创刊号匾额：红色块上的 JARY 字样与创刊日期',
        caption: { zh: '创刊号 · Volume 1, Issue 1', en: 'Inaugural issue · Volume 1, Issue 1' }
      }
    ],
    link: { href: 'index.html#current', label: { zh: '看本期', en: 'View the issue' } }
  },
  {
    date: '2026-09-26',
    kind: { zh: '观测记录', en: 'Field note' },
    title: {
      zh: 'JARY 说：欢迎来大JARY转转转排练厅',
      en: 'JARY says: come spin-spin-spin at Big JARY’s rehearsal room'
    },
    text: {
      zh: '椅子一转就停不下来，胳膊张成一条线找平衡，身后那面排鼓也跟着晃。',
      en: 'Once the chair starts turning it will not stop — arms out flat for balance, the drum behind '
        + 'swaying along with every round.'
    },
    images: [
      {
        src: 'assets/updates/2026-09-26-jary-spin.gif',
        alt: '排练厅里：JARY 坐在转椅上张开双臂，连人带椅子转了一圈又一圈，身后立着红金两面的排鼓',
        caption: { zh: '转椅才是主角', en: 'The swivel chair steals the scene' }
      }
    ]
  },
  {
    date: '2026-09-30',
    kind: { zh: '观测记录', en: 'Field note' },
    title: {
      zh: 'Jary 将军指挥苏德前线战局',
      en: 'General Jary commands the front'
    },
    /* 前线几句话，空一行分两段：前面是战报，最后一句是对着地图犯愁 */
    text: {
      zh: '「我火车和卡车全都炸没了」\n\n'
        + '「德国空军的骇人轰炸」\n\n'
        + '「你看极度舒适的战线」\n\n'
        + '「但我火车和卡车炸没了补给怎么办」',
      en: '“My trains and trucks are all bombed to bits.”\n\n'
        + '“The Luftwaffe’s bombing is terrifying.”\n\n'
        + '“Look at that front line — extremely satisfying.”\n\n'
        + '“But with my trains and trucks bombed, how am I supposed to supply anything?”'
    },
    images: [
      {
        src: 'assets/updates/2026-09-30-jary-general.webp',
        alt: '室内：JARY 穿米白短袖坐在笔记本前，身后大屏上是东线战局的战略地图，'
          + '地图上密布部队番号与防线，屏幕下方一排将领头像',
        caption: { zh: '22:00，1941 年 10 月 18 日', en: '22:00, 18 October 1941' }
      },
      {
        src: 'assets/updates/2026-09-30-jary-general-tokyo.webp',
        alt: '室内：JARY 换上一身挂满勋章绶带的苏军将官制服坐在笔记本前，身后大屏弹出 World News 报纸，'
          + '标题是攻克东京的消息，下方一排将领头像',
        caption: { zh: '东京陷落，Jary 神了', en: 'Tokyo has fallen — Jary is a legend' }
      }
    ]
  },
  {
    date: '2026-12-09',
    kind: { zh: '观测记录', en: 'Field note' },
    title: {
      zh: '大艺展后台：Jary 换了发型',
      en: 'Backstage at the art exhibition: Jary’s new hairstyle'
    },
    text: {
      zh: '大艺展后台。黑西装、白衬衫、黑领带，一样不少。听见有人喊他，他回过头，'
        + '笑得跟平时没什么两样。\n\n'
        + '身后有人低头看手机，有人抬手弄头发。上场前的那几分钟，大概都是这样。',
      en: 'Backstage at the National College Student Art Exhibition: black suit, white shirt, '
        + 'black tie, all in order. Someone calls his name, he turns around, and the smile is '
        + 'the same as always.\n\n'
        + 'Behind him someone is checking a phone, someone else is fixing their hair. '
        + 'The last few minutes before going on probably always look like this.'
    },
    images: [
      {
        src: 'assets/updates/2026-12-09-art-exhibition.webp',
        alt: '大艺展后台：JARY 穿黑色西装、白衬衫，系黑领带，坐在椅子上回头冲镜头笑；'
          + '身后站着两位穿黑西装的男生，其中一位拿着手机，右侧一位穿浅黄色衣裙的女生'
          + '正抬手整理头发，画面前景是一块反光的台面',
        caption: { zh: '上场前', en: 'Before going on' }
      }
    ]
  }
];
