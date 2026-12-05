import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  WifiOff,
  Unlock,
  AlertTriangle,
} from 'lucide-react';

/* 1. AI 味对比重构台 (yiyu-anti-slop) */
const PALETTES = {
  slop: {
    label: 'AI 默认紫蓝味 (反面)',
    css: `/* 反面示例：不要这样写 */\nbackground: linear-gradient(135deg, #4f46e5, #9333ea, #ec4899);\nbox-shadow: 0 0 32px rgba(168, 85, 247, 0.6);`,
  },
  warmPaper: {
    label: '暖白方格纸 (主站风)',
    css: `--bg-page: #fcfbf7;\n--bg-card: #ffffff;\n--border-hairline: rgba(24, 24, 27, 0.12);\n--text-ink: #18181b;\n--accent-highlight: #fde68a;`,
  },
  obsidianBrass: {
    label: '黑曜石黄铜 (专著风)',
    css: `--bg-page: #12110f;\n--bg-card: #1a1815;\n--border-hairline: rgba(242, 237, 228, 0.10);\n--text-ink: #f2ede4;\n--accent-brass: #e2a856;`,
  },
  swissGrid: {
    label: '瑞士极简网格',
    css: `--bg-page: #ffffff;\n--bg-card: #f4f4f5;\n--border-hairline: rgba(24, 24, 27, 0.16);\n--text-ink: #09090b;\n--accent-primary: #18181b;`,
  },
  editorialReader: {
    label: '暖纸长文阅读风',
    css: `--bg-page: #faf7f2;\n--bg-card: #ffffff;\n--border-hairline: rgba(28, 25, 23, 0.10);\n--text-ink: #1c1917;\n--accent-terracotta: #c25e36;`,
  },
} as const;

type PaletteKey = keyof typeof PALETTES;

const AntiSlopWorkbench: React.FC = () => {
  const [palette, setPalette] = useState<PaletteKey>('obsidianBrass');
  const [copied, setCopied] = useState(false);

  const copyCss = () => {
    navigator.clipboard.writeText(PALETTES[palette].css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const stageStyle: Record<PaletteKey, string> = {
    slop: 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500',
    warmPaper: 'bg-[#fcfbf7]',
    obsidianBrass: 'bg-[#12110f]',
    swissGrid: 'bg-white',
    editorialReader: 'bg-[#faf7f2]',
  };

  const cardStyle: Record<PaletteKey, string> = {
    slop: 'rounded-lg bg-slate-900/90 border-2 border-purple-400/70 p-3 text-white shadow-[0_0_32px_rgba(168,85,247,0.65)] space-y-2',
    warmPaper: 'rounded-2xl bg-white border border-zinc-200/90 p-6 text-zinc-900 shadow-xs space-y-4',
    obsidianBrass:
      'rounded-2xl bg-[#1a1815] border border-[#f2ede4]/12 p-6 text-[#f2ede4] shadow-xl space-y-4',
    swissGrid: 'rounded-none bg-zinc-50 border border-zinc-900/20 p-6 text-zinc-950 space-y-4',
    editorialReader:
      'rounded-2xl bg-white border border-stone-200 p-6 text-stone-900 shadow-xs space-y-4',
  };

  return (
    <div className="h-full flex flex-col gap-4 p-4 sm:p-6 bg-stone-50 overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PALETTES) as PaletteKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setPalette(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                palette === key
                  ? key === 'slop'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
              }`}
            >
              {PALETTES[key].label}
            </button>
          ))}
        </div>

        <button
          onClick={copyCss}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-mono cursor-pointer hover:opacity-90"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? '已复制 CSS Token' : '复制当前 CSS 变量'}
        </button>
      </div>

      <div
        className={`flex-1 min-h-[260px] rounded-2xl border border-zinc-200 p-5 sm:p-8 flex items-center justify-center transition-colors duration-300 ${stageStyle[palette]}`}
      >
        <div className={`w-full max-w-md transition-all duration-300 ${cardStyle[palette]}`}>
          <div className="flex items-center justify-between">
            <span
              className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                palette === 'slop'
                  ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-slate-950 font-bold'
                  : palette === 'obsidianBrass'
                  ? 'bg-[#e2a856]/15 text-[#e2a856]'
                  : palette === 'editorialReader'
                  ? 'bg-[#c25e36]/10 text-[#c25e36]'
                  : 'bg-amber-200/80 text-zinc-900'
              }`}
            >
              AI 产品发布卡片
            </span>
            <span className="text-[11px] opacity-60 font-mono">
              {palette === 'slop' ? 'p-3 · 重阴影' : 'p-6 · 1px 细边框'}
            </span>
          </div>

          <h4 className={palette === 'slop' ? 'text-sm font-bold' : 'text-lg font-bold leading-snug'}>
            每周五自动把零散聊天整理成结构化周报
          </h4>

          <p className={palette === 'slop' ? 'text-[11px] text-purple-100' : 'text-xs opacity-75 leading-relaxed'}>
            同样一段功能文案，去掉炫彩渐变与紧贴边缘的文字后，产品瞬间从“草台 Demo”变成可信赖的商用工具。
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              className={`px-4 py-2 text-xs font-semibold cursor-default ${
                palette === 'slop'
                  ? 'flex-1 rounded bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950'
                  : palette === 'obsidianBrass'
                  ? 'rounded-xl bg-[#e07a53] text-white'
                  : palette === 'editorialReader'
                  ? 'rounded-xl bg-[#c25e36] text-white'
                  : 'rounded-xl bg-zinc-900 text-white'
              }`}
            >
              立即免费体验
            </button>
            <button
              type="button"
              className={`px-4 py-2 text-xs cursor-default ${
                palette === 'slop'
                  ? 'flex-1 rounded bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 font-bold'
                  : 'rounded-xl border border-current/20 opacity-80'
              }`}
            >
              查看样例
            </button>
          </div>
        </div>
      </div>

      <pre className="rounded-xl bg-zinc-900 text-zinc-200 p-3.5 text-xs font-mono overflow-x-auto leading-relaxed">
        {PALETTES[palette].css}
      </pre>
    </div>
  );
};

