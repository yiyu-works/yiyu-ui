# Yiyu UI

**从用户任务出发，把界面做成能用、能看、能验证的作品。**

一个免费的 UI 设计 Agent Skill，附带三个可运行的原创案例，以及六张真实浏览器截图。适合网站、工作台、组件设计与已有页面改进。

参考了 [Oil UI](https://github.com/oil-oil/oil-ui) 将设计方法、Skill 与案例一起交付的方向；这里的指令、页面与素材独立编写。不是 Oil UI 的官方版本，不包含其付费资源。

## 看真实页面

以下图片由本仓库 HTML/CSS/JavaScript 在 Chromium 中实际渲染并截取。不是 AI 生成的界面效果图，也不是经过验证的模型生成结果。

### 01 · Skills 工作空间

低饱和绿、清晰的工作分类，十个技能直接链接到 [Yiyu Skills](https://github.com/yiyu-works/skills)。支持搜索、分类和本地收藏。

![Skills 工作空间：真实桌面截图](docs/screenshots/workspace-desktop.png)

[页面源码](examples/workspace/index.html) · [手机截图](docs/screenshots/workspace-mobile.png)

### 02 · Studio 任务看板

用内容密度和留白组织三列任务。可以创建任务、改变状态、搜索及重置；刷新后读取本地保存的内容。保存失败时保留输入并提示。

![Studio 看板：真实桌面截图](docs/screenshots/board-desktop.png)

[页面源码](examples/board/index.html) · [手机截图](docs/screenshots/board-mobile.png)

任务是合成示例，保存在当前浏览器，不与 GitHub 同步，也没有团队服务后台。

### 03 · Field / Type 字体试排

以文字为视觉主角的编辑式页面。实时调整文字、系统字体、字号和字重，支持手机长文本换行。

![字体试排：真实桌面截图](docs/screenshots/type-desktop.png)

[页面源码](examples/type/index.html) · [手机截图](docs/screenshots/type-mobile.png)

原创演示品牌，使用设备系统字体；不提供字体购买或下载，不依赖字体 CDN。

## 安装 Skill

需要 Node.js 与支持 Skills 的 Agent 客户端：

```sh
npx skills add yiyu-works/yiyu-ui
```

也可以克隆仓库，将完整目录复制到客户端的 Skills 目录。例如 Codex 的 `~/.codex/skills/yiyu-ui/`。重启或刷新客户端后使用：

```text
使用 $yiyu-ui 为我的个人知识库设计一个工作台。
主操作是搜索文章和保存摘录，复用现有技术栈。
实现桌面与手机页面，并打开实际截图检查。
```

Skill 包含设计方向、信息层级、交互状态、响应式与真实验收方法。实现依赖客户端的代码编辑能力；浏览器验收依赖可用的浏览器工具。没有相应工具时应说明未验证项。

## 本地运行案例

只需 Python 3，无构建步骤、外部 API 或账号：

```sh
git clone https://github.com/yiyu-works/yiyu-ui.git
cd yiyu-ui
python3 scripts/serve.py
```

打开 **http://127.0.0.1:8787/**，选择任一案例。服务仅监听本机，提供 `examples/` 目录；停止用 Ctrl+C。

## 验证

已检查桌面 1440 × 1000、手机 390 × 844，六张截图均实际打开查看。浏览器自动化通过 20 项断言，包含收藏持久化、任务状态持久化、存储失败保留输入、Escape 焦点回归与长文本无横向溢出。

[验证记录与边界](docs/evaluation.md) · [浏览器检查代码](tests/browser-check.js)

重跑检查（Node.js、Python 3）：

```sh
npm ci
npx playwright install chromium
npm test
```

浏览器检查会使用隔离上下文并重新生成案例截图。截图中的任务与字体品牌是明确标注的演示内容。尚未完成跨模型效果评测与 Firefox/Safari 验证。

## 目录

```text
SKILL.md                 # Agent 入口
agents/openai.yaml       # Codex 界面信息
references/              # 视觉、交互、验收与工具说明
assets/design-brief.md   # 设计说明模板
scripts/                 # 本地服务、候选页面比较
examples/                # 三个可交互的原创案例
/docs/screenshots/       # 桌面与手机实际截图
tests/                   # 浏览器行为验证
```

## 版本与维护

当前为免费实验版 **0.1.0**，MIT 许可。按版本记录修复与变更，不承诺终身维护、所有模型相同输出或持续适配所有客户端。欢迎提交可复现问题。

[更新记录](CHANGELOG.md) · [许可](LICENSE) · [来源说明](THIRD_PARTY_NOTICES.md)
