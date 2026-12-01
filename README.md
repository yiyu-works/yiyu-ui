<p align="center">
  <a href="https://ui.yiyuworks.com">
    <img src="https://raw.githubusercontent.com/yiyu-works/yiyu-works/main/assets/header.svg" alt="一鱼 UI · YIYU®" width="100%" />
  </a>
</p>

<h1 align="center">一鱼 UI · YIYU® — Make AI build with craft.</h1>

<p align="center">
  <strong>6 个实战 Agent Skills × 6 个在线可交互 AI/SaaS 工作台。</strong><br />
  拒绝纸上谈兵，打开浏览器就能现场调参数、看前后对比、一键复制配方装进 Claude Code / Cursor。
</p>

<p align="center">
  <a href="https://ui.yiyuworks.com"><strong>🚀 立即打开在线实验室 (ui.yiyuworks.com)</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/yiyu-works/skills"><strong>⚡ 查看全部 Skills 源码</strong></a> &nbsp;·&nbsp;
  <a href="https://book.yiyuworks.com"><strong>📖 一鱼手册</strong></a>
</p>

---

## 在线体验 6 大 AI / SaaS 交互工作台

访问 **[ui.yiyuworks.com](https://ui.yiyuworks.com)**，所有案例均支持全屏沉浸式操作与桌面 / 手机（390px）双视口实时切换：

| 编号 | 交互工作台 | 对应 Skill | 现场可玩什么？ |
| :---: | :--- | :--- | :--- |
| `01` | **AI 味对比重构台** | [`yiyu-anti-slop`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-anti-slop) | 对比默认紫蓝渐变与 4 套高质感编辑部色板，一键复制完整 CSS 变量。 |
| `02` | **丝滑 AI 流式对话工作台** | [`yiyu-ai-ux`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-ai-ux) | 对比裸调 `setState` 闪烁与 `rAF` 缓冲上屏，支持“模拟断网 → 保留字数并断点续写”。 |
| `03` | **高转化定价与软付费墙模拟器** | [`yiyu-saas-landing`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-saas-landing) | 切换中文买断与海外 Lifetime 定价，内置 Creem / Stripe 过审自查清单。 |
| `04` | **AI 等待体验与骨架屏实验室** | [`yiyu-ai-ux`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-ai-ux) | 8 秒生成对比：干转圈 Loading（第 4 秒流失）vs 3 阶段进度提示 + 呼吸骨架占位。 |
| `05` | **15 秒无声宣传片分镜预览器** | [`yiyu-motion-launch`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-motion-launch) | 切换 9:16 小红书竖屏与 16:9 X 横屏，实时编辑字幕预览黄金三段节奏。 |
| `06` | **精装封面与安全区排版器** | [`yiyu-cover-craft`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-cover-craft) | 在 3D 纯画面底图上实时改标题、调左侧 40% 暗角遮罩浓度，体验零错别字出图规范。 |

---

## 一行命令安装全部 Skills

```bash
npx skills add yiyu-works/skills
```

## 本地运行新版交互实验室（React + Vite）

完整的新版前端源码位于 [`web/`](web/) 目录，支持本地一键启动全部 6 个 AI/SaaS 交互工作台与小鱼动画卡片：

```bash
git clone https://github.com/yiyu-works/yiyu-ui.git
cd yiyu-ui/web
npm install
npm run dev
```

---

<details>
<summary>本仓库内置的零依赖静态页面示例与 Playwright 验收脚本</summary>

本仓库仍保留了早期零依赖 HTML/CSS/JS 示例（`examples/`）及浏览器自动化验收脚本（`tests/browser-check.js`），可本地直接运行：

```bash
git clone https://github.com/yiyu-works/yiyu-ui.git
cd yiyu-ui
python3 scripts/serve.py
```

打开 `http://127.0.0.1:8787/` 即可查看静态案例。完整的新版互动实验室请访问 [ui.yiyuworks.com](https://ui.yiyuworks.com)。

</details>

---

MIT License · © 一鱼 · YIYU® · [yiyuworks.com](https://yiyuworks.com)