/* 2. 丝滑 AI 流式对话工作台 (yiyu-ai-ux) */
const STREAM_SAMPLE = `### 流式渲染为什么需要缓冲？

当后端以 20ms 间隔吐出 token 时，如果每次收到 2 个字就全量重排 Markdown：

1. 未闭合的代码块会反复跳变；
2. 用户往上翻看历史时会被强行拉回底部。

\`\`\`ts
// 仅在距离底部 < 80px 时自动滚屏
const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
if (nearBottom) el.scrollTop = el.scrollHeight;
\`\`\`

断网时保留已生成内容，允许用户从断点继续！`;

const StreamingWorkbench: React.FC = () => {
  const [mode, setMode] = useState<'naive' | 'smooth'>('smooth');
  const [status, setStatus] = useState<'idle' | 'streaming' | 'dropped' | 'done'>('idle');
  const [idx, setIdx] = useState(0);
  const [commits, setCommits] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clear = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const run = (startAt = 0) => {
    clear();
    setIdx(startAt);
    if (startAt === 0) setCommits(0);
    setStatus('streaming');
    timerRef.current = window.setInterval(() => {
      setIdx((prev) => {
        const next = prev + (mode === 'smooth' ? 5 : 2);
        setCommits((c) => c + (mode === 'naive' ? 3 : 1));
        if (next >= STREAM_SAMPLE.length) {
          clear();
          setStatus('done');
          return STREAM_SAMPLE.length;
        }
        return next;
      });
    }, 35);
  };

  useEffect(() => () => clear(), []);

  return (
    <div className="h-full flex flex-col gap-4 p-4 sm:p-6 bg-stone-50 overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-zinc-200 text-xs">
          <button
            onClick={() => {
              clear();
              setMode('naive');
              setIdx(0);
              setStatus('idle');
            }}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              mode === 'naive' ? 'bg-rose-100 text-rose-800 font-semibold' : 'text-zinc-500'
            }`}
          >
            未优化 (闪烁重排)
          </button>
          <button
            onClick={() => {
              clear();
              setMode('smooth');
              setIdx(0);
              setStatus('idle');
            }}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              mode === 'smooth' ? 'bg-emerald-100 text-emerald-800 font-semibold' : 'text-zinc-500'
            }`}
          >
            工程化 (rAF 缓冲)
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => run(0)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 text-white font-medium cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            开始模拟生成
          </button>
          <button
            onClick={() => {
              if (status === 'streaming') {
                clear();
                setStatus('dropped');
              }
            }}
            disabled={status !== 'streaming'}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-zinc-700 disabled:opacity-40 cursor-pointer"
          >
            <WifiOff className="w-3.5 h-3.5" />
            模拟断网
          </button>
          <button
            onClick={() => {
              clear();
              setIdx(0);
              setCommits(0);
              setStatus('idle');
            }}
            className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 cursor-pointer"
            title="重置"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[250px] rounded-2xl border border-zinc-200 bg-white p-5 flex flex-col justify-between">
        {status === 'idle' ? (
          <div className="m-auto text-center text-xs text-zinc-400 space-y-1.5">
            <p className="font-medium text-zinc-600">点击「开始模拟生成」，并在中途点击「模拟断网」</p>
            <p>对比普通前端实现（直接报错清空）与工程化方案（保留字数 + 断点续传）</p>
          </div>
        ) : (
          <div
            className={`text-xs sm:text-sm font-mono whitespace-pre-wrap leading-relaxed ${
              mode === 'naive' && status === 'streaming' ? 'animate-pulse text-zinc-500' : 'text-zinc-800'
            }`}
          >
            {STREAM_SAMPLE.slice(0, idx)}
            {status === 'streaming' && (
              <span className="inline-block w-2 h-4 ml-0.5 align-middle bg-amber-500 animate-pulse" />
            )}
          </div>
        )}

        {status === 'dropped' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 text-amber-900">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              {mode === 'smooth'
                ? `连接意外中断：已完整保留前 ${idx} 个字，可无损继续生成`
                : '传统写法未保留缓冲区，用户切后台回来整段回答直接丢失'}
            </span>
            {mode === 'smooth' && (
              <button
                onClick={() => run(idx)}
                className="px-3 py-1 rounded-lg bg-zinc-900 text-white font-medium cursor-pointer"
              >
                从断点继续
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
        <span>当前模式：{mode === 'smooth' ? 'rAF 帧级缓冲 + 智能滚动' : '裸调 setState 全量重排'}</span>
        <span>
          DOM 重绘次数：<strong className={mode === 'naive' ? 'text-rose-600' : 'text-emerald-600'}>{commits}</strong>
        </span>
      </div>
    </div>
  );
};

