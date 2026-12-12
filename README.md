<p align="center">
  <a href="https://ui.yiyuworks.com">
    <img src="https://raw.githubusercontent.com/yiyu-works/yiyu-works/main/assets/header.svg" alt="一鱼 UI · YIYU®" width="100%" />
  </a>
</p>

<h1 align="center">一鱼 UI · YIYU® — Make AI build with craft.</h1>

<p align="center">
  <strong>3 个精选实战 Agent Skills × 3 个在线可交互演示工作台。</strong><br />
  拒绝纸上谈兵，打开浏览器就能现场切换色板、预览宣发分镜、把玩全离线 3D 微缩场景，一键装进 Claude Code / Cursor。
</p>

<p align="center">
  <a href="https://ui.yiyuworks.com"><strong>🚀 立即打开在线实验室 (ui.yiyuworks.com)</strong></a> &nbsp;·&nbsp;
  <a href="https://github.com/yiyu-works/skills"><strong>⚡ 查看 Skills 源码</strong></a> &nbsp;·&nbsp;
  <a href="https://book.yiyuworks.com"><strong>📖 一鱼手册（免费）</strong></a>
</p>

---

## 在线体验 3 个精选交互工作台

访问 **[ui.yiyuworks.com](https://ui.yiyuworks.com)**，所有案例均支持全屏沉浸式操作与桌面 / 手机（390px）双视口实时切换：

| 编号 | 交互工作台 | 对应 Skill | 现场可玩什么？ |
| :---: | :--- | :--- | :--- |
| `01` | **AI 味对比重构台** | [`yiyu-anti-slop`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-anti-slop) | 对比默认紫蓝渐变与 4 套高质感编辑部色板，一键复制完整 CSS 变量。 |
| `02` | **产品上线宣发分镜预览器 (v3)** | [`yiyu-motion-launch`](https://github.com/yiyu-works/skills/tree/main/skills/yiyu-motion-launch) | 切换 9:16 竖屏与 16:9 横屏，预览黄金三段节奏，配套本地 Playwright/FFmpeg 有声导出。 |
| `03` | **3D 手工微缩岛实时切换台** | [`yiyu-craft-3d`](https://github.com/yiyu-works/yiyu-craft-3d) | 直接操作线上 Three.js《一鱼海岛工坊》：切换木艺、卡纸、纸雕、黏土四种手工工艺。 |

---

## 一行命令安装精选 Skills

```bash
# 安装去 AI 味重构 + 产品上线宣发工坊
npx skills add yiyu-works/skills

# 安装 3D 手工微缩创作工坊（独立仓库）
npx skills add yiyu-works/yiyu-craft-3d
```

## 本地运行交互实验室（React + Vite）

新版前端源码位于 [`web/`](web/) 目录，支持本地一键启动全部 3 个交互工作台与小鱼动画卡片：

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
