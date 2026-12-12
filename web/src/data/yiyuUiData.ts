export interface FlagshipSkill {
  id: string;
  num: string;
  name: string;
  title: string;
  tagline: string;
  category: '视觉重构' | '推广与验收' | '3D 微缩';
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
  category: '视觉重构' | '推广与验收' | '3D 微缩';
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
    id: 'yiyu-motion-launch',
    num: '02',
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
    id: 'yiyu-craft-3d',
    num: '03',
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
    id: 'motion-lab',
    num: '02',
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
    id: 'craft-3d-lab',
    num: '03',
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
