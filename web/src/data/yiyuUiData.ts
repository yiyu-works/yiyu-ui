export interface FlagshipSkill {
  id: string;
  num: string;
  name: string;
  title: string;
  tagline: string;
  category: '视觉重构' | '商业转化' | '交互工程' | '推广与验收' | '3D 微缩';
  installCmd: string;
  beforeTitle: string;
  beforeDesc: string;
  afterTitle: string;
  afterDesc: string;
  rules: string[];
  skillExcerpt: string;
  bookGuideLabel: string;
  bookUrl: string;
  interactiveDemo?: boolean;
}

export interface UiCaseItem {
  id: string;
  num: string;
  skillName: string;
  title: string;
  category: '视觉重构' | '交互工程' | '商业转化' | '推广与验收' | '3D 微缩';
  mode: 'demo' | 'script';
  modeLabel: string;
  runtimeNote?: string;
  desc: string;
  image: string;
  prompt: string;
  takeaway: string;
}

export const FLAGSHIP_SKILLS: FlagshipSkill[] = [
  {
    id: 'yiyu-anti-slop',
    num: '01',
    name: 'yiyu-anti-slop',
    title: '去 AI 味视觉重构',
    tagline: '内置 4 套成熟设计 Token 与视觉减法规则，把紫蓝渐变模板变成编辑部级高质感界面。',
    category: '视觉重构',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-anti-slop',
    beforeTitle: '默认 AI 生成（廉价模板味）',
    beforeDesc: '刺眼紫蓝霓虹渐变、到处乱加发光阴影、卡片内边距只有 12px、三个按钮同时抢戏。',
    afterTitle: 'yiyu-anti-slop 约束后',
    afterDesc: '暖白方格纸或黑曜石底色 + 1px 极细边框 + 24px 呼吸留白 + 全屏唯一高对比主按钮。',
    rules: [
      '禁用黑名单：禁止 indigo-to-purple 默认渐变、禁止多余彩色霓虹 box-shadow、禁止每行超过 72ch 的长段文字。',
      '必须先选定 4 套配色配方之一（暖白方格纸 / 黑曜石黄铜 / 瑞士网格 / 暖纸阅读风），严格限定 1 个主强调色。',
      '视觉减法步骤：写完初版后必须做一轮“删边框、拉间距、降级次要按钮”，把视觉噪音砍掉 40%。',
    ],
    skillExcerpt: `---
name: yiyu-anti-slop
description: Strip generic "AI slop" gradients and cramped layouts; apply one of 4 curated editorial palettes with strict whitespace and CTA hierarchy.
---
1. BANNED: purple/blue neon gradients, heavy drop shadows, >2 accent colors, cramped p-3 cards.
2. PICK ONE PALETTE: Warm Graph Paper (#fcfbf7 + #fde68a), Obsidian Brass (#12110f + #e2a856), Swiss Grid (#ffffff + #18181b), or Paper Reader (#faf7f2 + #c25e36).
3. SUBTRACTION PASS: enforce p-6+ card padding, 1px hairline borders, max-w-2xl prose, and exactly ONE primary CTA per viewport.`,
    bookGuideLabel: '配套深读：第 01 章《别让你的网站一股 AI 味》',
    bookUrl: 'https://book.yiyuworks.com/guide/anti-ai-taste',
    interactiveDemo: true,
  },
  {
    id: 'yiyu-saas-landing',
    num: '02',
    name: 'yiyu-saas-landing',
    title: '落地页结构与支付审核自查',
    tagline: '整理独立产品常见的转化卡点与 Creem / Stripe 审核避坑项，内置清晰定价、付费墙与合规条款结构。',
    category: '商业转化',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-saas-landing',
    beforeTitle: '容易踩坑的写法',
    beforeDesc: '空洞的“下一代 AI 平台”口号、找不到定价、混入接单/合作文案导致支付审核被拒。',
    afterTitle: 'yiyu-saas-landing 约束后',
    afterDesc: '首屏直观演示 + 透明买断与边界说明 + 软付费墙 + 完整 Terms/Privacy/一致客服邮箱。',
    rules: [
      '首屏黄金 5 秒规则：用一句话说清“帮谁解决什么问题”，并直接放可体验的产品交互预览，不写空泛口号。',
      '支付审核自查：如果是自助数字产品/SaaS，全站不要混入“定制开发、外包、咨询合作”字样，降低被 MoR 归类为外包服务拒审的风险。',
      '必备 3 件套：真实可用的定价与退款边界说明 + 页脚可点击的 Privacy Policy / Terms of Service + 与支付后台一致的 Support Email。',
    ],
    skillExcerpt: `---
name: yiyu-saas-landing
description: Structure self-serve SaaS landing pages and pre-check common Creem/Lemon Squeezy/Stripe review criteria.
---
1. HERO: Specific value prop + interactive product preview above the fold.
2. COMPLIANCE GUARD: Never mix agency/custom-work/consulting copy into self-serve SaaS sites.
3. REQUIRED FOOTER: Transparent pricing & delivery scope, accessible Terms & Privacy modals/routes, and matching Support Email.`,
    bookGuideLabel: '配套深读：拆解 02《一个人做收费网站怎么接支付》',
    bookUrl: 'https://book.yiyuworks.com/guide/payment-for-indie',
  },
  {
    id: 'yiyu-ai-ux',
    num: '03',
    name: 'yiyu-ai-ux',
    title: 'AI 产品交互体验工程',
    tagline: '解决 AI 对话打字闪烁、抢用户滚动条、15 秒干转圈和断网丢字 4 大真实体验灾难。',
    category: '交互工程',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-ai-ux',
    beforeTitle: '新手接接口的常见写法',
    beforeDesc: '每收到 2 个字就全量重排 Markdown、强行拉回底部、断网直接清空屏幕报红字 Error。',
    afterTitle: 'yiyu-ai-ux 约束后',
    afterDesc: 'rAF 帧级缓冲丝滑上屏、用户上滑即停自动滚动、3 阶段进度文案、断网保留已生成内容并支持续写。',
    rules: [
      '把“收到的原始流”和“屏幕打字展示”解耦：用 30ms/rAF 缓冲消费 chunk，彻底消除未闭合代码块导致的跳变闪烁。',
      '不抢鼠标控制权：仅当用户停在距底部 80px 内时才自动滚动，用户一旦向上滑动立即让出控制权。',
      '优雅降级：超过 1.5s 无首字展示阶段文案；中途断网保留已生成文字，并提供「从断点继续生成」按钮。',
    ],
    skillExcerpt: `---
name: yiyu-ai-ux
description: Production-grade streaming UI, smart auto-scroll, calm waiting states, and network-drop recovery for AI apps.
---
1. SMOOTH STREAMING: Buffer SSE chunks via requestAnimationFrame / 30ms tick; lock historical messages from re-parsing.
2. SMART SCROLL: Auto-scroll only when distanceFromBottom < 80px; pause immediately on user scroll-up.
3. RESILIENCE: Show phased status after 1.5s TTFT; preserve partial output on AbortError with a Resume CTA.`,
    bookGuideLabel: '配套深读：第 02 章《让 AI 对话框像 ChatGPT 一样丝滑》',
    bookUrl: 'https://book.yiyuworks.com/guide/smooth-typing',
  },
  {
    id: 'yiyu-motion-launch',
    num: '04',
    name: 'yiyu-motion-launch',
    title: '产品上线全套宣发工坊 (v3)',
    tagline: '丢一个产品网址，自动录屏并导出 16:9 3D 电影片、9:16 有声/无声竖屏、小红书 3:4 四联套图与 README GIF。',
    category: '推广与验收',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-motion-launch',
    beforeTitle: '传统硬拍推广',
    beforeDesc: '对着镜头说话紧张卡壳、录屏画面模糊不清、剪辑软件调字幕配音花掉一整个周末。',
    afterTitle: 'yiyu-motion-launch v3 实跑后',
    afterDesc: 'Playwright 曲线光标 + 3D 透视拉幕 + 48kHz 立体声配乐与可选 edge-tts 口播，四套交付物一次出齐。',
    rules: [
      '先运行 inspect-page.mjs 侦察真实按钮坐标，再编写分幕 JSON 分镜与 3 套工艺视觉模板（editorial-paper / obsidian-keynote / swiss-bento）。',
      '本地安装 Node + Playwright + FFmpeg 后执行 render-video.mjs，自动生成带 18% 底部安全区的 9:16 竖屏、16:9 横屏 MP4、3:4 套图与 GIF。',
      '每条成片必须过 check-frames.mjs 四格抽帧验片，确认中文字体、圆角画框、音画同步与安全区无遮挡再发布。',
    ],
    skillExcerpt: `---
name: yiyu-motion-launch
description: v3 Product Launch Studio. Exports 16:9 (1080p) cinema demo, 9:16 vertical video (with optional edge-tts), 3:4 XHS carousel, and README GIF.
---
1. node scripts/inspect-page.mjs <url> --out inspect.json
2. node scripts/render-video.mjs storyboard.json --style editorial-paper --formats 16:9,9:16,gif --sfx
3. node scripts/check-frames.mjs output/*-9x16.mp4`,
    bookGuideLabel: '在 GitHub 查看 v3 演示片与全套脚本',
    bookUrl: 'https://github.com/yiyu-works/skills/tree/main/skills/yiyu-motion-launch',
  },
  {
    id: 'yiyu-cover-craft',
    num: '05',
    name: 'yiyu-cover-craft',
    title: '系列精装封面流水线',
    tagline: '解决文章与产品封面画风杂乱、AI 生图写错字问题，锁定全站一致的博物馆级视觉质感。',
    category: '视觉重构',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-cover-craft',
    beforeTitle: '常见生图翻车',
    beforeDesc: '每篇文章封面风格各异像拼盘，让 AI 直接在图里写汉字导致字体扭曲乱码，改标题还得重新出图。',
    afterTitle: 'yiyu-cover-craft 约束后',
    afterDesc: '统一画风无文字纯画面 + 左侧 40% 暗角留白 + 前端叠字排版 + sips 自动压到 100KB 以内秒开。',
    rules: [
      '生图绝对不带字：Prompt 必须严格声明 NO text, NO letters, NO watermarks，标题与角标全部交给前端 HTML/CSS 叠加。',
      '构图留白规则：主体雕塑/隐喻物放在右侧 60%，左侧与左下角留出暗调负空间，配合渐变遮罩保证标题 100% 清晰。',
      '上线压缩规范：生成原图后必须执行尺寸约束与压缩（宽 ≤ 1200px，体积 < 120KB，权限 644），避免官网首屏加载卡顿。',
    ],
    skillExcerpt: `---
name: yiyu-cover-craft
description: Generate cohesive, text-free studio book & product covers with left-side negative space, CSS scrim typography, and web compression.
---
1. TEXT-FREE RULE: Strictly enforce zero text/numbers in generated images; render titles via frontend CSS scrim overlays.
2. COMPOSITION: Place hero 3D object on right 60%; reserve dark negative space on left/bottom-left for crisp legibility.
3. WEB OPTIMIZATION: Resize to max 1200px width, compress < 120KB, and ensure 0644 file permissions before deploy.`,
    bookGuideLabel: '效果实景：查看一鱼手册《第 01–03 章 3D 精装封面》',
    bookUrl: 'https://book.yiyuworks.com',
  },
  {
    id: 'yiyu-browser-qa',
    num: '06',
    name: 'yiyu-browser-qa',
    title: '真浏览器双视口视觉验收',
    tagline: '防止 AI “嘴上说改好了”，上线后却出现图片 403、文字糊成一团或手机端横向溢出。',
    category: '推广与验收',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-browser-qa',
    beforeTitle: '只看构建通过的盲区',
    beforeDesc: '本地 npm run build 绿了就直接部署，结果线上截图文件权限 0600 返回 403、手机端按钮挤换行。',
    afterTitle: 'yiyu-browser-qa 约束后',
    afterDesc: '真浏览器打开桌面(1280px)与手机(390px)双视口，逐一验证零报错、图片 naturalWidth > 0 与无横向溢出。',
    rules: [
      '代码编译通过 ≠ 页面可用：任何视觉或静态资源改动，必须用真实浏览器加载 `networkidle` 并检查实际渲染截图。',
      '静态资源硬检查：自动校验所有 `<img>` 的 HTTP 状态为 200 且 `naturalWidth > 0`，上线前排查 0600 权限导致的 403。',
      '双断点布局检查：同时验证桌面 1280×800 与手机 390×844，确认导航不折行、无横向滚动条、弹窗可正常关闭。',
    ],
    skillExcerpt: `---
name: yiyu-browser-qa
description: Mandatory real-browser visual & network verification across desktop (1280x800) and mobile (390x844) before declaring frontend work done.
---
1. NEVER TRUST BUILD ALONE: Open target URL in a real browser and wait for networkidle.
2. ASSET INTEGRITY: Assert zero console errors, zero failed requests (no 403/404), and every <img> has complete && naturalWidth > 0.
3. DUAL VIEWPORT CHECK: Inspect both 1280x800 and 390x844 for horizontal overflow, clipping, and contrast.`,
    bookGuideLabel: '配套工具：搭配前端交互指南与上线清单使用',
    bookUrl: 'https://book.yiyuworks.com',
  },
  {
    id: 'yiyu-craft-3d',
    num: '07',
    name: 'yiyu-craft-3d',
    title: '3D 手工微缩创作工坊',
    tagline: '4 种手工材质工艺（木艺/卡纸/纸雕/黏土）× 9 套策展色板 × 全离线 Three.js，一次建景输出交互 3D 展台、有声宣传片与小红书套图。',
    category: '3D 微缩',
    installCmd: 'npx skills add yiyu-works/yiyu-craft-3d',
    beforeTitle: '传统 3D 与视频痛点',
    beforeDesc: '依赖公网 CDN、AI 生图与手工剪辑拼接，断网打不开、不同工艺要重建模 4 次，多端画幅适配繁琐。',
    afterTitle: 'yiyu-craft-3d 一键出片后',
    afterDesc: '内置离线 Three.js r187 与程序化立体声配乐，一条命令自动完成双端 WebGL QA、4 张 3:4 套图与 16:9 / 9:16 有声成片。',
    rules: [
      '一景四工艺实时切换：纯代码即可驱动 cardstock / papercut / clay / woodblock 四套纹理与灯光，无需重新建模。',
      '全离线零外部 API 依赖：内置 Three.js r187 与 synth_bgm.py 48kHz 立体声配乐引擎，本地 Chromium 离线即跑。',
      '双端 WebGL 像素方差验收：studio_build.py 自动校验 1280×800 与 390×844 零报错、零溢出与非白屏后批量导出全套物料。',
    ],
    skillExcerpt: `---
name: yiyu-craft-3d
description: Offline-first 3D handcrafted miniature studio with 4 craft styles (cardstock, papercut, clay, woodblock) and full WebGL/Poster/Video pipeline.
---
1. uv run python scripts/scaffold.py ./examples/my-island --craft woodblock --theme yiyu-paper
2. uv run --with playwright --with pillow --with numpy python scripts/studio_build.py ./examples/my-island --exports qa,posters,video16x9,video9x16,gif`,
    bookGuideLabel: '打开 GitHub 仓库与 1080p 演示片',
    bookUrl: 'https://github.com/yiyu-works/yiyu-craft-3d',
    interactiveDemo: true,
  },
];

