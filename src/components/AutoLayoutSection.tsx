import { useState } from 'react';
import {
  Pin,
  Smartphone,
  Tablet,
  Monitor,
  AlertOctagon,
  CheckCircle2,
  Grid3X3,
  Info,
  MoveHorizontal,
} from 'lucide-react';
import { SectionHeader, AnalogyCard } from './SectionHeader';

type CopyMode = 'short' | 'longZh' | 'longEn';

const COPY_DATA: Record<
  CopyMode,
  { label: string; title: string; desc: string; tags: string[]; price: string; cta: string }
> = {
  short: {
    label: '正常短文案',
    title: '降噪无线耳机 Pro',
    desc: '48 小时超长续航，空间音频。',
    tags: ['新品', '免息'],
    price: '¥1,499',
    cta: '立即购买',
  },
  longZh: {
    label: '超长中文文案（常见业务暴击）',
    title: '旗舰级主动降噪头戴式无线蓝牙耳机 2026 尊享版（附便携收纳盒）',
    desc: '支持自适应环境通透模式、双设备无缝切换与无损高解析音频协议，全天候佩戴舒适不夹耳。',
    tags: ['限时直降', '24期免息', '次日达', '官方延保'],
    price: '¥1,499',
    cta: '加入购物车',
  },
  longEn: {
    label: '多语言出海（德语/英文长词）',
    title: 'Ultra-Lightweight Active Noise Cancelling Wireless Studio Headphones',
    desc: 'Adaptive transparency with spatial audio calibration for desktop and mobile workflows.',
    tags: ['Best Seller', 'Free Shipping', '2-Year Warranty', 'USB-C'],
    price: '$249.00',
    cta: 'Add to Cart',
  },
};

const FLEXBOX_MAPPING = [
  {
    figma: 'Horizontal / Vertical',
    css: 'flex-direction: row / column',
    meaning: '排队方向：横着排一列，还是竖着叠一摞。',
  },
  {
    figma: 'Gap（间距）',
    css: 'gap: 12px',
    meaning: '队伍里相邻两个人之间的固定安全距离，不用再手动量边距！',
  },
  {
    figma: 'Padding（内边距）',
    css: 'padding: 16px 20px',
    meaning: '盒子内壁到内容之间的呼吸留白（上右下左）。',
  },
  {
    figma: 'Space Between（Auto Gap）',
    css: 'justify-content: space-between',
    meaning: '把左右两端的元素顶到最边上，中间自动吃掉所有剩余空间（导航栏最常用）。',
  },
  {
    figma: '九宫格对齐 Alignment',
    css: 'justify-content + align-items',
    meaning: '控制队伍在“前进方向（主轴）”和“垂直方向（交叉轴）”上靠头、居中还是靠尾。',
  },
  {
    figma: 'Fill Container（撑满）',
    css: 'flex: 1 / width: 100%',
    meaning: '像海绵一样把父容器剩下的宽度全部吃满；父容器变窄时它也会乖乖收缩。',
  },
  {
    figma: 'Hug Contents（包裹）',
    css: 'width: fit-content',
    meaning: '紧贴着里面文字/图标的大小自动伸缩（按钮和标签最常用，绝不会被压扁）。',
  },
  {
    figma: 'Fixed（固定宽高）',
    css: 'width: 72px; flex-shrink: 0',
    meaning: '锁死尺寸不动（例如头像、商品缩略图，防止被文字挤变形）。',
  },
  {
    figma: 'Wrap（自动换行）',
    css: 'flex-wrap: wrap',
    meaning: '一行放不下时自动折到下一行继续排，标签组和商品网格的救星！',
  },
  {
    figma: 'Min / Max Width',
    css: 'min-width / max-width',
    meaning: '给弹性元素设定“底线和天花板”：大屏别拉得太长，小屏别压得太窄。',
  },
  {
    figma: 'Ignore Auto Layout',
    css: 'position: absolute',
    meaning: '跳出队列悬浮在角落，仅用于红点角标、关闭叉号、装饰光晕等少数场景。',
  },
];

