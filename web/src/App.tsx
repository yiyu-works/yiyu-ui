import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Layers,
  Link2,
  Monitor,
  Smartphone,
  Sparkles,
  Terminal,
  Wand2,
  X,
} from 'lucide-react';
import {
  FLAGSHIP_SKILLS,
  WORKBENCH_CASES,
  type FlagshipSkill,
  type UiCaseItem,
} from './data/yiyuUiData';
import { WorkbenchRenderer } from './components/InteractiveWorkbenches';
import { YiyuFishLogo } from './components/YiyuFish';
import { FishSkillScene } from './components/FishSkillScenes';
import { WorkbenchMiniPreview } from './components/WorkbenchMiniPreviews';

type MainTab = 'skills' | 'gallery';
type CaseFilter = 'all' | UiCaseItem['category'];

const DEFAULT_UI_TITLE = '一鱼 UI · YIYU® — 7 个实战 Agent Skills × 交互演示实验室';

function resolveUiRouteFromLocation(): {
  tab: MainTab;
  skill: FlagshipSkill | null;
  lab: UiCaseItem | null;
} {
  const p = window.location.pathname.replace(/\/+$/, '') || '/';
  const skillMatch = p.match(/^\/skill\/([a-z0-9-]+)$/i);
  if (skillMatch) {
    const found = FLAGSHIP_SKILLS.find((s) => s.id === skillMatch[1]);
    if (found) return { tab: 'skills', skill: found, lab: null };
  }
  const labMatch = p.match(/^\/lab\/([a-z0-9-]+)$/i);
  if (labMatch) {
    const found = WORKBENCH_CASES.find((c) => c.id === labMatch[1]);
    if (found) return { tab: 'gallery', skill: null, lab: found };
  }
  if (p === '/gallery') {
    return { tab: 'gallery', skill: null, lab: null };
  }
  return { tab: 'skills', skill: null, lab: null };
}

