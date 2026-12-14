import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  XCircle,
  Palette,
  Layers,
  LayoutGrid,
  Link2,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';

interface ComparisonRow {
  id: string;
  dimension: string;
  icon: typeof Palette;
  legacyTitle: string;
  legacyPain: string;
  modernTitle: string;
  modernGain: string;
  jumpTo: string;
}

const COMPARISONS: ComparisonRow[] = [
  {
    id: 'tokens',
    dimension: '色彩与样式管理',
    icon: Palette,
    legacyTitle: '静态 Styles（死色值）',
    legacyPain:
      'Color Style 不能互相引用。想加一套暗黑模式或品牌换肤？设计师要手动重涂上百个页面，开发也要把代码里的 #Hex 逐个替换。',
    modernTitle: 'Figma Variables / Design Tokens',
    modernGain:
      '基础层 → 语义层 → 组件层三层引用。改一处语义变量，Figma 一键换肤，Web / iOS / Android 三端代码自动同步。',
    jumpTo: '#tokens',
  },
  {
    id: 'slots',
    dimension: '组件结构与扩展',
    icon: Layers,
    legacyTitle: 'Variants 变体穷举（组合爆炸）',
    legacyPain:
      '业务说卡片要加个角标、换个图表、加两个按钮？每次都新增一组变体，很快膨胀出几百个“克隆体”，改个圆角改到怀疑人生。',
    modernTitle: 'Component Properties + 原生 Slots',
    modernGain:
      '像“便当盒”一样只维护 1 个标准容器外壳，有限开关交给 Props，中间自由内容留给 Slot（对应前端 children），告别变体爆炸。',
    jumpTo: '#slots',
  },
  {
    id: 'layout',
    dimension: '页面排版与适配',
    icon: LayoutGrid,
    legacyTitle: '自由拖拽 + Constraints 图钉',
    legacyPain:
      '图层像用图钉钉在画布上，彼此不认识。一旦换小屏手机或翻译成长文案，文字立刻和按钮重叠、标签冲出边界。',
    modernTitle: 'Auto Layout（与 Flexbox 同源）',
    modernGain:
      '元素按规则弹性排队，自带 Gap、Padding、Wrap 折行和 Fill/Hug 拉伸。设计师在 Figma 里配的规则，就是浏览器真实的 Flexbox。',
    jumpTo: '#autolayout',
  },
  {
    id: 'handoff',
    dimension: '设计到研发交付',
    icon: Link2,
    legacyTitle: '人工红线标注 + 开发看图猜代码',
    legacyPain:
      'Figma 里的 Button 和代码仓库毫无关系。开发点开 Dev Mode 只看到一堆孤立的 CSS 宽高色值，经常重复造轮子。',
    modernTitle: 'Code Connect + Variable Code Syntax',
    modernGain:
      '给 Figma 组件贴上真实代码仓库的“身份证”。开发点中组件直接看到团队生产级调用代码与精确变量名。',
    jumpTo: '#codeconnect',
  },
  {
    id: 'ai',
    dimension: 'AI 辅助还原代码',
    icon: Sparkles,
    legacyTitle: '截图丢给 AI（看图盲猜）',
    legacyPain:
      'AI 只看到像素图，吐出满屏散装 <div> 和硬编码 px/色值，既不用团队组件库，也丢失暗黑模式和交互状态。',
    modernTitle: 'Figma MCP + Code Connect',
    modernGain:
      'Cursor 等 AI 工具通过 MCP 读取结构化语义：直接调用你团队现成的 <Button> 和语义 Token，一次生成可上线的代码。',
    jumpTo: '#codeconnect',
  },
];

const PIPELINE_STEPS = [
  { num: '01', label: 'Design Tokens', sub: '统一视觉变量' },
  { num: '02', label: 'Props + Slots', sub: '组合式组件壳' },
  { num: '03', label: 'Auto Layout', sub: '弹性布局协议' },
  { num: '04', label: 'Code Connect', sub: '绑定真实代码' },
  { num: '05', label: '多端 / AI 落地', sub: '无损生成 UI' },
];

export function OverviewSection() {
  const [focusMode, setFocusMode] = useState<'both' | 'legacy' | 'modern'>('both');

  return (
    <section
      id="overview"
      className="scroll-mt-28 md:scroll-mt-20 py-12 sm:py-20 border-b border-stone-200/80"
    >
      <SectionHeader
        badge="总览 · 范式演进"
        title="2022 传统做法 vs 现代设计系统：为什么画图方式彻底变了？"
        subtitle="过去的设计稿像一张“高清静态照片”，开发只能对着照片临摹；而现代设计系统是一份“活的工程协议”，设计师在 Figma 里做的每一个结构决策，都能直接被代码和 AI 读懂。"
      />

      {/* Visual Evolution Pipeline */}
      <div className="mb-8 sm:mb-10 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            现代设计系统的 5 环协作闭环
          </span>
          <span className="text-xs text-indigo-600 font-medium">
            每一环都对应下方的一个互动专题
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 sm:grid-cols-5">
          {PIPELINE_STEPS.map((step, idx) => (
            <div
              key={step.num}
              className={`relative flex items-center ${
                idx === PIPELINE_STEPS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="w-full rounded-xl border border-stone-200/90 bg-stone-50/70 p-3 sm:p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50/40">
                <div className="font-mono text-[11px] font-semibold text-indigo-600">
                  STEP {step.num}
                </div>
                <div className="mt-1 text-xs sm:text-sm font-bold text-zinc-900">
                  {step.label}
                </div>
                <div className="mt-0.5 text-[11px] sm:text-xs text-zinc-500">{step.sub}</div>
              </div>
              {idx < PIPELINE_STEPS.length - 1 && (
                <ArrowRight className="hidden sm:block h-4 w-4 shrink-0 text-stone-400 mx-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-5 sm:mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs sm:text-sm font-medium text-zinc-600">
          切换视角，一眼看懂新旧模式的核心差异：
        </div>
        <div className="grid grid-cols-3 sm:inline-flex rounded-xl border border-stone-200 bg-white p-1 text-xs font-medium shadow-xs">
          {[
            { id: 'both', label: '并排对比' },
            { id: 'legacy', label: '2022 痛点' },
            { id: 'modern', label: '现代解法' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFocusMode(tab.id as 'both' | 'legacy' | 'modern')}
              className={`min-h-[36px] rounded-lg px-2.5 sm:px-3 py-1.5 transition cursor-pointer ${
                focusMode === tab.id
                  ? 'bg-zinc-900 text-white shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Cards */}
      <div className="space-y-4">
        {COMPARISONS.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.id}
              className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-6 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition hover:border-stone-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-zinc-700">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-zinc-900">
                    {row.dimension}
                  </h3>
                </div>
                <a
                  href={row.jumpTo}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50/70 px-2.5 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-100/70 hover:text-indigo-800 transition"
                >
                  去实验
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div
                className={`grid gap-3 sm:gap-4 ${
                  focusMode === 'both' ? 'md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {focusMode !== 'modern' && (
                  <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-3.5 sm:p-4">
                    <div className="flex items-start gap-2 text-xs font-semibold text-rose-700">
                      <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>2022 传统做法 · {row.legacyTitle}</span>
                    </div>
                    <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-zinc-700">
                      {row.legacyPain}
                    </p>
                  </div>
                )}

                {focusMode !== 'legacy' && (
                  <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/45 p-3.5 sm:p-4">
                    <div className="flex items-start gap-2 text-xs font-semibold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>现代设计系统 · {row.modernTitle}</span>
                    </div>
                    <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-zinc-700">
                      {row.modernGain}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