/* 3. SaaS 定价结构与支付审核自查模拟器 (yiyu-saas-landing) */
const PricingPaywallWorkbench: React.FC = () => {
  const [region, setRegion] = useState<'cn' | 'global'>('cn');
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="h-full flex flex-col gap-4 p-4 sm:p-6 bg-stone-50 overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-zinc-200">
          <button
            onClick={() => setRegion('cn')}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              region === 'cn' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500'
            }`}
          >
            中文区 (¥199 买断)
          </button>
          <button
            onClick={() => setRegion('global')}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              region === 'global' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500'
            }`}
          >
            海外区 ($29 Lifetime)
          </button>
        </div>

        <button
          onClick={() => setUnlocked(!unlocked)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-medium cursor-pointer ${
            unlocked
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-white border-zinc-200 text-zinc-700'
          }`}
        >
          {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
          {unlocked ? '已模拟付费解锁' : '切换未付费拦截态'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-4 flex-1">
        {/* Left: Soft Paywall Preview */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="text-[11px] font-mono text-amber-700">SOFT PAYWALL PREVIEW</div>
            <h4 className="text-base font-bold text-zinc-900">文章读到第 50% 关键处截断</h4>
            <p className="text-xs text-zinc-500 leading-relaxed">
              前 50% 免费干货保留 SEO 收录与建立信任；付费墙内严禁下发后续全文到客户端源码。
            </p>
          </div>

          {unlocked ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900 space-y-1">
              <div className="font-bold">✓ 后端校验 isPro=true，已完整下发源码与清单</div>
              <p>支持邮箱登录恢复权益，换设备不丢失。</p>
            </div>
          ) : (
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-center space-y-2.5">
              <div className="text-sm font-bold text-zinc-900">
                {region === 'cn' ? '¥199 永久版 · 单次付款绝无自动续费' : '$29 Lifetime · One-time payment'}
              </div>
              <p className="text-[11px] text-zinc-600">
                {region === 'cn'
                  ? '支持微信 / 支付宝兑换码激活，随时可恢复购买'
                  : 'Instant access via Creem / Lemon Squeezy checkout'}
              </p>
              <button
                onClick={() => setUnlocked(true)}
                className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-semibold cursor-pointer"
              >
                {region === 'cn' ? '立即解锁全文' : 'Unlock Lifetime Access'}
              </button>
            </div>
          )}
        </div>

        {/* Right: Payment Review Compliance Checklist */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Creem / Lemon Squeezy 常见审核自查 4 项（不构成过审保证）</span>
          </div>
          <ul className="space-y-2 text-xs text-zinc-600">
            {[
              '独立域名上线：使用 book.yourbrand.com，不用 vercel.app 二级域名',
              '零外包字样：严禁出现“产品合作、定制开发、人工咨询”等描述',
              '页脚必备条款：可点击打开 Terms of Service 与 Privacy Policy',
              '邮箱严格一致：网站页脚邮箱与支付后台 Support Email 一字不差',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 bg-stone-50 rounded-xl p-2.5">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* 4. AI 等待体验与骨架屏实验室 (yiyu-ai-ux) */
const PHASES = [
  '① 正在读取上下文与需求要点…',
  '② 正在构思页面结构与视觉层级…',
  '③ 正在精细排版与检查响应式细节…',
];

const WaitingSkeletonWorkbench: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((t) => {
        if (t >= 9) {
          setRunning(false);
          return 9;
        }
        return t + 1;
      });
    }, 800);
    return () => window.clearInterval(id);
  }, [running]);

  const phaseIdx = elapsed < 3 ? 0 : elapsed < 6 ? 1 : 2;
  const done = !running && elapsed >= 9;

  return (
    <div className="h-full flex flex-col gap-4 p-4 sm:p-6 bg-stone-50 overflow-y-auto">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-600">模拟大模型耗时 8 秒的生成过程，对比两种等待体验：</span>
        <button
          onClick={() => {
            setElapsed(0);
            setRunning(true);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-medium cursor-pointer"
        >
          <Play className="w-3.5 h-3.5" />
          {running ? '生成中…' : '运行 8 秒对比'}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 flex-1">
        {/* Bad: Blank Spinner */}
        <div className="rounded-2xl border border-rose-200/80 bg-white p-5 flex flex-col justify-between">
          <div className="text-xs font-semibold text-rose-700">反面：干巴巴转圈（第 4 秒用户就关网页）</div>
          <div className="m-auto text-center space-y-3 py-8">
            {running ? (
              <>
                <div className="w-7 h-7 border-2 border-zinc-200 border-t-zinc-800 rounded-full animate-spin mx-auto" />
                <div className="text-xs text-zinc-400">Loading...</div>
              </>
            ) : done ? (
              <div className="text-xs text-emerald-700 font-medium">✓ 已完成（但一半用户早已离开）</div>
            ) : (
              <div className="text-xs text-zinc-400">点击右上角开始对比</div>
            )}
          </div>
        </div>

        {/* Good: Phased Copy + Skeleton */}
        <div className="rounded-2xl border border-emerald-200/80 bg-white p-5 flex flex-col justify-between space-y-4">
          <div className="text-xs font-semibold text-emerald-800">推荐：阶段性进度提示 + 骨架占位</div>

          {running ? (
            <div className="space-y-4 my-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/80 text-amber-900 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                <span>{PHASES[phaseIdx]}</span>
              </div>
              <div className="space-y-2.5 animate-pulse">
                <div className="h-4 w-2/3 rounded bg-zinc-200" />
                <div className="h-3 w-full rounded bg-zinc-100" />
                <div className="h-3 w-5/6 rounded bg-zinc-100" />
                <div className="h-16 w-full rounded-xl bg-stone-100 border border-zinc-200/60" />
              </div>
            </div>
          ) : done ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900 my-auto space-y-1">
              <div className="font-bold">✓ 已平稳渲染完成（且自动同步标签页标题提醒）</div>
              <p>骨架屏提前撑住高度，内容出来时页面零跳动。</p>
            </div>
          ) : (
            <div className="m-auto text-xs text-zinc-400 py-8">等待开始后将按 3 阶段推进</div>
          )}

          <div className="text-[11px] font-mono text-zinc-400">
            进度：{Math.min(100, Math.round((elapsed / 9) * 100))}%
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5. 15 秒无声宣传片分镜预览器 (yiyu-motion-launch) */
const MotionStoryboardWorkbench: React.FC = () => {
  const [ratio, setRatio] = useState<'9:16' | '16:9'>('9:16');
  const [beat, setBeat] = useState<0 | 1 | 2>(1);
  const [caption, setCaption] = useState('4 个开关，去掉网页 AI 味');

  const beats = [
    { time: '0s – 3s', label: '痛点钩子 (Before)', bg: 'bg-gradient-to-br from-indigo-600 to-pink-500 text-white', note: '展示紫蓝渐变丑网页 + 短标题留人' },
    { time: '3s – 12s', label: '交互变身 (Live Demo)', bg: 'bg-[#12110f] text-[#f2ede4]', note: '一镜到底点击开关，画面瞬间变精致' },
    { time: '12s – 15s', label: '品牌落版 (CTA)', bg: 'bg-[#fcfbf7] text-zinc-900', note: '定格 一鱼 YIYU® 与 book.yiyuworks.com' },
  ];

  return (
    <div className="h-full flex flex-col gap-4 p-4 sm:p-6 bg-stone-50 overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-zinc-200">
          <button
            onClick={() => setRatio('9:16')}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              ratio === '9:16' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500'
            }`}
          >
            9:16 小红书/抖音
          </button>
          <button
            onClick={() => setRatio('16:9')}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              ratio === '16:9' ? 'bg-zinc-900 text-white font-medium' : 'text-zinc-500'
            }`}
          >
            16:9 X / 官网视频
          </button>
        </div>

        <input
          type="text"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="编辑短片大字字幕…"
          className="px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-800 w-56 focus:outline-none focus:border-zinc-500"
        />
      </div>

      <div className="grid md:grid-cols-12 gap-4 flex-1 items-center">
        <div className="md:col-span-7 flex justify-center items-center bg-zinc-900 rounded-2xl p-4 min-h-[260px]">
          <div
            className={`relative rounded-2xl overflow-hidden border border-white/15 flex flex-col justify-between p-5 transition-all duration-300 ${
              beats[beat].bg
            } ${ratio === '9:16' ? 'w-[185px] h-[300px]' : 'w-full max-w-[400px] aspect-video'}`}
          >
            <div className="text-[10px] font-mono opacity-70">{beats[beat].time} · 60 FPS</div>
            <div className="my-auto text-center space-y-2">
              <div className="text-sm sm:text-base font-bold leading-snug">{caption}</div>
              <div className="text-[11px] opacity-75">{beats[beat].label}</div>
            </div>
            <div className="text-[10px] font-mono text-center opacity-70 border-t border-current/15 pt-2">
              yiyuworks.com · 安全区留白 18%
            </div>
          </div>
        </div>

        <div className="md:col-span-5 space-y-2.5">
          <div className="text-xs font-bold text-zinc-900">点击切换 15 秒黄金三段分镜</div>
          {beats.map((b, i) => (
            <button
              key={b.time}
              onClick={() => setBeat(i as 0 | 1 | 2)}
              className={`w-full text-left rounded-xl border p-3 text-xs transition-all cursor-pointer ${
                beat === i
                  ? 'border-zinc-900 bg-white shadow-xs'
                  : 'border-zinc-200 bg-white/60 text-zinc-500 hover:bg-white'
              }`}
            >
              <div className="font-mono text-[11px] text-amber-700 font-semibold">{b.time}</div>
              <div className="font-bold text-zinc-900 mt-0.5">{b.label}</div>
              <div className="text-[11px] text-zinc-500 mt-0.5">{b.note}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 6. 精装封面与安全区排版器 (yiyu-cover-craft) */
const CoverComposerWorkbench: React.FC = () => {
  const [bg, setBg] = useState('/covers/cover-01.jpg');
  const [chapter, setChapter] = useState('第 01 章');
  const [title, setTitle] = useState('别让你的网站一股「AI 味」：改这 4 个细节立刻高级');
  const [scrim, setScrim] = useState(85);

  return (
    <div className="h-full flex flex-col gap-4 p-4 sm:p-6 bg-stone-50 overflow-y-auto">
      <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
        <input
          type="text"
          value={chapter}
          onChange={(e) => setChapter(e.target.value)}
          placeholder="章节编号"
          className="px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-zinc-800"
        />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="封面标题"
          className="sm:col-span-2 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white text-zinc-800"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5">
          {[
            { label: '01 黑曜石单体', src: '/covers/cover-01.jpg' },
            { label: '02 流式波浪', src: '/covers/cover-02.jpg' },
            { label: '03 黄铜天平', src: '/covers/cover-03.jpg' },
          ].map((item) => (
            <button
              key={item.src}
              onClick={() => setBg(item.src)}
              className={`px-3 py-1 rounded-full border cursor-pointer ${
                bg === item.src ? 'bg-zinc-900 text-white border-zinc-900' : 'bg-white border-zinc-200 text-zinc-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-zinc-600">
          <span>遮罩浓度 {scrim}%</span>
          <input
            type="range"
            min={20}
            max={95}
            value={scrim}
            onChange={(e) => setScrim(Number(e.target.value))}
            className="accent-zinc-900"
          />
        </label>
      </div>

      <div className="flex-1 flex items-center justify-center bg-zinc-900 rounded-2xl p-6 min-h-[250px]">
        <div className="relative w-full max-w-md aspect-[16/10] rounded-xl overflow-hidden shadow-2xl border border-white/10 p-5 flex flex-col justify-between">
          <img src={bg} alt="封面底图" className="absolute inset-0 w-full h-full object-cover" />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, rgba(14,13,11,${scrim / 100}) 0%, rgba(14,13,11,${(scrim * 0.45) / 100}) 55%, transparent 100%)`,
            }}
          />
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#e2a856] to-[#c25e36]" />

          <div className="relative z-10 flex items-center justify-between pl-2 text-[11px] font-mono text-white/80">
            <span>{chapter}</span>
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-200 border border-amber-400/35">
              PRO
            </span>
          </div>

          <div className="relative z-10 pl-2 pr-8 space-y-1">
            <div className="text-[10px] text-amber-200/90 font-medium">纯画面生图 + 前端叠字规范</div>
            <div className="text-base font-bold text-white leading-snug">{title}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 7. 3D 手工微缩岛实时切换台 (yiyu-craft-3d) */
const CRAFT_MODES = [
  { id: 'woodblock', label: '榫卯木艺' },
  { id: 'cardstock', label: '水彩卡纸' },
  { id: 'papercut', label: '镂空纸雕' },
  { id: 'clay', label: '黏土毛毡' },
] as const;

type CraftMode = (typeof CRAFT_MODES)[number]['id'];

const Craft3DWorkbench: React.FC = () => {
  const [craft, setCraft] = useState<CraftMode>('woodblock');
  const [videoMode, setVideoMode] = useState(false);

  return (
    <div className="h-full flex flex-col gap-3 p-4 sm:p-5 bg-stone-50 overflow-y-auto">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {CRAFT_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setVideoMode(false);
                setCraft(m.id);
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                !videoMode && craft === m.id
                  ? 'bg-zinc-900 text-white border-zinc-900'
                  : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setVideoMode((v) => !v)}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border font-semibold cursor-pointer transition-colors ${
              videoMode
                ? 'bg-zinc-900 border-zinc-900 text-amber-300'
                : 'bg-amber-200 border-zinc-900 text-zinc-900 hover:bg-amber-300'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{videoMode ? '返回 3D 交互' : '18s 有声片'}</span>
          </button>
          <a
            href={`https://ui.yiyuworks.com/examples/yiyu-craft-island/?craft=${craft}`}
            target="_blank"
            rel="noreferrer"
            className="px-2.5 py-1 rounded-full bg-white border border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-zinc-400 font-medium"
          >
            独立全屏体验 ↗
          </a>
        </div>
      </div>

      <div className="flex-1 min-h-[340px] rounded-2xl border border-zinc-200 overflow-hidden bg-zinc-900 shadow-inner">
        {videoMode ? (
          <video
            src="/examples/yiyu-craft-3d-demo-web.mp4"
            poster="/previews/craft-woodblock.jpg"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <iframe
            key={craft}
            src={`/examples/yiyu-craft-island/?craft=${craft}`}
            title={`一鱼海岛工坊 3D 交互展台 (${craft})`}
            className="w-full h-full min-h-[340px] border-0"
          />
        )}
      </div>
    </div>
  );
};

export const WorkbenchRenderer: React.FC<{ caseId: string }> = ({ caseId }) => {
  switch (caseId) {
    case 'anti-slop-lab':
      return <AntiSlopWorkbench />;
    case 'streaming-lab':
      return <StreamingWorkbench />;
    case 'paywall-lab':
      return <PricingPaywallWorkbench />;
    case 'waiting-lab':
      return <WaitingSkeletonWorkbench />;
    case 'motion-lab':
      return <MotionStoryboardWorkbench />;
    case 'cover-lab':
      return <CoverComposerWorkbench />;
    case 'craft-3d-lab':
      return <Craft3DWorkbench />;
    default:
      return <AntiSlopWorkbench />;
  }
};