export function AutoLayoutSection() {
  const [canvasWidth, setCanvasWidth] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 320 : 460,
  );
  const [copyMode, setCopyMode] = useState<CopyMode>('longZh');
  const [showGuides, setShowGuides] = useState(true);

  const copy = COPY_DATA[copyMode];

  const isNarrow = canvasWidth < 500;
  const isVeryNarrow = canvasWidth < 390;
  const hasLongCopy = copyMode !== 'short';

  const bugs: string[] = [];
  if (isNarrow || hasLongCopy) {
    bugs.push('标题与右侧价格/按钮发生碰撞重叠（彼此互不知晓位置）');
  }
  if (hasLongCopy || isNarrow) {
    bugs.push('标签组无法自动换行，直接冲出卡片右侧边界');
  }
  if (hasLongCopy) {
    bugs.push('卡片高度被固定死，超长描述向下溢出或被截断');
  }

  return (
    <section
      id="autolayout"
      className="scroll-mt-28 md:scroll-mt-20 py-12 sm:py-20 border-b border-stone-200/80"
    >
      <SectionHeader
        badge="专题 03 · 响应式布局底层逻辑"
        title="为什么少用绝对定位 Constraints，改用 Auto Layout / Flexbox？"
        subtitle="你有没有疑惑过：为什么明明在 Figma 里画得漂漂亮亮，开发一换小屏手机或塞进真实数据，页面就撞车了？动手拖动下方宽度滑块，3 秒钟看清根本原因。"
        accent="emerald"
      />

      <AnalogyCard
        icon={<Pin className="h-5 w-5" />}
        title="把海报钉死在墙上的图钉 vs 按规则排队的弹性弹簧队列"
        lead="Constraints 只管“自己离墙多远”，不管“旁边站着谁”；Auto Layout 让元素手拉手排队，谁变胖了邻居自动往后让。"
      >
        <p>
          <strong className="text-zinc-900">Constraints / 绝对定位（图钉思维）：</strong>
          每个元素像用图钉钉在画板坐标上。标题只知道“我离左边 104px”，按钮只知道“我离右边 16px”。当画板变窄或者标题翻译成长英文时，它们会<strong>毫无察觉地迎面相撞</strong>！
        </p>
        <p>
          <strong className="text-zinc-900">Auto Layout = 前端的 Flexbox（弹性队列）：</strong>
          Figma 的 Auto Layout 并不是什么私有黑科技，它的数学模型就是浏览器里的 <strong>CSS Flexbox</strong>（同时直接对应 iOS 的 <code className="font-mono text-xs">HStack / VStack</code> 和 Android 的 <code className="font-mono text-xs">Row / Column</code>）。你在 Figma 里把图层排成 Auto Layout，等于帮开发直接写好了一半布局代码！
        </p>
        <p className="text-xs text-amber-900/90 bg-amber-100/60 rounded-lg px-3 py-2 border border-amber-200/70">
          <strong>补充小贴士：</strong>并不是 100% 禁止绝对定位！遇到<strong>右上角未读红点角标、弹窗右上角关闭按钮、背景装饰光晕</strong>这类“本来就要盖在别人头上”的元素，请大胆使用 Figma 的 <em>Ignore Auto Layout</em>（对应 <code className="font-mono">position: absolute</code>）。
        </p>
      </AnalogyCard>

      {/* Interactive Responsive Stress Test Canvas */}
      <div className="rounded-2xl sm:rounded-3xl border border-stone-200 bg-white p-3.5 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        {/* Control Bar */}
        <div className="flex flex-col gap-4 sm:gap-5 border-b border-stone-200 pb-5 sm:pb-6">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                互动破坏性实验 · 拖动屏幕宽度 & 切换文案长度
              </div>
              <h3 className="mt-1 text-base sm:text-lg font-bold text-zinc-900">
                同一张商品卡片：Constraints 绝对定位 vs Auto Layout / Flexbox
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowGuides((v) => !v)}
              className={`self-start sm:self-auto min-h-[38px] inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                showGuides
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                  : 'border-stone-200 bg-white text-zinc-600'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              <span>{showGuides ? '隐藏 Figma 辅助线' : '显示 Figma 辅助线'}</span>
            </button>
          </div>

          <div className="grid gap-3.5 sm:gap-4 lg:grid-cols-12 lg:items-center">
            {/* Width Slider */}
            <div className="lg:col-span-7 rounded-2xl border border-stone-200 bg-stone-50/80 p-3.5 sm:p-4">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between mb-3">
                <span className="text-xs font-semibold text-zinc-700">
                  容器宽度：
                  <span className="font-mono text-sm text-indigo-600 font-bold">
                    {canvasWidth}px
                  </span>
                </span>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
                  {[
                    { w: 320, label: '320px 手机', icon: Smartphone },
                    { w: 460, label: '460px 大屏', icon: Smartphone },
                    { w: 680, label: '680px 平板', icon: Tablet },
                    { w: 860, label: '860px 桌面', icon: Monitor },
                  ].map((preset) => {
                    const Icon = preset.icon;
                    return (
                      <button
                        key={preset.w}
                        type="button"
                        onClick={() => setCanvasWidth(preset.w)}
                        className={`min-h-[34px] inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                          canvasWidth === preset.w
                            ? 'bg-zinc-900 text-white'
                            : 'bg-white text-zinc-600 border border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <Icon className="h-3 w-3 shrink-0" />
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              <input
                type="range"
                min={300}
                max={860}
                step={10}
                value={canvasWidth}
                onChange={(e) => setCanvasWidth(Number(e.target.value))}
                className="studio-slider w-full"
                aria-label="调整对比画布宽度"
              />
              <div className="mt-2 flex justify-between font-mono text-[10px] text-zinc-400">
                <span>300px</span>
                <span>480px</span>
                <span>680px</span>
                <span>860px</span>
              </div>
            </div>

            {/* Copy Length Switcher */}
            <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-stone-50/80 p-3.5 sm:p-4">
              <div className="text-xs font-semibold text-zinc-700 mb-2.5">
                真实数据文案压力测试：
              </div>
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5">
                {(Object.keys(COPY_DATA) as CopyMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setCopyMode(mode)}
                    className={`min-h-[38px] rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                      copyMode === mode
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-white text-zinc-700 border border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {COPY_DATA[mode].label.split('（')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Scroll Hint when wide canvas chosen */}
        {canvasWidth > 340 && (
          <div className="mt-4 sm:hidden flex items-center justify-center gap-1.5 rounded-lg bg-indigo-50/70 px-3 py-1.5 text-[11px] font-medium text-indigo-700">
            <MoveHorizontal className="h-3.5 w-3.5 shrink-0" />
            <span>当前模拟 {canvasWidth}px 宽屏，画布区支持左右滑动查看完整效果</span>
          </div>
        )}

        {/* Live Dual Canvases */}
        <div className="mt-5 sm:mt-6 space-y-7 sm:space-y-8 pb-2">
          {/* 1. BROKEN Constraints Canvas */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700">
                  <AlertOctagon className="h-3.5 w-3.5 shrink-0" />
                  ❌ 反面教材：Constraints 绝对定位
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  position: absolute; fixed 124px
                </span>
              </div>
              {bugs.length > 0 ? (
                <span className="text-xs font-semibold text-rose-600">
                  检测到 {bugs.length} 个布局崩坏！
                </span>
              ) : (
                <span className="text-xs text-zinc-500">
                  宽屏+短文案看似正常，拖窄或切长文案立刻露馅！
                </span>
              )}
            </div>

            <div className="rounded-2xl border border-rose-200 bg-rose-50/30 p-3 sm:p-5 dot-grid overflow-x-auto">
              <div
                style={{ width: `${canvasWidth}px`, height: '124px' }}
                className={`relative mx-auto rounded-2xl border-2 border-rose-300 bg-white shadow-sm transition-all duration-150 overflow-visible ${
                  hasLongCopy ? 'mb-10 mt-2' : 'my-2'
                }`}
              >
                <div className="absolute -top-3 left-3 rounded bg-rose-600 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  Frame {canvasWidth} × 124 (Fixed)
                </div>

                {/* Thumbnail pinned Left 16, Top 16 */}
                <div
                  style={{ position: 'absolute', left: 16, top: 16, width: 76, height: 76 }}
                  className="rounded-xl bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center text-white text-xs font-bold shadow-xs"
                >
                  商品图
                </div>

                {/* Title pinned Left 108, Top 16 */}
                <div
                  style={{
                    position: 'absolute',
                    left: 108,
                    top: 16,
                    width: 360,
                  }}
                  className="text-sm font-bold text-zinc-900 whitespace-nowrap bg-rose-100/40"
                >
                  {copy.title}
                </div>

                {/* Desc pinned Left 108, Top 42 */}
                <div
                  style={{
                    position: 'absolute',
                    left: 108,
                    top: 42,
                    width: isVeryNarrow ? 240 : 330,
                  }}
                  className="text-xs text-zinc-500 leading-snug"
                >
                  {copy.desc}
                </div>

                {/* Tags pinned Left 108, Top 90 */}
                <div
                  style={{
                    position: 'absolute',
                    left: 108,
                    top: 90,
                    display: 'flex',
                    gap: '6px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {copy.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-stone-100 border border-stone-200 px-2 py-0.5 text-[11px] font-medium text-zinc-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Price + Button pinned Right 16 */}
                <div
                  style={{ position: 'absolute', right: 16, top: 18 }}
                  className="text-right font-mono text-base font-extrabold text-zinc-900 bg-white/75 px-1 rounded"
                >
                  {copy.price}
                </div>
                <button
                  type="button"
                  style={{ position: 'absolute', right: 16, bottom: 18 }}
                  className="rounded-lg bg-zinc-900/90 px-3.5 py-2 text-xs font-semibold text-white"
                >
                  {copy.cta}
                </button>
              </div>

              {bugs.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {bugs.map((bug) => (
                    <span
                      key={bug}
                      className="inline-flex items-start gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-medium text-rose-700 shadow-2xs"
                    >
                      <AlertOctagon className="h-3 w-3 shrink-0 mt-0.5" />
                      <span>{bug}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 2. HEALTHY Auto Layout / Flexbox Canvas */}
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  ✅ 现代做法：Auto Layout / Flexbox
                </span>
                <span className="font-mono text-[11px] text-zinc-400">
                  display: flex; flex-wrap: wrap; height: Hug
                </span>
              </div>
              <span className="text-xs font-semibold text-emerald-700">
                任何宽度 × 任何文案，0 重叠 0 溢出！
              </span>
            </div>

            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/25 p-3 sm:p-5 dot-grid overflow-x-auto">
              <div
                style={{ width: `${canvasWidth}px` }}
                className={`relative mx-auto my-2 rounded-2xl border-2 border-emerald-400/90 bg-white shadow-sm transition-all duration-150 ${
                  showGuides ? 'ring-1 ring-inset ring-indigo-300/60' : ''
                }`}
              >
                <div className="absolute -top-3 left-3 rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] text-white">
                  Auto Layout · Width {canvasWidth}px · Height Hug
                </div>

                {/* Inner Flex Container */}
                <div
                  className={`flex flex-wrap items-start gap-3.5 sm:gap-4 p-3.5 sm:p-4 ${
                    showGuides ? 'bg-indigo-50/40 rounded-2xl' : ''
                  }`}
                >
                  {/* Fixed Thumbnail */}
                  <div className="h-[72px] w-[72px] sm:h-[76px] sm:w-[76px] shrink-0 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex flex-col items-center justify-center text-white text-xs font-bold shadow-xs">
                    <span>商品图</span>
                    {showGuides && (
                      <span className="font-mono text-[9px] text-emerald-100 mt-0.5">Fixed</span>
                    )}
                  </div>

                  {/* Fill Content Column */}
                  <div
                    className={`min-w-[165px] flex-1 flex flex-col gap-2 ${
                      showGuides ? 'rounded-lg border border-dashed border-indigo-400/70 bg-white p-1.5' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-bold text-zinc-900 leading-snug">
                        {copy.title}
                      </div>
                      {showGuides && (
                        <span className="shrink-0 rounded bg-indigo-100 px-1 font-mono text-[9px] text-indigo-700">
                          Fill
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">{copy.desc}</p>

                    {/* Wrapping Tags Row */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {copy.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 text-[11px] font-medium text-emerald-800"
                        >
                          {t}
                        </span>
                      ))}
                      {showGuides && (
                        <span className="font-mono text-[9px] text-pink-600 ml-1">
                          Wrap ↵
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Column */}
                  <div
                    className={`flex items-center justify-between gap-3 ${
                      canvasWidth < 500
                        ? 'w-full border-t border-stone-100 pt-3'
                        : 'flex-col items-end shrink-0 self-stretch justify-between'
                    }`}
                  >
                    <div className="font-mono text-base font-extrabold text-zinc-900">
                      {copy.price}
                    </div>
                    <button
                      type="button"
                      className="shrink-0 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
                    >
                      {copy.cta}
                      {showGuides && (
                        <span className="ml-1.5 font-mono text-[9px] text-zinc-400">Hug</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Figma <-> Flexbox Cheat Sheet: Mobile Cards + Desktop Table */}
        <div className="mt-8 sm:mt-10">
          <div className="mb-4 flex items-center gap-2">
            <Info className="h-4 w-4 text-indigo-600 shrink-0" />
            <h4 className="text-sm sm:text-base font-bold text-zinc-900">
              Figma Auto Layout ↔ 前端 CSS Flexbox 逐项对照表（建议收藏）
            </h4>
          </div>

          {/* Mobile Stacked Cards (zero horizontal table scroll on phones) */}
          <div className="space-y-2.5 md:hidden">
            {FLEXBOX_MAPPING.map((row) => (
              <div
                key={row.figma}
                className="rounded-xl border border-stone-200 bg-stone-50/50 p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-zinc-900">{row.figma}</span>
                  <code className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] text-indigo-700">
                    {row.css}
                  </code>
                </div>
                <p className="mt-2 text-xs text-zinc-600 leading-relaxed">{row.meaning}</p>
              </div>
            ))}
          </div>

          {/* Desktop 3-Column Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-stone-200">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-zinc-500">
                  <th className="py-3 px-4">Figma Auto Layout 参数</th>
                  <th className="py-3 px-4">前端 CSS Flexbox 写法</th>
                  <th className="py-3 px-4">设计师白话记忆法</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 bg-white text-[13px]">
                {FLEXBOX_MAPPING.map((row) => (
                  <tr key={row.figma} className="hover:bg-stone-50/70 transition">
                    <td className="py-3 px-4 font-semibold text-zinc-900 whitespace-nowrap">
                      {row.figma}
                    </td>
                    <td className="py-3 px-4">
                      <code className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs text-indigo-700 whitespace-nowrap">
                        {row.css}
                      </code>
                    </td>
                    <td className="py-3 px-4 text-zinc-600 leading-relaxed">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
