import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  ArrowDown,
  PlayCircle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { OverviewSection } from './components/OverviewSection';
import { TokensSection } from './components/TokensSection';
import { SlotsSection } from './components/SlotsSection';
import { AutoLayoutSection } from './components/AutoLayoutSection';
import { CodeConnectSection } from './components/CodeConnectSection';
import { VideosSection } from './components/VideosSection';

const NAV_ITEMS = [
  { id: 'overview', label: '总览对比' },
  { id: 'tokens', label: '01 Tokens' },
  { id: 'slots', label: '02 Slots' },
  { id: 'autolayout', label: '03 Auto Layout' },
  { id: 'codeconnect', label: '04 Code Connect' },
  { id: 'videos', label: '05 视频清单' },
];

const CHECKLIST = [
  '所有颜色、圆角、间距都绑定了语义级 Figma Variables（不再写死孤立色值）',
  '容器型组件（卡片/弹窗/抽屉）只建 1 个外壳 + 原生 Slot，不再穷举几十个内容变体',
  '页面与组件全部使用 Auto Layout（配合 Fill / Hug / Wrap），只在角标等悬浮元素用绝对定位',
  '用超长文案和 320px 窄屏拉拽测试过组件，确认无重叠、无溢出、无截断',
  '和前端/客户端对齐了组件 Props 命名与 Variable Code Syntax，让 Code Connect & AI MCP 一次读懂',
];

export default function App() {
  const [activeId, setActiveId] = useState('overview');
  const [progress, setProgress] = useState(0);
  const navRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        return {
          id: item.id,
          top: el ? el.getBoundingClientRect().top : Infinity,
        };
      });
      const current = offsets.filter((o) => o.top <= 170).pop();
      if (current) {
        setActiveId(current.id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const activeEl = navRefs.current[activeId];
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeId]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAFAF9] text-zinc-900">
      {/* Sticky Top Navigation + Reading Progress */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAFAF9]/90 backdrop-blur-md">
        <div
          className="h-[2.5px] bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-500 transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
        <div className="mx-auto flex max-w-6xl flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4 px-3.5 sm:px-6 py-2 md:py-0 md:h-14">
          <div className="flex items-center justify-between gap-2">
            <a
              href="#top"
              className="flex items-center gap-2 font-bold text-sm tracking-tight text-zinc-900 shrink-0"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-white">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <span>现代设计系统手册</span>
              <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600">
                For UI Designers
              </span>
            </a>
            <span className="md:hidden font-mono text-[10px] font-medium text-zinc-400">
              {Math.round(progress)}%
            </span>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5 md:py-1 -mx-1 px-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    navRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 min-h-[34px] inline-flex items-center text-xs font-medium transition ${
                    isActive
                      ? 'bg-zinc-900 text-white shadow-2xs'
                      : 'text-zinc-600 hover:bg-stone-200/60 hover:text-zinc-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <div
        id="top"
        className="relative overflow-hidden border-b border-stone-200/80 bg-gradient-to-b from-white via-[#FAFAF9] to-[#FAFAF9]"
      >
        <div className="pointer-events-none absolute inset-0 dot-grid opacity-45" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-3 py-1 text-[11px] sm:text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>零代码基础友好 · 全程生活化类比 + 动手互动实验</span>
            </div>

            <h1 className="mt-4 sm:mt-5 text-[28px] sm:text-5xl font-extrabold tracking-tight text-zinc-900 leading-[1.2] sm:leading-[1.18]">
              给 UI 设计师的
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-600 bg-clip-text text-transparent">
                现代设计系统
              </span>
              <br />
              与设计转开发实战手册
            </h1>

            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg leading-relaxed text-zinc-600">
              不需要背诵代码语法。用「中央厨房配方表」「便当盒」「弹性队列」「组件身份证」四个生活类比，配合可实时点击、拖动、换肤的互动沙盒，一次性搞懂{' '}
              <strong className="text-zinc-900 font-semibold">Design Tokens</strong>、
              <strong className="text-zinc-900 font-semibold">Slots / children</strong>、
              <strong className="text-zinc-900 font-semibold">Auto Layout / Flexbox</strong> 与{' '}
              <strong className="text-zinc-900 font-semibold">Code Connect + Figma MCP</strong>。
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <a
                href="#overview"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-3 min-h-[46px] text-sm font-semibold text-white shadow-sm transition hover:bg-zinc-800"
              >
                <span>开始互动学习</span>
                <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href="#videos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 min-h-[46px] text-sm font-semibold text-zinc-800 transition hover:border-indigo-300 hover:text-indigo-700"
              >
                <PlayCircle className="h-4 w-4 text-indigo-600" />
                <span>直达 25 个精选视频清单</span>
              </a>
            </div>
          </div>

          {/* 4 Pillar Quick Preview Cards */}
          <div className="mt-10 sm:mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                href: '#tokens',
                num: '01',
                title: 'Design Tokens 三层链路',
                desc: '实时切浅色/暗黑/品牌主题，同步看 CSS / SwiftUI / Android 代码',
              },
              {
                href: '#slots',
                num: '02',
                title: 'Slots / children 拼装',
                desc: '亲手对比“288 个变体爆炸”vs“1 个便当盒外壳自由装积木”',
              },
              {
                href: '#autolayout',
                num: '03',
                title: 'Auto Layout ↔ Flexbox',
                desc: '拖动 320px~860px 滑块与超长文案，亲眼看图钉布局如何崩坏',
              },
              {
                href: '#codeconnect',
                num: '04',
                title: 'Code Connect & AI MCP',
                desc: '拨动组件 Props，看 Dev Mode 和 AI 如何告别散装 div',
              },
            ].map((card) => (
              <a
                key={card.num}
                href={card.href}
                className="group rounded-2xl border border-stone-200/90 bg-white/90 p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition hover:border-indigo-300 hover:bg-white hover:shadow-sm"
              >
                <div className="font-mono text-xs font-bold text-indigo-600">{card.num}</div>
                <div className="mt-1.5 text-sm font-bold text-zinc-900 group-hover:text-indigo-700 transition">
                  {card.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">{card.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Modules */}
      <main className="mx-auto max-w-6xl px-3.5 sm:px-6">
        <OverviewSection />
        <TokensSection />
        <SlotsSection />
        <AutoLayoutSection />
        <CodeConnectSection />
        <VideosSection />

        {/* Closing Designer Handoff Self-Check Card */}
        <section className="pb-16 sm:pb-20">
          <div className="rounded-2xl sm:rounded-3xl border border-zinc-800 bg-zinc-950 p-5 sm:p-10 text-zinc-100">
            <div className="max-w-3xl">
              <div className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Designer Handoff Checklist · 收藏带走
              </div>
              <h2 className="mt-2 text-lg sm:text-2xl font-bold text-white leading-snug">
                下次交付 Figma 设计稿给开发 / AI 前，用这 5 条快速自查
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                做到这 5 点，你的设计稿不仅能让前端和客户端工程师直呼丝滑，也能让 Cursor + Figma MCP 一次生成接近上线的生产级界面。
              </p>
            </div>

            <div className="mt-5 sm:mt-6 grid gap-2.5 sm:gap-3 grid-cols-1">
              {CHECKLIST.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 px-3.5 sm:px-4 py-3 text-[13px] sm:text-sm text-zinc-200 leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-8 text-center text-xs text-zinc-500">
        <div className="mx-auto max-w-6xl px-4">
          现代设计系统实战指南 · 专为 UI 设计师打造的交互式前端与多端协作入门手册
        </div>
      </footer>
    </div>
  );
}