export const WORKBENCH_CASES: UiCaseItem[] = [
  {
    id: 'anti-slop-lab',
    num: '01',
    skillName: 'yiyu-anti-slop',
    title: 'AI 味对比重构台',
    category: '视觉重构',
    mode: 'demo',
    modeLabel: '在线交互模拟',
    desc: '在浏览器里现场对比「默认紫蓝渐变」与 4 套编辑部配色，并可复制整套 CSS 变量。',
    image: '/covers/cover-01.jpg',
    takeaway: '用 1px 细边框 + 24px 留白 + 单一主按钮，快速洗掉常见 AI 模板感',
    prompt:
      '去掉默认紫蓝渐变与发光阴影，改用暖白方格纸 (#fcfbf7) 或黑曜石 (#12110f) 底色，卡片统一使用 1px 细边框和 p-6 内边距，只保留 1 个高对比主行动按钮。',
  },
  {
    id: 'streaming-lab',
    num: '02',
    skillName: 'yiyu-ai-ux',
    title: '丝滑 AI 流式对话工作台',
    category: '交互工程',
    mode: 'demo',
    modeLabel: '在线交互模拟',
    desc: '模拟对比裸调 setState 闪烁与 rAF 缓冲上屏，测试“模拟断网 → 保留字数并断点续写”。',
    image: '/covers/cover-02.jpg',
    takeaway: '网络断掉绝不清空屏幕，保留已生成内容并提供续写按钮',
    prompt:
      '把 SSE 收到的原始 chunk 与屏幕逐字渲染解耦，使用 requestAnimationFrame 缓冲上屏；仅在距底部 <80px 时自动滚屏；断网时保留已生成文字并提供从断点续写按钮。',
  },
  {
    id: 'paywall-lab',
    num: '03',
    skillName: 'yiyu-saas-landing',
    title: 'SaaS 定价与支付审核自查台',
    category: '商业转化',
    mode: 'demo',
    modeLabel: '在线交互模拟',
    desc: '预览中文买断与海外定价展示方式、服务端截断付费墙结构，以及 Creem / Stripe 常见审核自查清单。',
    image: '/covers/cover-03.jpg',
    takeaway: '严格区分自助产品与外包文案，页脚带齐条款、隐私和一致支持邮箱',
    prompt:
      '在长文关键处设置服务端校验的软付费墙，定价卡片写清交付范围、买断口径与退款边界，并在页脚提供可点击的 Terms、Privacy 与一致的 Support Email。',
  },
  {
    id: 'waiting-lab',
    num: '04',
    skillName: 'yiyu-ai-ux',
    title: 'AI 等待体验与骨架屏实验室',
    category: '交互工程',
    mode: 'demo',
    modeLabel: '在线交互模拟',
    desc: '8 秒等待体验对比：干转圈 Loading vs 3 阶段进度文案 + 呼吸骨架屏占位。',
    image: '/previews/ui-focus.png',
    takeaway: '超过 1.5 秒无首字时，用阶段进度提示 + 骨架占位减少用户误以为卡死离开',
    prompt:
      '对于耗时 5~15 秒的 AI 任务，用「理解上下文 → 构思结构 → 精细排版」3 阶段文案替代纯转圈图标，并用等比例骨架屏提前撑住高度，任务完成时同步更新标签页标题。',
  },
  {
    id: 'motion-lab',
    num: '05',
    skillName: 'yiyu-motion-launch',
    title: '产品上线宣发分镜预览器 (v3)',
    category: '推广与验收',
    mode: 'script',
    modeLabel: '含 v3 有声/套图引擎',
    runtimeNote:
      '当前弹窗为分镜与安全区模拟；若需实际录出 16:9 / 9:16 有声 MP4、3:4 小红书套图与 GIF，请在本地搭配 Node + Playwright + FFmpeg 运行 yiyu-motion-launch v3。',
    desc: '预览 9:16 小红书竖屏（底部 18% 安全区）与 16:9 横屏三段节奏，配套本地 48kHz 立体声合成与口播脚本。',
    image: '/covers/cover-02.jpg',
    takeaway: '页面负责看清分镜节奏，本地运行 yiyu-motion-launch v3 一次导出全套上线视频与套图',
    prompt:
      '运行 yiyu-motion-launch 的 inspect-page.mjs 与 render-video.mjs，自动录制目标网页前后对比并导出 16:9 / 9:16 有声片、小红书 3:4 四联套图与 GIF。',
  },
  {
    id: 'cover-lab',
    num: '06',
    skillName: 'yiyu-cover-craft',
    title: '精装封面与安全区排版器',
    category: '视觉重构',
    mode: 'demo',
    modeLabel: '在线交互模拟',
    desc: '演示如何在 3D 纯画面底图上改标题、调左侧暗角遮罩浓度，理解“生图无字 + 前端叠字”工作流。',
    image: '/covers/cover-01.jpg',
    takeaway: '生图绝对不带字，左侧 40% 留暗角负空间交给前端叠加锐利文字',
    prompt:
      'AI 生图 Prompt 严禁包含任何文字与数字，主体 3D 隐喻放在右侧 60%，左侧留暗调负空间；前端用渐变遮罩叠放章节角标与标题，图片压至 1200px 宽与 100KB 以内。',
  },
  {
    id: 'craft-3d-lab',
    num: '07',
    skillName: 'yiyu-craft-3d',
    title: '3D 手工微缩岛实时切换台',
    category: '3D 微缩',
    mode: 'demo',
    modeLabel: '真 3D 实时交互',
    desc: '直接操作线上 Three.js《一鱼海岛工坊》：现场切换榫卯木艺、水彩卡纸、镂空纸雕、黏土毛毡四工艺，或一键播放 18 秒有声演示片。',
    image: '/previews/craft-woodblock.jpg',
    takeaway: '全离线 Three.js + 四套手工工艺引擎，一次建景衍生交互 3D 展台、双画幅视频与小红书套图',
    prompt:
      '使用 yiyu-craft-3d 的 scaffold.py 与 studio_build.py，零外网 CDN 构建可交互 3D 微缩场景并自动导出 3:4 套图、48kHz 立体声配乐与 16:9 / 9:16 MP4。',
  },
];
