/* ==========================================================================
   站点内容数据 —— 只改这个文件就能更新全站文案，无需碰 HTML。
   首页只显示前几条，杂谈页 / 作品页显示全部（由 data-limit 控制）。
   ========================================================================== */
window.SITE_DATA = {

  /* —— 首屏感触句：文字出现 / 消失，中间留出阅读时间 ——
     暂时只留《蝇王》那一句，其余三句注释在 items 里；
     恢复时把那层块注释去掉、并补回前一条后面的逗号，就回到原来的轮播。 */
  quotes: {
    reading: { perChar: 260, min: 4500, max: 14000 },  /* 每字毫秒 / 下限 / 上限 */
    fade: 700,      /* 与 CSS --slow 一致 */
    gap: 600,       /* 完全消失后到下一句出现的留白 */
    items: [
      /* 这句的正文里有撇号，所以整串用双引号写，免得在单引号里到处转义 */
      { text: "Maybe there is a beast... maybe it's only us.", source: 'William Golding 《Lord of the Flies》' },

      /* —— 暂时撤下来的三句，恢复时去掉这层注释即可 ——
      { text: '只要你不停地向上走，一级级楼梯就没有尽头，在你向上走的脚下，它们也在向上长。', source: '卡夫卡《律师》' },
      { text: 'The obstacles in your path define the path.\n道有坎坷方知路正，人无历练原力难成。 ', source: 'Star Wars Jedi：Fallen Order' },
      { text: '亲爱的朋友，灰色的理论到处都有，\n而生活的金树长青。', source: 'Mephistopheles in 《Faust》' },
      */
    ]
  },

  /* —— 杂谈：按时间倒序，最新的排最前 ——
     url 留空表示还没发布，页面会显示「尚未发布」而不是给一个死链接。 */
  essays: [
    {
      date: '2026-11-16',
      title: '谈肖松音诗',
      tag: '练琴',
      excerpt: '读完屠格涅夫的《胜利之爱之歌》，终于听懂这首曲子。',
      url: 'essays/chausson-poeme.html'
    },
    {
      date: '2026-09-24',
      title: '到底如何练好节奏啊？',
      tag: '练琴',
      excerpt: '点击来看笨人不会的节奏型。',
      url: 'essays/rhythm.html'
    },
    {
      date: '2026-09-21',
      title: '开始写点什么',
      tag: '随笔',
      excerpt: '一直觉得要等想清楚了再写，后来发现写作本身就是想清楚的过程。所以先把第一篇放上来。',
      url: ''
    },
    {
      date: '2026-09-18',
      title: 'JBR 创刊',
      tag: '项目',
      excerpt: 'Jary真神了',
      url: 'Jary/index.html'
    },
    {
      date: '2026-09-12',
      title: '看到的快去练琴',
      tag: '练琴',
      excerpt: '',
      url: ''
    },
  ],

  /* —— 杂谈的分类标签 ——
     现在是空的，所以杂谈页不显示筛选栏，就是一条干净的时间线。
     以后写文章想分类了，把分类名写进来，筛选栏会自己长出来：
       essayTags: ['随笔', '项目'],
     条目上的 tag 要跟这里对得上；对不上的条目只在「全部」里露面。
     清单里先摆一个还没有内容的分类也没关系，它会显示 0 篇。 */
  essayTags: [],

  /* —— 作品：tag 决定它落在作品页的哪个分类下，取值见下面的 workTags ——
     排在最前的三件会出现在首页「精选内容」里（首页容器上写着 data-limit="3"），
     所以新东西放前面，旧的往下沉。
     url 留空表示筹备中。 */
  works: [
    {
      /* 一件图片作品：点进去整页只有那一张图，所以这一条不写说明文字，
         卡片上只留标题和状态。 */
      title: '奶士德',
      meta: '已完成',
      tag: '图像',
      url: 'naishide/index.html'
    },
    {
      title: '船舶结构力学可视化展示',
      text: '把课本上的船体结构力学做成能动手的演示：拖动滑块改参数，当场看挠曲线、弯矩图和截面应力怎么变。一个专题一个页面，慢慢往里加。',
      meta: '长期更新',
      tag: '学习',
      url: 'ship-structure/index.html'
    },
    {
      title: 'JBR 行为研究',
      text: '一份专注于单一特定个体的双语行为学观察期刊，严谨记录，科学分析。',
      meta: '长期更新',
      tag: '其他',
      url: 'Jary/index.html'
    },
    {
      title: '个人主页',
      text: '就是你现在看到的这个站。纯静态、零依赖、无构建步骤，可直接由 GitHub Pages 发布。',
      meta: '已完成',
      tag: '其他',
      url: 'index.html'
    },
    {
      title: '练琴记录工具',
      text: '想把每次练习的时长、段落和感受记下来，看看长期的曲线长什么样。',
      meta: '筹备中',
      tag: '其他',
      url: ''
    }
  ],

  /* —— 作品的分类标签 ——
     这五个的顺序就是作品页筛选栏上按钮的顺序，先定下来不再从条目上推导：
     以后加作品时，把 tag 写成下面其中一个，它就自动归到那一类。 */
  workTags: ['声音', '图像', '学习', '科研', '其他'],

  /* —— 「船舶结构力学可视化展示」那一页收的专题小项目 ——
     往 demos 里添一条，卡片就自己长出来，ship-structure/index.html 不用动。
     url 跟作品列表一样从站点根目录写起；那页在子目录里，靠自己的
     data-url-prefix="../" 接回相对路径。
     加新演示的完整步骤见 ship-structure/README.md。 */
  shipStructure: {
    demos: [
      {
        title: '带板（附连翼板）展示',
        text: '骨架不能单独受力：受压的板会失稳，算截面时只取其中一条参与抗弯，这就是「带板」。拖动载荷 q 与有效宽度 b_e，看组合 T 型截面的挠曲线、弯矩图和应力分布跟着变。',
        meta: '交互演示',
        url: 'ship-structure/plate-demo.html'
      }
    ]
  },

  /* —— 练琴 ——
     intro：页头右侧的方形图；留空则只显示一个空占位方块。
     stages：切换标签的顺序与标题都取自这里，加一项就多一个标签。
       title 必填；composer / note / image / alt 都可省略，省略了就不渲染那一部分。
       note 是曲目下面的一小段话；想写好几段就写成数组，一段渲染成一个段落，
       第一段在最上面（空字符串的段落会被跳过）。
       image 是每条曲目右侧的横向图；留空则只显示占位框。
       alt 是给读屏和「图挂了」时看的说明，不写就退回用 title 顶上。
       listening 是「最近在听」的参考录音，数组，每项 { label, url, title }：
         label 是链接上显示的名字，url 是外链地址，title 可选，鼠标悬停时
         显示完整曲名（视频页那种带演奏者和作品的标题就放这儿）。
         没写 url 的项渲染成纯文字，不给死链接。
     图片统一放在 assets/practice/，路径从站点根目录写起，详见该目录的 README。 */
  practice: {
    intro: { image: '', alt: '练琴' },
    stages: [
      {
        stage: '在练',
        items: [
          { title: 'Op.28·引子与回旋随想曲', composer: '圣-桑', image: '' },
          { title: 'K.216·G大调第三小提琴协奏曲', composer: '莫扎特', image: '' },
          { title: 'BWV1001·Adagio 柔板', composer: 'J.S.巴赫',
            note: '对我而言问题首先在于节奏，然后是和弦，最后才是音乐性',
            image: 'assets/practice/bwv1001adagio.webp',
            alt: 'BWV1001 柔板开头的谱例：Adagio 速度标记与开头的和弦' },
        ]
      },
      {
        stage: '想练',
        items: [
          { title: 'Op.1 No.15·随想曲', composer: '帕格尼尼', image: '' },
          { title: 'Op.1 No.17·随想曲', composer: '帕格尼尼', image: '' },
          { title: 'Op.1 No.21·随想曲', composer: '帕格尼尼', image: '' },
          { title: 'Op.18 No.2·随想曲', composer: '维尼亚夫斯基', image: '' },
          { title: 'Op.18 No.4·随想曲', composer: '维尼亚夫斯基', image: '' },
          { title: '恰空舞曲', composer: 'J. S. 巴赫', note: '或许等adagio练完了可以严肃的尝试下？', image: '' },
        ]
      },
      {
        stage: '已练',
        items: [
          { title: 'Op.1 No.13·随想曲', composer: '帕格尼尼', image: '' },
          { title: 'Op.1 No.20·随想曲', composer: '帕格尼尼', image: '' },
          { title: 'Op.47·D小调小提琴协奏曲·第二乐章', composer: '西贝柳斯',
            note: '如何演绎其冷峻的悲痛和深沉的内省？',
            listening: [
              { label: '海菲兹',
                title: '【小提琴大师海菲兹演奏 西贝柳斯d小调小提琴协奏曲】',
                url: 'https://www.bilibili.com/video/BV1Fv411Y7tF/?share_source=copy_web&vd_source=68815c4d1d2284d5d879dc1611d316c4' },
              { label: '康珠美',
                title: '【康珠美演奏 西贝柳斯小提琴协奏曲（完整版）】',
                url: 'https://www.bilibili.com/video/BV17i4y1B79f/?share_source=copy_web&vd_source=68815c4d1d2284d5d879dc1611d316c4' }
            ],
            image: 'assets/practice/sibelius_op47.webp',
            alt: '西贝柳斯 D 小调小提琴协奏曲 Op.47 第二乐章开头：Adagio di molto 速度标记，独奏声部在 G 弦上进入（sul G，mf sonore ed espress.）' },
          { title: 'Op.12 No.1·D大调小提琴奏鸣曲', composer: '贝多芬',
            note: ['听Szigeti真是有品吧',
                   '克服自己过去形成的错误习惯和本能很困难。'],
            listening: [
              { label: 'Szigeti',
                title: '【名版】贝多芬小提琴奏鸣曲全集-Szigeti/Arrau',
                url: 'https://www.bilibili.com/video/BV1Ed4y1G7nb/?share_source=copy_web&vd_source=68815c4d1d2284d5d879dc1611d316c4' },
              { label: 'Noah',
                title: 'Noah Bendix-Balgley & 贝多芬-D大调第一小提琴奏鸣曲｜Beethoven-Violin Sonata No.1 D major op.12',
                url: 'https://www.bilibili.com/video/BV1aS4y157kp/?share_source=copy_web&vd_source=68815c4d1d2284d5d879dc1611d316c4' },
              { label: '杜梅',
                title: '【贝多芬/杜梅】D大调第一小提琴奏鸣曲 Op.12/1',
                url: 'https://www.bilibili.com/video/BV1Uv4y1U7fz/?share_source=copy_web&vd_source=68815c4d1d2284d5d879dc1611d316c4' }
            ],
            image: 'assets/practice/beethoven_op12.webp',
            alt: '贝多芬 D 大调小提琴奏鸣曲 Op.12 No.1 开头：Allegro con brio 速度标记与独奏声部的进入' },
          { title: 'E小调小提琴协奏曲·第一乐章', composer: '门德尔松',
            note: '虽说已经练完，但是想要完整演奏可能并非短期可行',
            image: 'assets/practice/mendelssohn_op64.webp',
            alt: '协奏曲第一乐章开头独奏声部的谱例' }
        ]
      }
    ]
  },

  /* —— 联系方式 —— 首页和「关于」页都渲染这一份 */
  contact: [
    { label: '邮箱', value: '1434582884@qq.com' },
    { label: 'GitHub', value: 'AndySGZ', url: 'https://github.com/AndySGZ' },
    { label: '微信', value: '不便透露:)' }
  ]
};
