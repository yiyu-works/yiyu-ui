import React from 'react';

export const WorkbenchMiniPreview: React.FC<{ caseId: string }> = ({ caseId }) => {
  switch (caseId) {
    /* 01 · AI 味对比重构台 */
    case 'anti-slop-lab':
      return (
        <div className="w-full h-full bg-[#F7F5EE] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
            <span>BEFORE vs AFTER</span>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FCFBF7] border border-zinc-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#141311]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F6F4E]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E2A856]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="rounded-lg bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-2 text-white space-y-1 shadow-sm">
              <div className="text-[8px] font-mono opacity-80">AI 默认味 ✕</div>
              <div className="h-1.5 w-3/4 rounded bg-white/80" />
              <div className="h-1.5 w-1/2 rounded bg-white/40" />
              <div className="mt-1.5 h-3.5 w-10 rounded bg-white/25" />
            </div>
            <div className="rounded-lg bg-white border-[1.5px] border-zinc-900 p-2 text-zinc-900 space-y-1">
              <div className="text-[8px] font-mono text-amber-700 font-bold">编辑部质感 ✓</div>
              <div className="h-1.5 w-4/5 rounded bg-zinc-900" />
              <div className="h-1.5 w-3/5 rounded bg-zinc-300" />
              <div className="mt-1.5 h-3.5 w-12 rounded bg-zinc-900" />
            </div>
          </div>
        </div>
      );

    /* 02 · 丝滑 AI 流式对话工作台 */
    case 'streaming-lab':
      return (
        <div className="w-full h-full bg-[#F7F5EE] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
              rAF 60 FPS
            </span>
            <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-bold">
              断网保留字数
            </span>
          </div>

          <div className="rounded-xl bg-white border-[1.5px] border-zinc-900 p-2.5 space-y-1.5 my-auto">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-[9px] font-bold text-zinc-900">流式缓冲输出中…</span>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-zinc-800" />
              <div className="h-1.5 w-5/6 rounded bg-zinc-400" />
              <div className="flex items-center gap-1">
                <div className="h-1.5 w-2/3 rounded bg-zinc-400" />
                <span className="inline-block w-1.5 h-3 bg-amber-500 animate-pulse rounded-[1px]" />
              </div>
            </div>
            <div className="pt-1 flex items-center justify-between border-t border-zinc-100 text-[8px] font-mono text-zinc-500">
              <span>不抢用户滚动条</span>
              <span className="text-zinc-900 font-bold">断点续写 →</span>
            </div>
          </div>
        </div>
      );

    /* 03 · SaaS 定价与支付审核自查台 */
    case 'paywall-lab':
      return (
        <div className="w-full h-full bg-[#F7F5EE] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="text-zinc-500">SOFT PAYWALL · 50%</span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
              CREEM PASS ✓
            </span>
          </div>

          <div className="grid grid-cols-12 gap-2 items-stretch my-auto">
            <div className="col-span-7 rounded-xl bg-white border border-zinc-300 p-2 space-y-1.5 relative overflow-hidden">
              <div className="h-1.5 w-3/4 rounded bg-zinc-800" />
              <div className="h-1.5 w-full rounded bg-zinc-300" />
              <div className="h-1.5 w-5/6 rounded bg-zinc-200 blur-[1px]" />
              <div className="pt-1 text-center">
                <span className="inline-block px-2 py-0.5 rounded-full bg-zinc-900 text-amber-300 text-[8px] font-bold">
                  解锁完整实战代码
                </span>
              </div>
            </div>
            <div className="col-span-5 rounded-xl bg-zinc-900 text-white p-2 flex flex-col justify-between">
              <div className="text-[8px] font-mono text-amber-300">LIFETIME</div>
              <div className="text-base font-extrabold leading-none">¥199</div>
              <div className="text-[8px] text-zinc-400">买断无续费</div>
            </div>
          </div>
        </div>
      );

    /* 04 · AI 等待体验与骨架屏实验室 */
    case 'waiting-lab':
      return (
        <div className="w-full h-full bg-[#F7F5EE] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500">
            <span>8s 生成等待对比</span>
            <span className="text-amber-700 font-bold">3 阶段进度</span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="rounded-lg bg-white/80 border border-zinc-200 p-2 flex flex-col items-center justify-center gap-1.5 text-center">
              <div className="w-5 h-5 rounded-full border-2 border-zinc-300 border-t-zinc-600 animate-spin" />
              <span className="text-[8px] font-mono text-rose-600">干转圈 · 流失 ✕</span>
            </div>
            <div className="rounded-lg bg-white border-[1.5px] border-zinc-900 p-2 space-y-1.5">
              <div className="text-[8px] font-bold text-emerald-700">② 正在构思排版…</div>
              <div className="h-2 w-full rounded bg-amber-100 animate-pulse" />
              <div className="h-2 w-4/5 rounded bg-stone-200 animate-pulse" />
              <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                <div className="h-full w-full bg-amber-400 animate-skill-progress" />
              </div>
            </div>
          </div>
        </div>
      );

    /* 05 · 15 秒无声宣传片分镜预览器 */
    case 'motion-lab':
      return (
        <div className="w-full h-full bg-[#F7F5EE] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 font-bold">9:16 竖屏</span>
            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">16:9 横屏</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 my-auto">
            <div className="w-11 h-16 rounded-lg bg-white border-[1.5px] border-zinc-900 p-1 flex flex-col justify-between">
              <div className="h-1 w-4 mx-auto rounded bg-zinc-200" />
              <div className="h-6 rounded bg-amber-100 border border-amber-300" />
              <div className="h-2 rounded bg-zinc-900" />
            </div>
            <div className="flex-1 h-16 rounded-lg bg-white border-[1.5px] border-zinc-900 p-1.5 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-mono text-zinc-400">
                <span>STORYBOARD</span>
                <span className="text-emerald-700 font-bold">60fps</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                <div className="h-full w-full bg-amber-400 animate-skill-progress" />
              </div>
              <div className="flex justify-between text-[7px] font-mono text-zinc-500">
                <span>0s 钩子</span>
                <span>5s 变身</span>
                <span>15s 收尾</span>
              </div>
            </div>
          </div>
        </div>
      );

    /* 07 · 3D 手工微缩岛实时切换台 */
    case 'craft-3d-lab':
      return (
        <div className="w-full h-full bg-[#161513] p-3 relative overflow-hidden flex flex-col justify-between">
          <img
            src="/previews/craft-woodblock.jpg"
            alt="一鱼海岛工坊 3D 榫卯木艺渲染预览"
            className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" />

          <div className="relative z-10 flex items-center gap-1 text-[8px] font-mono">
            <span className="px-1.5 py-0.5 rounded bg-amber-300 text-zinc-900 font-bold">
              woodblock · cardstock · papercut · clay
            </span>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-[10px] font-bold text-white leading-tight">
                一鱼海岛工坊 · 真 3D 实时交互
              </div>
              <div className="text-[8px] font-mono text-amber-200">Three.js r187 · 48kHz BGM · MP4</div>
            </div>
            <span className="px-1.5 py-0.5 rounded bg-black/65 text-zinc-200 text-[8px] font-mono backdrop-blur-xs shrink-0">
              在线可旋转
            </span>
          </div>
        </div>
      );

    /* 06 · 精装封面与安全区排版器 */
    case 'cover-lab':
    default:
      return (
        <div className="w-full h-full bg-[#F7F5EE] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[9px] font-mono">
            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
              左侧 40% 安全区
            </span>
            <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
              &lt; 100 KB · WebP
            </span>
          </div>

          <div className="rounded-xl bg-white border-[1.5px] border-zinc-900 p-2 grid grid-cols-12 gap-2 items-stretch my-auto">
            <div className="col-span-5 rounded-lg bg-[#141311] text-white p-2 flex flex-col justify-between relative">
              <div className="text-[7px] font-mono text-amber-300">SAFE 40%</div>
              <div className="space-y-1">
                <div className="text-[9px] font-bold leading-tight">前端叠字</div>
                <div className="h-1 w-4/5 rounded bg-amber-300/80" />
                <div className="h-1 w-3/5 rounded bg-white/35" />
              </div>
              <div className="text-[7px] font-mono text-zinc-400">零错别字</div>
            </div>

            <div className="col-span-7 rounded-lg bg-[#F7F5EE] border border-zinc-200 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[7px] font-mono text-zinc-500">
                <span>RIGHT 60%</span>
                <span className="text-zinc-900 font-bold">纯画面无字</span>
              </div>
              <div className="flex items-end gap-1.5 my-1">
                <div className="h-6 flex-1 rounded bg-stone-200 border border-zinc-300" />
                <div className="h-8 flex-1 rounded bg-amber-200/80 border border-amber-400" />
                <div className="h-10 flex-1 rounded bg-zinc-900" />
              </div>
              <div className="text-[7px] font-mono text-zinc-500">1200×630 · 0644</div>
            </div>
          </div>
        </div>
      );
  }
};