export function App() {
  const initialUi = resolveUiRouteFromLocation();
  const [activeTab, setActiveTab] = useState<MainTab>(initialUi.tab);
  const [caseFilter, setCaseFilter] = useState<CaseFilter>('all');
  const [selectedSkill, setSelectedSkill] = useState<FlagshipSkill | null>(initialUi.skill);
  const [selectedCase, setSelectedCase] = useState<UiCaseItem | null>(initialUi.lab);
  const [caseViewport, setCaseViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [modalCleanMode, setModalCleanMode] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  useEffect(() => {
    if (selectedCase) {
      document.title = `${selectedCase.title} — 一鱼 UI 实验室`;
    } else if (selectedSkill) {
      document.title = `${selectedSkill.title} (${selectedSkill.name}) — 一鱼 Skills`;
    } else {
      document.title = DEFAULT_UI_TITLE;
    }
  }, [selectedCase, selectedSkill]);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveUiRouteFromLocation();
      setActiveTab(next.tab);
      setSelectedSkill(next.skill);
      setSelectedCase(next.lab);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const pushPath = (nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  };

  const openSkillModal = (skill: FlagshipSkill) => {
    setSelectedSkill(skill);
    setModalCleanMode(true);
    pushPath(`/skill/${skill.id}`);
  };

  const closeSkillModal = () => {
    setSelectedSkill(null);
    pushPath(activeTab === 'gallery' ? '/gallery' : '/');
  };

  const openCaseModal = (item: UiCaseItem) => {
    setSelectedCase(item);
    setCaseViewport('desktop');
    pushPath(`/lab/${item.id}`);
  };

  const closeCaseModal = () => {
    setSelectedCase(null);
    pushPath('/gallery');
  };

  const switchMainTab = (tab: MainTab) => {
    setActiveTab(tab);
    setSelectedSkill(null);
    setSelectedCase(null);
    pushPath(tab === 'gallery' ? '/gallery' : '/');
  };

  const selectedCaseIndex = selectedCase
    ? WORKBENCH_CASES.findIndex((c) => c.id === selectedCase.id)
    : -1;

  const navigateCase = (dir: -1 | 1) => {
    if (selectedCaseIndex === -1) return;
    const nextIdx = (selectedCaseIndex + dir + WORKBENCH_CASES.length) % WORKBENCH_CASES.length;
    const target = WORKBENCH_CASES[nextIdx];
    setSelectedCase(target);
    pushPath(`/lab/${target.id}`);
  };

  const copy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const filteredCases =
    caseFilter === 'all'
      ? WORKBENCH_CASES
      : WORKBENCH_CASES.filter((c) => c.category === caseFilter);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar matching yiyuworks.com */}
      <header className="max-w-4xl w-full mx-auto px-6 h-16 flex items-center justify-between text-sm">
        <button
          onClick={() => switchMainTab('skills')}
          className="inline-flex items-center gap-2 font-bold tracking-tight text-lg text-zinc-900 cursor-pointer"
        >
          <YiyuFishLogo className="w-6 h-6 text-zinc-900" />
          <span>
            一鱼 UI · YIYU<sup className="text-[10px] font-medium ml-0.5">®</sup>
          </span>
        </button>

        <div className="flex items-center gap-4 text-xs sm:text-sm">
          <a
            href="https://yiyuworks.com"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            一鱼主页 ↗
          </a>
          <a
            href="https://book.yiyuworks.com"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            一鱼手册 ↗
          </a>
          <a
            href="https://github.com/yiyu-works/yiyu-ui"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline font-mono text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            GitHub ↗
          </a>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-6">
        {/* Hero Section */}
        <section className="pt-10 pb-12 sm:pt-16 sm:pb-14 space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 bg-white/80 text-xs font-mono text-zinc-600">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>YIYU UI 2.0 · 实战配方驱动的 AI 编程 Skills</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-zinc-900 leading-[1.08]">
            Make AI build with craft.
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            拒绝空洞口号与廉价紫蓝渐变。7 个专治 AI 写网页<strong>「丑、卡、难上线」</strong>与 3D 宣发微缩创作的硬核实战 Skills——内置完整设计 Token、反模式黑名单与真浏览器验收清单。
          </p>

          {/* Master Install Bar */}
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center justify-between gap-3 rounded-xl bg-zinc-900 text-zinc-100 px-4 py-2.5 text-xs sm:text-sm font-mono shadow-sm max-w-full">
              <Terminal className="w-4 h-4 text-amber-400 shrink-0" />
              <span className="truncate">npx skills add yiyu-works/skills</span>
              <button
                onClick={() => copy('master-cli', 'npx skills add yiyu-works/skills')}
                className="shrink-0 text-zinc-400 hover:text-white cursor-pointer pl-2"
                title="复制安装命令"
              >
                {copiedId === 'master-cli' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
            <span className="text-xs text-zinc-400">兼容 Claude Code · Cursor · Codex</span>
          </div>
        </section>

        {/* Enlarged Highlighter Tab Switcher */}
        <nav className="flex flex-wrap items-center gap-8 border-b border-zinc-200/80 pb-3.5 mb-10 text-base sm:text-lg">
          <button
            onClick={() => switchMainTab('skills')}
            className={`relative pb-1 transition-colors cursor-pointer ${
              activeTab === 'skills'
                ? 'font-bold text-zinc-900'
                : 'font-medium text-zinc-400 hover:text-zinc-700'
            }`}
          >
            {activeTab === 'skills' && (
              <span className="absolute inset-x-0 bottom-0.5 h-2.5 bg-amber-200/90 -z-10 rounded-sm" />
            )}
            Skills ({FLAGSHIP_SKILLS.length})
          </button>

          <button
            onClick={() => switchMainTab('gallery')}
            className={`relative pb-1 transition-colors cursor-pointer ${
              activeTab === 'gallery'
                ? 'font-bold text-zinc-900'
                : 'font-medium text-zinc-400 hover:text-zinc-700'
            }`}
          >
            {activeTab === 'gallery' && (
              <span className="absolute inset-x-0 bottom-0.5 h-2.5 bg-amber-200/90 -z-10 rounded-sm" />
            )}
            交互案例画廊 ({WORKBENCH_CASES.length})
          </button>
        </nav>

        {/* TAB 1: 6 FLAGSHIP SKILLS */}
        {activeTab === 'skills' && (
          <section className="grid sm:grid-cols-2 gap-6 pb-20">
            {FLAGSHIP_SKILLS.map((skill) => (
              <button
                key={skill.id}
                onClick={() => openSkillModal(skill)}
                className="group text-left rounded-3xl border border-zinc-200/90 hover:border-amber-400/90 bg-white/95 overflow-hidden shadow-[0_6px_26px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_38px_rgba(0,0,0,0.06)] transition-all flex flex-col justify-between cursor-pointer"
              >
                {/* Animated Fish Stage Header */}
                <div className="bg-stone-50/90 border-b border-zinc-200/80 px-5 pt-4 pb-2 w-full">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-3xl font-extrabold font-mono outline-num leading-none select-none">
                      {skill.num}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-zinc-200/80 text-[11px] font-medium text-zinc-600">
                      {skill.category}
                    </span>
                  </div>
                  <FishSkillScene skillId={skill.id} className="w-full h-28" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5 w-full">
                  <div className="space-y-3">
                    <div>
                      <h2 className="text-xl font-bold text-zinc-900 group-hover:text-amber-700 transition-colors">
                        {skill.title}
                      </h2>
                      <div className="font-mono text-xs text-zinc-400 mt-0.5">{skill.name}</div>
                    </div>

                    <p className="text-sm text-zinc-600 leading-relaxed">{skill.tagline}</p>

                    {/* Mini Before / After Summary Box */}
                    <div className="rounded-2xl bg-stone-50 border border-zinc-200/70 p-3.5 space-y-2 text-xs">
                      <div className="flex items-start gap-2 text-zinc-400">
                        <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-mono text-[10px] shrink-0">
                          改前
                        </span>
                        <span className="line-clamp-1">{skill.beforeDesc}</span>
                      </div>
                      <div className="flex items-start gap-2 text-zinc-700 font-medium">
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 font-mono text-[10px] shrink-0">
                          改后
                        </span>
                        <span className="line-clamp-2">{skill.afterDesc}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100 text-xs">
                    <span className="font-mono text-zinc-400">含 3 条核心秘诀 + SKILL.md</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-zinc-900 group-hover:gap-2 transition-all">
                      查看配方与对比
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </section>
        )}

        {/* TAB 2: INTERACTIVE GALLERY (AI Product & SaaS Workbenches) */}
        {activeTab === 'gallery' && (
          <section className="space-y-8 pb-20">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {(['all', '视觉重构', '交互工程', '商业转化', '推广与验收', '3D 微缩'] as const).map(
                  (cat) => (
                    <button
                      key={cat}
                      onClick={() => setCaseFilter(cat)}
                      className={`px-3 py-1.5 rounded-full border transition-colors cursor-pointer ${
                        caseFilter === cat
                          ? 'bg-zinc-900 text-white border-zinc-900 font-medium'
                          : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      {cat === 'all' ? '全部案例' : cat}
                    </button>
                  )
                )}
              </div>
              <span className="text-xs text-zinc-400 font-mono">
                共 {filteredCases.length} 个硬核交互工作台
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCases.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openCaseModal(item)}
                  className="group text-left rounded-3xl border border-zinc-200/90 bg-white/95 overflow-hidden shadow-[0_6px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] hover:-translate-y-0.5 transition-all flex flex-col cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-[#F7F5EE] overflow-hidden border-b border-zinc-200/80 relative w-full">
                    <WorkbenchMiniPreview caseId={item.id} />
                    <span
                      className={`absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold border backdrop-blur-xs ${
                        item.mode === 'script'
                          ? 'bg-amber-100/95 border-amber-300 text-amber-900'
                          : 'bg-white/90 border-zinc-200 text-zinc-700'
                      }`}
                    >
                      {item.modeLabel}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3 w-full">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-zinc-400">
                        <span>
                          {item.num} · {item.skillName}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-stone-100 border border-zinc-200/80 text-zinc-600 font-sans">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-zinc-900 group-hover:text-amber-700 transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-600 leading-relaxed">{item.desc}</p>
                    </div>

                    <div className="pt-2 border-t border-zinc-100 space-y-2">
                      <div className="text-[11px] text-zinc-500 bg-stone-50 rounded-lg px-2.5 py-2">
                        <p className="line-clamp-2">
                          <strong className="text-zinc-700">核心价值：</strong>
                          {item.takeaway}
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold text-zinc-900">
                        <span>打开实时交互工作台</span>
                        <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-4xl w-full mx-auto px-6 py-8 border-t border-zinc-200/70 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
        <span>© {new Date().getFullYear()} 一鱼 · YIYU®</span>
        <div className="flex flex-wrap items-center gap-4">
          <a href="https://yiyuworks.com" target="_blank" rel="noreferrer" className="hover:text-zinc-700">
            yiyuworks.com
          </a>
          <a href="https://book.yiyuworks.com" target="_blank" rel="noreferrer" className="hover:text-zinc-700">
            book.yiyuworks.com
          </a>
          <button
            onClick={() => setLegalModal('terms')}
            className="hover:text-zinc-700 cursor-pointer"
          >
            服务条款
          </button>
          <button
            onClick={() => setLegalModal('privacy')}
            className="hover:text-zinc-700 cursor-pointer"
          >
            隐私政策
          </button>
          <a href="mailto:frankrealm@qq.com" className="hover:text-zinc-700">
            frankrealm@qq.com
          </a>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLegalModal(null)}
              className="absolute right-4 top-4 p-1 text-zinc-400 hover:text-zinc-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-sm font-bold text-zinc-900">
              {legalModal === 'terms' ? '服务条款 / Terms' : '隐私政策 / Privacy'}
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {legalModal === 'terms'
                ? 'YIYU UI & Skills 提供开源前端交互工作台与自助 Agent 技能配方，所有代码可自由学习与集成，不涉及人工外包或定制交付。支持邮箱：frankrealm@qq.com。'
                : '本页面为纯静态交互演示与开源技能文档，不收集个人隐私数据。如有问题请随时联系 frankrealm@qq.com。'}
            </p>
          </div>
        </div>
      )}

      {/* Skill Deep-Dive Modal */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={closeSkillModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedSkill.title}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="absolute right-5 top-5 flex items-center gap-1.5">
              <button
                onClick={() => copy(`share-skill-${selectedSkill.id}`, window.location.href)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-zinc-200 bg-white text-[11px] font-medium text-zinc-600 hover:text-zinc-900 cursor-pointer"
              >
                {copiedId === `share-skill-${selectedSkill.id}` ? (
                  <Check className="w-3 h-3 text-emerald-600" />
                ) : (
                  <Link2 className="w-3 h-3" />
                )}
                <span>{copiedId === `share-skill-${selectedSkill.id}` ? '已复制链接' : '复制直达链接'}</span>
              </button>
              <button
                onClick={closeSkillModal}
                aria-label="关闭弹窗"
                className="p-1.5 rounded-full text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Header */}
            <div className="space-y-2 pr-8">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-700">
                <span>SKILL {selectedSkill.num}</span>
                <span>·</span>
                <span>{selectedSkill.name}</span>
              </div>
              <h3 className="text-2xl font-bold text-zinc-900">{selectedSkill.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{selectedSkill.tagline}</p>
            </div>

            {/* Interactive Preview for yiyu-anti-slop OR Static Before/After */}
            {selectedSkill.interactiveDemo ? (
              <div className="rounded-2xl border border-zinc-200 bg-stone-50 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-700">实景对比：点击切换前后效果</span>
                  <button
                    onClick={() => setModalCleanMode(!modalCleanMode)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-zinc-200 text-zinc-800 font-medium hover:border-zinc-400 cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5 text-amber-600" />
                    {modalCleanMode ? '还原默认 AI 味' : '开启 yiyu-anti-slop'}
                  </button>
                </div>

                <div
                  className={`transition-all duration-300 ${
                    modalCleanMode
                      ? 'rounded-2xl bg-white border border-zinc-200 p-6 space-y-3 shadow-xs'
                      : 'rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-3 space-y-1 shadow-xl'
                  }`}
                >
                  <div className={modalCleanMode ? 'text-base font-bold text-zinc-900' : 'text-xs font-bold'}>
                    {modalCleanMode ? '克制编辑部卡片（p-6 + 1px 细边框）' : '默认 AI 紫蓝渐变模板（p-3 + 霓虹阴影）'}
                  </div>
                  <p className={modalCleanMode ? 'text-xs text-zinc-500 leading-relaxed' : 'text-[11px] text-purple-100'}>
                    {modalCleanMode
                      ? '去掉了刺眼渐变与重阴影，只留 1 个高对比主按钮，用户第一眼就会觉得这是认真打磨过的产品。'
                      : '字号挤在一起、两个彩色渐变按钮互相抢戏，访客 3 秒就想关掉网页。'}
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <span
                      className={
                        modalCleanMode
                          ? 'px-3.5 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-semibold'
                          : 'px-2.5 py-1 rounded bg-cyan-400 text-slate-900 text-[11px] font-bold'
                      }
                    >
                      立即体验
                    </span>
                    <span
                      className={
                        modalCleanMode
                          ? 'px-3.5 py-1.5 rounded-xl border border-zinc-200 text-zinc-600 text-xs'
                          : 'px-2.5 py-1 rounded bg-emerald-400 text-slate-900 text-[11px] font-bold'
                      }
                    >
                      了解更多
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-rose-200/80 bg-rose-50/60 p-4 space-y-1.5">
                  <div className="font-semibold text-rose-800">改前：{selectedSkill.beforeTitle}</div>
                  <p className="text-rose-700/90 leading-relaxed">{selectedSkill.beforeDesc}</p>
                </div>
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4 space-y-1.5">
                  <div className="font-semibold text-emerald-800">改后：{selectedSkill.afterTitle}</div>
                  <p className="text-emerald-700/90 leading-relaxed">{selectedSkill.afterDesc}</p>
                </div>
              </div>
            )}

            {/* 3 Core Rules */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-zinc-900">
                <Layers className="w-4 h-4 text-amber-600" />
                <span>3 条可直接学走的实战秘诀</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-600">
                {selectedSkill.rules.map((rule, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-stone-50 border border-zinc-200/60 p-3"
                  >
                    <span className="font-mono text-xs text-amber-700 font-bold mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* SKILL.md Core Excerpt + Install Command */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-semibold text-zinc-700">SKILL.md 核心配方预览</span>
                <button
                  onClick={() => copy(`skill-${selectedSkill.id}`, selectedSkill.installCmd)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900 text-white font-mono hover:opacity-90 cursor-pointer"
                >
                  {copiedId === `skill-${selectedSkill.id}` ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {copiedId === `skill-${selectedSkill.id}` ? '已复制安装命令' : '复制安装命令'}
                  </span>
                </button>
              </div>
              <pre className="rounded-xl bg-zinc-900 text-zinc-200 p-4 text-xs font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap">
                {selectedSkill.skillExcerpt}
              </pre>
            </div>

            {/* Cross-link to Book */}
            <div className="pt-2 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedSkill.bookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-amber-700 hover:underline"
              >
                <BookOpen className="w-4 h-4" />
                <span>{selectedSkill.bookGuideLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-[11px] text-zinc-400 font-mono">{selectedSkill.installCmd}</span>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Case Live Modal */}
      {selectedCase && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-3 bg-black/55 backdrop-blur-xs"
          onClick={closeCaseModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCase.title}
            onClick={(e) => e.stopPropagation()}
            className="relative w-[96vw] max-w-[1440px] h-[94vh] flex flex-col rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white shadow-2xl overflow-hidden"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-zinc-200 bg-stone-50/90 shrink-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2 py-0.5 rounded-full bg-white border border-zinc-200 text-[11px] font-medium text-zinc-600">
                  {selectedCase.category}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                    selectedCase.mode === 'script'
                      ? 'bg-amber-100 border-amber-300 text-amber-900'
                      : 'bg-zinc-100 border-zinc-200 text-zinc-700'
                  }`}
                >
                  {selectedCase.modeLabel}
                </span>
                <h3 className="text-base font-bold text-zinc-900">{selectedCase.title}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  onClick={() => copy(`share-lab-${selectedCase.id}`, window.location.href)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 cursor-pointer"
                >
                  {copiedId === `share-lab-${selectedCase.id}` ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {copiedId === `share-lab-${selectedCase.id}` ? '已复制链接' : '复制直达链接'}
                  </span>
                </button>
                <div className="flex items-center rounded-lg border border-zinc-200 bg-white p-0.5">
                  <button
                    onClick={() => setCaseViewport('desktop')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md cursor-pointer ${
                      caseViewport === 'desktop'
                        ? 'bg-zinc-900 text-white font-medium'
                        : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    桌面
                  </button>
                  <button
                    onClick={() => setCaseViewport('mobile')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md cursor-pointer ${
                      caseViewport === 'mobile'
                        ? 'bg-zinc-900 text-white font-medium'
                        : 'text-zinc-500 hover:text-zinc-900'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    手机
                  </button>
                </div>

                <button
                  onClick={() => navigateCase(-1)}
                  aria-label="上一个案例"
                  className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => navigateCase(1)}
                  aria-label="下一个案例"
                  className="p-1.5 rounded-lg border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={closeCaseModal}
                  aria-label="关闭案例弹窗"
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {selectedCase.runtimeNote && (
              <div className="px-4 sm:px-5 py-2 bg-amber-50 border-b border-amber-200 text-[11px] text-amber-900 flex items-center justify-between gap-2 shrink-0">
                <span>{selectedCase.runtimeNote}</span>
              </div>
            )}

            {/* Native Interactive Workbench Stage */}
            <div className="flex-1 min-h-0 bg-stone-200/70 p-2 sm:p-3 flex justify-center overflow-hidden">
              <div
                className={`h-full rounded-xl sm:rounded-2xl border border-zinc-200 bg-white overflow-hidden shadow-sm transition-all duration-300 ${
                  caseViewport === 'mobile' ? 'w-[390px] max-w-full' : 'w-full'
                }`}
              >
                <WorkbenchRenderer caseId={selectedCase.id} />
              </div>
            </div>

            {/* Scenario Prompt Footer */}
            <div className="px-4 sm:px-5 py-2.5 border-t border-zinc-200 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
              <div className="text-xs text-zinc-600 leading-relaxed">
                <span className="font-semibold text-zinc-900 mr-1.5">场景提示词：</span>
                {selectedCase.prompt}
              </div>
              <button
                onClick={() => copy(`prompt-${selectedCase.id}`, selectedCase.prompt)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-medium hover:opacity-90 shrink-0 cursor-pointer self-start sm:self-center"
              >
                {copiedId === `prompt-${selectedCase.id}` ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedId === `prompt-${selectedCase.id}` ? '已复制提示词' : '复制场景提示词'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
