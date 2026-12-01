export interface FlagshipSkill {
  id: string;
  num: string;
  name: string;
  title: string;
  tagline: string;
  category: '视觉重构' | '商业转化' | '交互工程' | '推广与验收';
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
  category: '视觉重构' | '交互工程' | '商业转化' | '推广与验收';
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
    bookUrl: 'https://book.yiyuworks.com',
    interactiveDemo: true,
  },
  {
    id: 'yiyu-saas-landing',
    num: '02',
    name: 'yiyu-saas-landing',
    title: '高转化落地页与支付过审架构',
    tagline: '专治独立产品“没人买单”与“被 Creem / Stripe 拒审”，内置落地页骨架与合规条款页脚。',
    category: '商业转化',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-saas-landing',
    beforeTitle: '容易踩坑的写法',
    beforeDesc: '空洞的“下一代 AI 平台”口号、找不到定价、混入接单/合作文案导致支付审核被拒。',
    afterTitle: 'yiyu-saas-landing 约束后',
    afterDesc: '首屏可试玩 Demo + 锚点定价对比 + 软付费墙 + 完整 Terms/Privacy/一致客服邮箱过审结构。',
    rules: [
      '首屏黄金 5 秒规则：用一句话说清“帮谁省什么时间”，并直接放可体验的产品交互预览，不写假大空口号。',
      '支付过审铁律：如果是自助数字产品/SaaS，全站严禁出现“定制开发、外包、咨询合作”字样，避免触发 MoR 拒审。',
      '必备 3 件套：明码标价卡片 + 页脚可点击的 Privacy Policy / Terms of Service + 与支付后台一致的 Support Email。',
    ],
    skillExcerpt: `---
name: yiyu-saas-landing
description: Build conversion-focused SaaS landing pages that pass Creem/Lemon Squeezy/Stripe reviews on the first try.
---
1. HERO: Specific value prop + interactive product preview above the fold.
2. COMPLIANCE GUARD: Never include agency/custom-work/consulting copy on self-serve SaaS sites.
3. REQUIRED FOOTER: Visible pricing, accessible Terms of Service & Privacy Policy modals/routes, and exact matching Support Email.`,
    bookGuideLabel: '配套深读：拆解 02《一个人做收费网站怎么接支付》',
    bookUrl: 'https://book.yiyuworks.com',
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
    bookUrl: 'https://book.yiyuworks.com',
  },
  {
    id: 'yiyu-motion-launch',
    num: '04',
    name: 'yiyu-motion-launch',
    title: '15 秒无声产品发布短片',
    tagline: '不会剪辑、不想露脸口播？用代码自动化录制网站 Before/After 交互，直接出小红书/X 推广视频。',
    category: '推广与验收',
    installCmd: 'npx skills add yiyu-works/skills --skill yiyu-motion-launch',
    beforeTitle: '传统硬拍推广',
    beforeDesc: '对着镜头说话紧张卡壳、录屏画面模糊不清、剪辑软件调字幕花掉一整个周末。',
    afterTitle: 'yiyu-motion-launch 约束后',
    afterDesc: 'Playwright 脚本精准点按网页交互 + 3 段式黄金节奏（0-3s 丑界面钩子 → 3-12s 一键变高级 → 12-15s 品牌落版）。',
    rules: [
      '黄金 15 秒三段结构：前 3 秒展示痛点/丑现状留人，中间 9 秒一镜到底丝滑点击交互对比，最后 3 秒定格品牌名与网址。',
      '双比例输出规范：同时输出 9:16 竖屏（小红书/抖音）与 16:9 横屏（X/Twitter），字幕安全区留足底部 18% 空间。',
      '零口播原则：用高对比度 10 字以内短字幕 + 鼠标高亮圆圈替代人声解说，信息密度更高且极易跨平台分发。',
    ],
    skillExcerpt: `---
name: yiyu-motion-launch
description: Scripted 15s silent product demo videos (Before/After UI capture + punchy captions) for X and Xiaohongshu.
---
1. STRUCTURE: 0-3s Pain Hook (Before) -> 3-12s Live Interactive Click Walkthrough -> 12-15s Brand & URL Endcard.
2. FORMATS: Export 1080x1920 (9:16 vertical) and 1920x1080 (16:9 landscape) at 60fps via Playwright + FFmpeg.
3. NO VOICEOVER NEEDED: High-contrast cursor ripple + max-10-char kinetic captions.`,
    bookGuideLabel: '配套实操：主站 03 板块《Yiyu Motion 宣传片管线》',
    bookUrl: 'https://yiyuworks.com',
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
];

