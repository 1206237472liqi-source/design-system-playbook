import { useState } from 'react';
import {
  Package,
  AlertTriangle,
  Sparkles,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Image as ImageIcon,
  Tag,
  BarChart3,
  FileText,
  MousePointerClick,
  Layers,
  Code2,
} from 'lucide-react';
import { SectionHeader, AnalogyCard } from './SectionHeader';

type BlockId = 'cover' | 'badges' | 'kpi' | 'text' | 'actions';

interface SlotBlockMeta {
  id: BlockId;
  label: string;
  figmaName: string;
  reactTag: string;
  icon: typeof ImageIcon;
  desc: string;
}

const ALL_BLOCKS: Record<BlockId, SlotBlockMeta> = {
  cover: {
    id: 'cover',
    label: '封面配图',
    figmaName: '◇ CoverBanner',
    reactTag: '<CoverBanner ratio="16:9" />',
    icon: ImageIcon,
    desc: '顶部视觉头图或插画区',
  },
  badges: {
    id: 'badges',
    label: '状态标签组',
    figmaName: '◇ BadgeRow',
    reactTag: '<BadgeRow tags={["新品", "热销"]} />',
    icon: Tag,
    desc: '状态徽章 / 分类标签',
  },
  text: {
    id: 'text',
    label: '标题与正文',
    figmaName: '◇ CardCopy',
    reactTag: '<CardCopy title="季度营收报告" />',
    icon: FileText,
    desc: '主标题 + 简短说明文案',
  },
  kpi: {
    id: 'kpi',
    label: '核心数据指标',
    figmaName: '◇ MetricStat',
    reactTag: '<MetricStat value="+38.4%" trend="up" />',
    icon: BarChart3,
    desc: '大字号 KPI 数字与趋势',
  },
  actions: {
    id: 'actions',
    label: '底部操作按钮',
    figmaName: '◇ ActionFooter',
    reactTag: '<ActionFooter primary="查看详情" />',
    icon: MousePointerClick,
    desc: '确认 / 次要按钮组',
  },
};

