import { useState } from 'react';
import {
  PlayCircle,
  ExternalLink,
  Award,
  Globe,
  Compass,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import {
  VIDEOS,
  VIDEO_CATEGORIES,
  type VideoCategory,
} from '../data/videos';

const LEARNING_PATH = [
  {
    step: '第 1 站',
    title: '建立 Token 分层直觉',
    tip: '先看 B 站《Token 的 3 个层级》，再看 Figma 官方《Intro to variables》',
    cat: 'tokens' as VideoCategory,
  },
  {
    step: '第 2 站',
    title: '彻底告别变体爆炸',
    tip: '看 B 站《Figma Slot 专项教学》与官方《Getting started with Slots》',
    cat: 'slots' as VideoCategory,
  },
  {
    step: '第 3 站',
    title: '打通 Flexbox 布局思维',
    tip: '看《CSS for UI Designers: Flexbox ↔ Auto Layout》与酸梅干超人响应式实操',
    cat: 'autolayout' as VideoCategory,
  },
  {
    step: '第 4 站',
    title: '拥抱 Code Connect + AI',
    tip: '先花 5 分钟看官方《Code Connect explained in 5 minutes》，再看《Figma Skills for MCP》',
    cat: 'codeconnect' as VideoCategory,
  },
];

const CATEGORY_BADGE_LABEL: Record<VideoCategory, string> = {
  tokens: 'Variables & Tokens',
  slots: 'Properties & Slots',
  autolayout: 'Auto Layout & Flexbox',
  codeconnect: 'Code Connect & MCP',
};

export function VideosSection() {
  const [selectedCat, setSelectedCat] = useState<VideoCategory | 'all'>('all');
  const [selectedLang, setSelectedLang] = useState<'all' | 'zh' | 'en'>('all');

  const filtered = VIDEOS.filter((v) => {
    const matchCat = selectedCat === 'all' || v.category === selectedCat;
    const matchLang = selectedLang === 'all' || v.language === selectedLang;
    return matchCat && matchLang;
  });

  return (
    <section id="videos" className="scroll-mt-28 md:scroll-mt-20 py-12 sm:py-20">
      <SectionHeader
        badge="专题 05 · 精选视频学习清单"
        title="中英文高质量视频教程库（全部真实可直达）"
        subtitle="精选 Figma 官方 Config / Schema 大会演讲、官方最新功能教程，以及 Bilibili 口碑中文实战课。按专题与语言自由筛选，点击卡片直接打开原视频观看。"
        accent="amber"
      />

      {/* Recommended 4-Step Learning Path */}
      <div className="mb-7 sm:mb-8 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3.5 sm:mb-4">
          <Compass className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>零开发基础 UI 设计师的 4 步观看路线（点击可快速筛选）</span>
        </div>
        <div className="grid gap-2.5 sm:gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_PATH.map((item) => (
            <button
              key={item.step}
              type="button"
              onClick={() => setSelectedCat(item.cat)}
              className={`text-left rounded-xl border p-3.5 transition cursor-pointer ${
                selectedCat === item.cat
                  ? 'border-indigo-400 bg-indigo-50/60'
                  : 'border-stone-200 bg-stone-50/60 hover:border-stone-300 hover:bg-white'
              }`}
            >
              <div className="font-mono text-[11px] font-bold text-indigo-600">{item.step}</div>
              <div className="mt-1 text-sm font-bold text-zinc-900">{item.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{item.tip}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 sm:mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {VIDEO_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            const count =
              cat.id === 'all'
                ? VIDEOS.length
                : VIDEOS.filter((v) => v.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'border-zinc-900 bg-zinc-900 text-white shadow-xs'
                    : 'border-stone-200 bg-white text-zinc-600 hover:border-stone-300 hover:text-zinc-900'
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-stone-100 text-zinc-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Language Toggle */}
        <div className="grid grid-cols-3 sm:inline-flex rounded-xl border border-stone-200 bg-white p-1 text-xs font-medium">
          {[
            { id: 'all', label: '中英全部' },
            { id: 'zh', label: '中文 B站' },
            { id: 'en', label: '英文 YouTube' },
          ].map((lang) => (
            <button
              key={lang.id}
              type="button"
              onClick={() => setSelectedLang(lang.id as 'all' | 'zh' | 'en')}
              className={`min-h-[34px] rounded-lg px-2.5 sm:px-3 py-1 transition cursor-pointer ${
                selectedLang === lang.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Video Cards Grid */}
      <div className="grid gap-3.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((video) => (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              {/* Top Badges */}
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    video.language === 'zh'
                      ? 'bg-pink-50 text-pink-700 border border-pink-200/70'
                      : 'bg-sky-50 text-sky-700 border border-sky-200/70'
                  }`}
                >
                  <Globe className="h-3 w-3" />
                  {video.language === 'zh' ? '中文' : 'English'}
                </span>

                {video.isOfficial && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700 border border-indigo-200/70">
                    <Award className="h-3 w-3" />
                    Figma 官方
                  </span>
                )}

                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-medium text-zinc-600">
                  {CATEGORY_BADGE_LABEL[video.category]}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-[15px] font-bold text-zinc-900 leading-snug group-hover:text-indigo-600 transition">
                {video.title}
              </h3>

              {/* Source + Meta */}
              <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-zinc-400 font-medium">
                <span>{video.source}</span>
                <span>·</span>
                <span>{video.meta}</span>
              </div>

              {/* Takeaways */}
              <p className="mt-2.5 sm:mt-3 text-xs leading-relaxed text-zinc-600">
                {video.takeaways}
              </p>
            </div>

            {/* Footer Link */}
            <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3.5 text-xs">
              <span className="font-medium text-zinc-500">
                {video.recommendedFor ? `适合：${video.recommendedFor}` : '推荐观看'}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 group-hover:translate-x-0.5 transition shrink-0">
                <PlayCircle className="h-3.5 w-3.5" />
                观看视频
                <ExternalLink className="h-3 w-3" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