export const WORKBENCH_CASES: UiCaseItem[] = [
  {
    id: 'anti-slop-lab',
    num: '01',
    skillName: 'yiyu-anti-slop',
    title: 'AI 味对比重构台',
    category: '视觉重构',
    desc: '现场对比“默认紫蓝渐变”与 4 套高质感编辑部配色，一键复制整套 CSS 变量。',
    image: '/covers/cover-01.jpg',
    takeaway: '用 1px 细边框 + 24px 留白 + 单一主按钮，30 秒洗掉 AI 模板感',
    prompt:
      '去掉默认紫蓝渐变与发光阴影，改用暖白方格纸 (#fcfbf7) 或黑曜石 (#12110f) 底色，卡片统一使用 1px 细边框和 p-6 内边距，只保留 1 个高对比主行动按钮。',
  },
  {
    id: 'streaming-lab',
    num: '02',
    skillName: 'yiyu-ai-ux',
    title: '丝滑 AI 流式对话工作台',
    category: '交互工程',
    desc: '对比裸调 setState 闪烁与 rAF 缓冲上屏，支持“模拟断网 → 保留字数并断点续传”。',
    image: '/covers/cover-02.jpg',
    takeaway: '网络断掉绝不清空屏幕，保留已生成内容并提供续写按钮',
    prompt:
      '把 SSE 收到的原始 chunk 与屏幕逐字渲染解耦，使用 requestAnimationFrame 缓冲上屏；仅在距底部 <80px 时自动滚屏；断网时保留已生成文字并提供从断点续写按钮。',
  },
  {
    id: 'paywall-lab',
    num: '03',
    skillName: 'yiyu-saas-landing',
    title: '高转化定价与软付费墙模拟器',
    category: '商业转化',
    desc: '切换中文买断与海外 Lifetime 定价，测试服务端截断付费墙与 Creem 过审自查清单。',
    image: '/covers/cover-03.jpg',
    takeaway: '严格区分自助产品与外包文案，页脚带齐条款、隐私和一致邮箱',
    prompt:
      '在长文第 50% 关键处设置服务端软付费墙截断，定价卡片明确写出「单次买断，无自动续费」，并在页脚提供可点击的 Terms、Privacy 与一致的 Support Email。',
  },
  {
    id: 'waiting-lab',
    num: '04',
    skillName: 'yiyu-ai-ux',
    title: 'AI 等待体验与骨架屏实验室',
    category: '交互工程',
    desc: '8 秒生成对比：干转圈 Loading（第 4 秒就流失）vs 3 阶段进度提示 + 呼吸骨架占位。',
    image: '/previews/ui-focus.png',
    takeaway: '超过 1.5 秒无首字时，用 3 阶段中文提示词 + 骨架占位稳住用户预期',
    prompt:
      '对于耗时 5~15 秒的 AI 任务，用「理解上下文 → 构思结构 → 精细排版」3 阶段文案替代纯转圈图标，并用等比例骨架屏提前撑住高度，任务完成时同步更新标签页标题。',
  },
  {
    id: 'motion-lab',
    num: '05',
    skillName: 'yiyu-motion-launch',
    title: '15 秒无声宣传片分镜预览器',
    category: '推广与验收',
    desc: '切换 9:16 小红书竖屏与 16:9 X 横屏，实时编辑字幕预览 0–3–12–15 秒黄金三段节奏。',
    image: '/covers/cover-02.jpg',
    takeaway: '不露脸、不口播，用 3 秒痛点钩子 + 9 秒交互对比录屏拿自然流量',
    prompt:
      '将网页前后对比交互录制成 15 秒 60fps 无声短片：前 3 秒放丑网页钩子，中间 9 秒一镜到底点击变身，最后 3 秒定格品牌网址，底部预留 18% 平台字幕安全区。',
  },
  {
    id: 'cover-lab',
    num: '06',
    skillName: 'yiyu-cover-craft',
    title: '精装封面与安全区排版器',
    category: '视觉重构',
    desc: '在真实 3D 纯画面底图上实时改标题、调左侧暗角遮罩浓度，体验零错别字出图规范。',
    image: '/covers/cover-01.jpg',
    takeaway: '生图绝对不带字，左侧 40% 留暗角负空间交给前端叠加锐利文字',
    prompt:
      'AI 生图 Prompt 严禁包含任何文字与数字，主体 3D 隐喻放在右侧 60%，左侧留暗调负空间；前端用渐变遮罩叠放章节角标与标题，图片压至 1200px 宽与 100KB 以内。',
  },
];