export function SlotsSection() {
  const [sizeCount, setSizeCount] = useState(3);
  const [headerCount, setHeaderCount] = useState(3);
  const [bodyCount, setBodyCount] = useState(4);
  const [footerCount, setFooterCount] = useState(3);
  const [stateCount, setStateCount] = useState(2);

  const totalVariants = sizeCount * headerCount * bodyCount * footerCount * stateCount;

  const [cardPadding, setCardPadding] = useState<'compact' | 'normal' | 'spacious'>('normal');
  const [elevated, setElevated] = useState(true);
  const [selectedBorder, setSelectedBorder] = useState(false);
  const [blocks, setBlocks] = useState<BlockId[]>(['badges', 'text', 'kpi', 'actions']);
  const [activeTarget, setActiveTarget] = useState<string | null>(null);

  const toggleBlock = (id: BlockId) => {
    setBlocks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= blocks.length) return;
    setBlocks((prev) => {
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(nextIdx, 0, moved);
      return copy;
    });
  };

  const toggleTarget = (target: string) => {
    setActiveTarget((prev) => (prev === target ? null : target));
  };

  const paddingClass =
    cardPadding === 'compact' ? 'p-3' : cardPadding === 'normal' ? 'p-4 sm:p-5' : 'p-5 sm:p-7';

  return (
    <section
      id="slots"
      className="scroll-mt-28 md:scroll-mt-20 py-12 sm:py-20 border-b border-stone-200/80"
    >
      <SectionHeader
        badge="专题 02 · 组合式组件架构"
        title="前端传 children / Slot（插槽）拼装内容是什么意思？"
        subtitle="你是不是遇到过：每次业务方要在卡片里加个新元素，你就被迫给主组件多建 12 个变体？搞懂前端的 children 和 Figma 原生 Slots，1 个组件壳就能顶 200 个变体。"
        accent="violet"
      />

      <AnalogyCard
        icon={<Package className="h-5 w-5" />}
        title="日式便当盒 & 乐高底板"
        lead="不要为每一种菜品搭配都单独开模做一个新的便当盒，而是只做 1 个标准盒子，里面留出可自由放菜的格子！"
      >
        <p>
          <strong className="text-zinc-900">Props（组件属性）= 便当盒外壳的开关：</strong>
          比如盒子尺寸（小/中/大）、有没有阴影、边框高亮与否。它们数量有限、规则明确，适合用布尔开关或下拉菜单控制。
        </p>
        <p>
          <strong className="text-zinc-900">Slot / children（插槽）= 盒子里留白的格子：</strong>
          组件作者只规定好外壳的圆角、内边距和内部排列间距（Auto Layout），把中间区域设为 <strong>Slot（粉色虚线框）</strong>。今天业务想放“配图 + 标签”，明天想放“数据指标 + 按钮”，使用方直接往格子里塞积木即可，<strong>主组件数量永远保持为 1！</strong>
        </p>
        <p>
          <strong className="text-zinc-900">Figma 官方黄金法则：</strong>
          <span className="rounded bg-violet-100 px-1.5 py-0.5 font-semibold text-violet-900">
            Instance Swap（实例替换）用来「单选一个」
          </span>
          （如按钮左侧换一个小图标），而
          <span className="ml-1 rounded bg-pink-100 px-1.5 py-0.5 font-semibold text-pink-900">
            Slot（插槽）用来「自由拼装多块内容」
          </span>
          （对应 React 的 <code className="font-mono text-xs">{'{children}'}</code>、Vue 的 <code className="font-mono text-xs">&lt;slot /&gt;</code>、SwiftUI 的 <code className="font-mono text-xs">@ViewBuilder</code>）。
        </p>
      </AnalogyCard>

      {/* Side-by-Side Comparison Lab */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Legacy Variant Explosion */}
        <div className="lg:col-span-5 min-w-0 rounded-2xl sm:rounded-3xl border border-rose-200/90 bg-white p-4 sm:p-6 shadow-[0_2px_12px_rgba(225,29,72,0.04)] flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 border border-rose-200">
              <AlertTriangle className="h-3.5 w-3.5" />
              传统做法：变体穷举爆炸
            </span>
            <span className="font-mono text-xs text-rose-600 font-bold">
              维护地狱
            </span>
          </div>

          <h3 className="mt-4 text-base sm:text-lg font-bold text-zinc-900">
            试着多勾选几个业务需求，看变体数如何失控
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500">
            传统方式下，设计师必须把所有可能的组合提前画成独立 Variant，数量是<strong>相乘</strong>而不是相加：
          </p>

          <div className="mt-5 space-y-3.5">
            {[
              { label: '尺寸 Size（小/中/大）', val: sizeCount, set: setSizeCount, max: 4 },
              { label: '头部样式（无/标题/头像/角标）', val: headerCount, set: setHeaderCount, max: 4 },
              { label: '中间内容（文本/图文/KPI/列表）', val: bodyCount, set: setBodyCount, max: 5 },
              { label: '底部操作（无/单按钮/双按钮）', val: footerCount, set: setFooterCount, max: 4 },
              { label: '交互状态（默认/悬浮/选中）', val: stateCount, set: setStateCount, max: 3 },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3"
              >
                <span className="text-xs font-medium text-zinc-700">{item.label}</span>
                <div className="inline-flex self-start sm:self-auto items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 p-1">
                  {Array.from({ length: item.max }, (_, idx) => idx + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => item.set(n)}
                      className={`h-8 w-8 sm:h-7 sm:w-7 rounded-md font-mono text-xs font-semibold transition cursor-pointer ${
                        item.val === n
                          ? 'bg-rose-600 text-white shadow-2xs'
                          : 'text-zinc-500 hover:bg-white hover:text-zinc-900'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Big Multiplier Result */}
          <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-center">
            <div className="font-mono text-xs text-rose-700">
              {sizeCount} × {headerCount} × {bodyCount} × {footerCount} × {stateCount} =
            </div>
            <div className="mt-1 text-3xl sm:text-4xl font-extrabold tracking-tight text-rose-600">
              {totalVariants} <span className="text-sm sm:text-base font-bold">个主组件变体！</span>
            </div>
            <p className="mt-1.5 text-xs text-rose-800/80 leading-relaxed">
              {totalVariants >= 100
                ? '警告：每次改一下卡片圆角或内边距，都要批量修改上百个变体，Figma 内存直接拉满！'
                : '哪怕只加 1 个新业务场景，变体数量就会立刻翻倍！'}
            </p>
          </div>

          {/* Visual Variant Grid Stress Preview */}
          <div className="mt-5 flex-1 rounded-xl border border-dashed border-rose-300 bg-stone-50 p-3">
            <div className="mb-2 flex items-center justify-between text-[11px] text-zinc-500">
              <span>Figma 变体画板实况</span>
              <span className="font-mono text-rose-600">
                前 {Math.min(totalVariants, 72)} / {totalVariants} 个
              </span>
            </div>
            <div className="grid grid-cols-8 sm:grid-cols-9 gap-1">
              {Array.from({ length: Math.min(totalVariants, 72) }).map((_, i) => (
                <div
                  key={i}
                  className="h-4 rounded-[3px] border border-purple-300/80 bg-purple-100/70 flex flex-col justify-center px-0.5 gap-0.5"
                >
                  <div className="h-0.5 w-2/3 bg-purple-400/70 rounded-full" />
                  <div className="h-0.5 w-full bg-purple-300/70 rounded-full" />
                </div>
              ))}
            </div>
            {totalVariants > 72 && (
              <div className="mt-2 text-center font-mono text-[10px] text-rose-600">
                ……还有 {totalVariants - 72} 个几乎一样的变体铺满画布……
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Modern Slot / Children Builder */}
        <div className="lg:col-span-7 min-w-0 rounded-2xl sm:rounded-3xl border border-emerald-200/90 bg-white p-4 sm:p-6 shadow-[0_2px_16px_rgba(5,150,105,0.05)] flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
              <Sparkles className="h-3.5 w-3.5" />
              现代做法：1 个 Card 壳 + Slot / children
            </span>
            <span className="font-mono text-xs text-emerald-700 font-bold">
              主组件总数 = 1 个
            </span>
          </div>

          <h3 className="mt-4 text-base sm:text-lg font-bold text-zinc-900">
            动手拼装：只用 1 个容器壳，自由组合内部积木
          </h3>

          {/* Shell Props Controls */}
          <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 rounded-xl border border-stone-200 bg-stone-50/80 p-3 text-xs">
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <span className="font-semibold text-zinc-700 shrink-0">外壳 Props：</span>
              <div className="inline-flex rounded-lg border border-stone-200 bg-white p-0.5">
                {(
                  [
                    ['compact', '紧凑'],
                    ['normal', '标准'],
                    ['spacious', '宽松'],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setCardPadding(val)}
                    className={`min-h-[32px] rounded-md px-2.5 py-1 font-medium transition cursor-pointer ${
                      cardPadding === val
                        ? 'bg-zinc-900 text-white'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 min-h-[34px] cursor-pointer select-none text-zinc-700">
                <input
                  type="checkbox"
                  checked={elevated}
                  onChange={(e) => setElevated(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600 rounded"
                />
                <span>阴影 elevated</span>
              </label>
              <label className="inline-flex items-center gap-2 min-h-[34px] cursor-pointer select-none text-zinc-700">
                <input
                  type="checkbox"
                  checked={selectedBorder}
                  onChange={(e) => setSelectedBorder(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600 rounded"
                />
                <span>选中态 selected</span>
              </label>
            </div>
          </div>

          {/* Block Palette */}
          <div className="mt-4">
            <div className="text-xs font-semibold text-zinc-600 mb-2">
              点击开关积木，放入下方粉色 Slot 插槽（对应前端 children）：
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.values(ALL_BLOCKS) as SlotBlockMeta[]).map((b) => {
                const Icon = b.icon;
                const active = blocks.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggleBlock(b.id)}
                    className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'border-pink-400 bg-pink-50 text-pink-800 shadow-xs'
                        : 'border-stone-200 bg-white text-zinc-600 hover:border-stone-300'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{b.label}</span>
                    {active ? (
                      <Trash2 className="h-3 w-3 text-pink-500 ml-0.5" />
                    ) : (
                      <Plus className="h-3 w-3 text-zinc-400 ml-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Composed Card Canvas */}
          <div className="mt-5 rounded-2xl border border-stone-200 dot-grid p-3.5 sm:p-5 flex justify-center">
            <div
              onMouseEnter={() => setActiveTarget('card')}
              onMouseLeave={() => setActiveTarget(null)}
              className={`w-full max-w-md rounded-2xl bg-white transition-all duration-200 ${paddingClass} ${
                selectedBorder
                  ? 'border-2 border-indigo-600 ring-4 ring-indigo-500/10'
                  : 'border border-stone-200'
              } ${elevated ? 'shadow-lg shadow-zinc-900/5' : 'shadow-none'}`}
            >
              {/* Figma Component Top Tag */}
              <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-mono">
                <span className="text-purple-600 font-semibold truncate">◆ Card (主组件外壳)</span>
                <span className="text-pink-600 font-semibold shrink-0">Slot: children</span>
              </div>

              {/* Pink Figma Slot Area */}
              <div
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setActiveTarget('slot');
                }}
                onMouseLeave={() => setActiveTarget(null)}
                className={`rounded-xl border-2 border-dashed border-pink-400/80 figma-slot-border p-2.5 sm:p-3 space-y-2.5 sm:space-y-3 transition ${
                  activeTarget === 'slot' ? 'ring-2 ring-pink-400/30' : ''
                }`}
              >
                {blocks.length === 0 ? (
                  <div className="py-8 text-center text-xs text-pink-700/80">
                    粉色 Slot 插槽目前为空——点击上方任意积木塞进来！
                  </div>
                ) : (
                  blocks.map((id, idx) => {
                    const isHover = activeTarget === id;
                    return (
                      <div
                        key={id}
                        onMouseEnter={(e) => {
                          e.stopPropagation();
                          setActiveTarget(id);
                        }}
                        onMouseLeave={() => setActiveTarget('slot')}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleTarget(id);
                        }}
                        className={`rounded-lg border bg-white p-2.5 sm:p-3 transition ${
                          isHover
                            ? 'border-indigo-500 ring-2 ring-indigo-500/20'
                            : 'border-stone-200/90'
                        }`}
                      >
                        {/* Non-overlapping Block Mini Header with Touch-Friendly Reorder */}
                        <div className="mb-2 flex items-center justify-between gap-2 border-b border-stone-100 pb-1.5">
                          <span className="font-mono text-[10px] text-zinc-400 truncate">
                            {ALL_BLOCKS[id].figmaName}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveBlock(idx, -1);
                              }}
                              disabled={idx === 0}
                              className="h-7 w-7 flex items-center justify-center rounded-md bg-stone-100 text-zinc-600 hover:bg-stone-200 disabled:opacity-30 cursor-pointer"
                              aria-label="上移积木"
                              title="上移"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                moveBlock(idx, 1);
                              }}
                              disabled={idx === blocks.length - 1}
                              className="h-7 w-7 flex items-center justify-center rounded-md bg-stone-100 text-zinc-600 hover:bg-stone-200 disabled:opacity-30 cursor-pointer"
                              aria-label="下移积木"
                              title="下移"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {id === 'cover' && (
                          <div className="h-20 rounded-md bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 flex items-center justify-center px-2 text-center text-xs font-semibold text-white/95">
                            16:9 封面头图积木 · CoverBanner
                          </div>
                        )}
                        {id === 'badges' && (
                          <div className="flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                              新品推荐
                            </span>
                            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                              Q4 核心指标
                            </span>
                          </div>
                        )}
                        {id === 'text' && (
                          <div>
                            <div className="text-sm font-bold text-zinc-900">季度营收增长分析</div>
                            <div className="mt-0.5 text-xs text-zinc-500 leading-relaxed">
                              通过组合式卡片自由拼装内容，完全不修改主组件外壳。
                            </div>
                          </div>
                        )}
                        {id === 'kpi' && (
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <div className="text-[11px] text-zinc-500">环比增长率</div>
                              <div className="text-2xl font-extrabold text-zinc-900">+38.4%</div>
                            </div>
                            <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-800 shrink-0">
                              ↑ 优于预期
                            </span>
                          </div>
                        )}
                        {id === 'actions' && (
                          <div className="flex items-center gap-2">
                            <span className="flex-1 rounded-lg bg-zinc-900 py-2 text-center text-xs font-semibold text-white">
                              查看详情
                            </span>
                            <span className="rounded-lg border border-stone-200 px-3 py-2 text-xs font-medium text-zinc-700">
                              导出
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Live 1:1 Mapping: Figma Layers <-> React JSX */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {/* Figma Layer Tree */}
            <div className="min-w-0 rounded-xl border border-stone-200 bg-stone-50 p-3.5">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-zinc-700">
                <Layers className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                <span>Figma 图层结构（点击/悬停联动）</span>
              </div>
              <div className="space-y-1 font-mono text-[11px]">
                <button
                  type="button"
                  onMouseEnter={() => setActiveTarget('card')}
                  onMouseLeave={() => setActiveTarget(null)}
                  onClick={() => toggleTarget('card')}
                  className={`w-full text-left rounded px-2 py-1.5 cursor-pointer transition ${
                    activeTarget === 'card'
                      ? 'bg-purple-100 text-purple-900 font-semibold'
                      : 'text-purple-700 hover:bg-purple-50'
                  }`}
                >
                  ◆ Card <span className="text-zinc-400">({cardPadding})</span>
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setActiveTarget('slot')}
                  onMouseLeave={() => setActiveTarget(null)}
                  onClick={() => toggleTarget('slot')}
                  className={`w-[calc(100%-0.75rem)] ml-3 text-left rounded px-2 py-1.5 cursor-pointer transition ${
                    activeTarget === 'slot'
                      ? 'bg-pink-100 text-pink-900 font-semibold'
                      : 'text-pink-700 hover:bg-pink-50'
                  }`}
                >
                  # content <span className="text-pink-500">[Slot]</span>
                </button>
                {blocks.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onMouseEnter={() => setActiveTarget(id)}
                    onMouseLeave={() => setActiveTarget(null)}
                    onClick={() => toggleTarget(id)}
                    className={`w-[calc(100%-1.5rem)] ml-6 text-left rounded px-2 py-1.5 cursor-pointer transition ${
                      activeTarget === id
                        ? 'bg-indigo-100 text-indigo-900 font-semibold'
                        : 'text-zinc-700 hover:bg-stone-100'
                    }`}
                  >
                    {ALL_BLOCKS[id].figmaName}
                  </button>
                ))}
              </div>
            </div>

            {/* React JSX Equivalent */}
            <div className="min-w-0 rounded-xl border border-zinc-800 bg-zinc-950 p-3.5 text-zinc-100">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-zinc-300">
                <Code2 className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                <span>React 前端代码（一一对应）</span>
              </div>
              <div className="space-y-1 font-mono text-[11px] overflow-x-auto pb-1">
                <div
                  onMouseEnter={() => setActiveTarget('card')}
                  onMouseLeave={() => setActiveTarget(null)}
                  onClick={() => toggleTarget('card')}
                  className={`rounded px-2 py-1 whitespace-nowrap cursor-pointer transition ${
                    activeTarget === 'card' ? 'bg-purple-500/30 text-purple-200' : 'text-sky-300'
                  }`}
                >
                  {`<Card padding="${cardPadding}"${elevated ? ' elevated' : ''}${selectedBorder ? ' selected' : ''}>`}
                </div>
                <div
                  onMouseEnter={() => setActiveTarget('slot')}
                  onMouseLeave={() => setActiveTarget(null)}
                  onClick={() => toggleTarget('slot')}
                  className={`ml-2 rounded px-2 py-0.5 text-[10px] whitespace-nowrap cursor-pointer transition ${
                    activeTarget === 'slot' ? 'bg-pink-500/30 text-pink-200' : 'text-pink-400/80'
                  }`}
                >
                  {'{/* 夹在标签中间的，就是 children / Slot */}'}
                </div>
                {blocks.map((id) => (
                  <div
                    key={id}
                    onMouseEnter={() => setActiveTarget(id)}
                    onMouseLeave={() => setActiveTarget(null)}
                    onClick={() => toggleTarget(id)}
                    className={`ml-4 rounded px-2 py-1 whitespace-nowrap cursor-pointer transition ${
                      activeTarget === id
                        ? 'bg-indigo-500/35 text-indigo-200 font-semibold'
                        : 'text-emerald-300'
                    }`}
                  >
                    {ALL_BLOCKS[id].reactTag}
                  </div>
                ))}
                <div
                  onMouseEnter={() => setActiveTarget('card')}
                  onMouseLeave={() => setActiveTarget(null)}
                  onClick={() => toggleTarget('card')}
                  className={`rounded px-2 py-1 cursor-pointer transition ${
                    activeTarget === 'card' ? 'bg-purple-500/30 text-purple-200' : 'text-sky-300'
                  }`}
                >
                  {'</Card>'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
