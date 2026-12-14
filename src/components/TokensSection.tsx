import { useState } from 'react';
import {
  ChefHat,
  ArrowRight,
  ArrowDown,
  Sun,
  Moon,
  Trees,
  Flame,
  Eye,
  EyeOff,
  Check,
  Sparkles,
} from 'lucide-react';
import { SectionHeader, AnalogyCard } from './SectionHeader';

type ThemeId = 'light' | 'dark' | 'forest' | 'sunset';
type RadiusMode = 'soft' | 'sharp' | 'pill';
type PlatformTab = 'css' | 'swift' | 'android';
type TokenFocus = 'actionBg' | 'surface' | 'textPrimary' | 'border' | 'radius';

interface ThemeDefinition {
  id: ThemeId;
  name: string;
  badge: string;
  icon: typeof Sun;
  primitives: {
    brandKey: string;
    brandHex: string;
    brandHoverKey: string;
    brandHoverHex: string;
    surfaceKey: string;
    surfaceHex: string;
    canvasKey: string;
    canvasHex: string;
    textKey: string;
    textHex: string;
    mutedTextKey: string;
    mutedTextHex: string;
    borderKey: string;
    borderHex: string;
    badgeBgHex: string;
    badgeTextHex: string;
    btnTextHex: string;
  };
}

const THEMES: Record<ThemeId, ThemeDefinition> = {
  light: {
    id: 'light',
    name: '浅色默认',
    badge: 'Light',
    icon: Sun,
    primitives: {
      brandKey: 'indigo-600',
      brandHex: '#4F46E5',
      brandHoverKey: 'indigo-700',
      brandHoverHex: '#4338CA',
      surfaceKey: 'white',
      surfaceHex: '#FFFFFF',
      canvasKey: 'stone-100',
      canvasHex: '#F5F5F4',
      textKey: 'zinc-900',
      textHex: '#18181B',
      mutedTextKey: 'zinc-500',
      mutedTextHex: '#71717A',
      borderKey: 'stone-200',
      borderHex: '#E7E5E4',
      badgeBgHex: '#EEF2FF',
      badgeTextHex: '#4338CA',
      btnTextHex: '#FFFFFF',
    },
  },
  dark: {
    id: 'dark',
    name: '暗黑模式',
    badge: 'Dark',
    icon: Moon,
    primitives: {
      brandKey: 'indigo-400',
      brandHex: '#818CF8',
      brandHoverKey: 'indigo-300',
      brandHoverHex: '#A5B4FC',
      surfaceKey: 'zinc-900',
      surfaceHex: '#18181B',
      canvasKey: 'zinc-950',
      canvasHex: '#09090B',
      textKey: 'zinc-50',
      textHex: '#FAFAFA',
      mutedTextKey: 'zinc-400',
      mutedTextHex: '#A1A1AA',
      borderKey: 'zinc-700',
      borderHex: '#3F3F46',
      badgeBgHex: '#312E81',
      badgeTextHex: '#C7D2FE',
      btnTextHex: '#09090B',
    },
  },
  forest: {
    id: 'forest',
    name: '森林品牌',
    badge: 'Brand A',
    icon: Trees,
    primitives: {
      brandKey: 'emerald-600',
      brandHex: '#059669',
      brandHoverKey: 'emerald-700',
      brandHoverHex: '#047857',
      surfaceKey: 'emerald-50/white',
      surfaceHex: '#FFFFFF',
      canvasKey: 'emerald-50',
      canvasHex: '#ECFDF5',
      textKey: 'emerald-950',
      textHex: '#022C22',
      mutedTextKey: 'slate-600',
      mutedTextHex: '#475569',
      borderKey: 'emerald-200',
      borderHex: '#A7F3D0',
      badgeBgHex: '#D1FAE5',
      badgeTextHex: '#065F46',
      btnTextHex: '#FFFFFF',
    },
  },
  sunset: {
    id: 'sunset',
    name: '活力橙品牌',
    badge: 'Brand B',
    icon: Flame,
    primitives: {
      brandKey: 'orange-600',
      brandHex: '#EA580C',
      brandHoverKey: 'orange-700',
      brandHoverHex: '#C2410C',
      surfaceKey: 'orange-50/white',
      surfaceHex: '#FFFDFB',
      canvasKey: 'orange-50',
      canvasHex: '#FFF7ED',
      textKey: 'stone-900',
      textHex: '#1C1917',
      mutedTextKey: 'stone-600',
      mutedTextHex: '#57534E',
      borderKey: 'orange-200',
      borderHex: '#FED7AA',
      badgeBgHex: '#FFEDD5',
      badgeTextHex: '#9A3412',
      btnTextHex: '#FFFFFF',
    },
  },
};

const RADIUS_MODES: Record<
  RadiusMode,
  { label: string; primitiveKey: string; cardPx: number; btnPx: number }
> = {
  soft: { label: '柔和圆角 (12px)', primitiveKey: 'radius-3', cardPx: 14, btnPx: 10 },
  sharp: { label: '极简方正 (4px)', primitiveKey: 'radius-1', cardPx: 4, btnPx: 4 },
  pill: { label: '大圆角胶囊 (22px)', primitiveKey: 'radius-5', cardPx: 22, btnPx: 999 },
};

interface CodeLine {
  code: string;
  comment: string;
  highlightFor?: TokenFocus;
}

export function TokensSection() {
  const [themeId, setThemeId] = useState<ThemeId>('light');
  const [radiusMode, setRadiusMode] = useState<RadiusMode>('soft');
  const [focus, setFocus] = useState<TokenFocus>('actionBg');
  const [platform, setPlatform] = useState<PlatformTab>('css');
  const [showComments, setShowComments] = useState(true);

  const theme = THEMES[themeId];
  const p = theme.primitives;
  const r = RADIUS_MODES[radiusMode];

  const tokenRows: {
    id: TokenFocus;
    label: string;
    primitive: string;
    primitiveVal: string;
    swatch?: string;
    semantic: string;
    component: string;
    why: string;
  }[] = [
    {
      id: 'actionBg',
      label: '主按钮背景',
      primitive: p.brandKey,
      primitiveVal: p.brandHex,
      swatch: p.brandHex,
      semantic: 'color.action.brand',
      component: 'button.primary.bg',
      why: '换品牌或切暗黑模式时，只要改语义层指向，全站按钮自动换色。',
    },
    {
      id: 'surface',
      label: '卡片背景色',
      primitive: p.surfaceKey,
      primitiveVal: p.surfaceHex,
      swatch: p.surfaceHex,
      semantic: 'color.surface.elevated',
      component: 'card.container.bg',
      why: '浅色是纯白，深色自动变炭黑；设计师不用再建两套“深色卡片组件”。',
    },
    {
      id: 'textPrimary',
      label: '主要标题文字',
      primitive: p.textKey,
      primitiveVal: p.textHex,
      swatch: p.textHex,
      semantic: 'color.text.primary',
      component: 'card.title.color',
      why: '永远保证在当前背景上有高对比度，防止暗黑模式下出现“黑底黑字”。',
    },
    {
      id: 'border',
      label: '卡片描边色',
      primitive: p.borderKey,
      primitiveVal: p.borderHex,
      swatch: p.borderHex,
      semantic: 'color.border.subtle',
      component: 'card.container.border',
      why: '即使最初和文字色用同一个灰阶，拆出语义后改边框也不会误伤文字。',
    },
    {
      id: 'radius',
      label: '圆角弧度',
      primitive: r.primitiveKey,
      primitiveVal: `${r.cardPx}px`,
      semantic: 'radius.surface.card',
      component: 'card.container.radius',
      why: 'Token 不只有颜色！间距、圆角、字号都能用变量控制，轻松切换产品气质。',
    },
  ];

  const activeRow = tokenRows.find((row) => row.id === focus) ?? tokenRows[0];

  const cssLines: CodeLine[] = [
    {
      code: `/* 1. Primitive 基础层（原料仓库） */`,
      comment: '只存放真实色值与数字，不写死用途',
    },
    {
      code: `:root {`,
      comment: 'CSS 变量作用域起点（相当于 Figma 的全局集合）',
    },
    {
      code: `  --${p.brandKey}: ${p.brandHex};`,
      comment: `品牌主色原料：${p.brandHex}`,
      highlightFor: 'actionBg',
    },
    {
      code: `  --${p.surfaceKey.replace('/', '-')}: ${p.surfaceHex};`,
      comment: `卡片表面色原料：${p.surfaceHex}`,
      highlightFor: 'surface',
    },
    {
      code: `  --${r.primitiveKey}: ${r.cardPx}px;`,
      comment: `基础圆角数值：${r.cardPx}px`,
      highlightFor: 'radius',
    },
    { code: `}`, comment: '' },
    {
      code: `/* 2. Semantic 语义层（当前主题: ${theme.badge}） */`,
      comment: '核心！换肤只需切换 data-theme 属性，改这里即可',
    },
    {
      code: `[data-theme="${theme.id}"] {`,
      comment: `当页面激活「${theme.name}」时自动生效`,
    },
    {
      code: `  --color-action-brand: var(--${p.brandKey});`,
      comment: '语义别名：把“主操作色”指向基础原料',
      highlightFor: 'actionBg',
    },
    {
      code: `  --color-surface-elevated: var(--${p.surfaceKey.replace('/', '-')});`,
      comment: '语义别名：卡片悬浮背景色',
      highlightFor: 'surface',
    },
    {
      code: `  --color-text-primary: ${p.textHex};`,
      comment: '语义别名：主标题文字色',
      highlightFor: 'textPrimary',
    },
    {
      code: `  --color-border-subtle: ${p.borderHex};`,
      comment: '语义别名：柔和分割描边色',
      highlightFor: 'border',
    },
    {
      code: `  --radius-surface-card: var(--${r.primitiveKey});`,
      comment: '语义别名：卡片圆角弧度',
      highlightFor: 'radius',
    },
    { code: `}`, comment: '' },
    {
      code: `/* 3. Component 组件层（直接写进按钮和卡片） */`,
      comment: '组件只认语义变量，永远不写死 #4F46E5',
    },
    {
      code: `.ds-button-primary {`,
      comment: '主按钮样式定义',
      highlightFor: 'actionBg',
    },
    {
      code: `  background: var(--color-action-brand);`,
      comment: '自动跟随当前主题的品牌色！',
      highlightFor: 'actionBg',
    },
    {
      code: `  border-radius: ${r.btnPx === 999 ? '9999px' : `${r.btnPx}px`};`,
      comment: '随圆角模式自动联动',
      highlightFor: 'radius',
    },
    { code: `}`, comment: '' },
  ];

  const swiftLines: CodeLine[] = [
    {
      code: `// iOS SwiftUI · 由 Figma Variables JSON 自动编译生成`,
      comment: '开发不用手抄色值，CI 脚本一键导出 Swift 常量',
    },
    {
      code: `enum SemanticColor {`,
      comment: '定义语义层颜色命名空间',
    },
    {
      code: `  // Theme: ${theme.name} (${p.brandHex})`,
      comment: '通过 Xcode Asset Catalog 自动适配浅色/深色',
      highlightFor: 'actionBg',
    },
    {
      code: `  static let actionBrand = Color("color.action.brand")`,
      comment: '对应 Figma 的 color.action.brand',
      highlightFor: 'actionBg',
    },
    {
      code: `  static let surfaceElevated = Color("color.surface.elevated")`,
      comment: `当前解析值：${p.surfaceHex}`,
      highlightFor: 'surface',
    },
    {
      code: `  static let textPrimary = Color("color.text.primary")`,
      comment: `当前解析值：${p.textHex}`,
      highlightFor: 'textPrimary',
    },
    {
      code: `  static let borderSubtle = Color("color.border.subtle")`,
      comment: `当前解析值：${p.borderHex}`,
      highlightFor: 'border',
    },
    { code: `}`, comment: '' },
    {
      code: `enum SemanticRadius {`,
      comment: '圆角与间距同样生成强类型常量',
    },
    {
      code: `  static let surfaceCard: CGFloat = ${r.cardPx}`,
      comment: `当前模式：${r.label}`,
      highlightFor: 'radius',
    },
    { code: `}`, comment: '' },
    {
      code: `// 在 SwiftUI 组件中直接调用语义 Token：`,
      comment: '代码里看不到任何十六进制色值',
    },
    {
      code: `Button("升级设计系统") { ... }`,
      comment: '主操作按钮',
      highlightFor: 'actionBg',
    },
    {
      code: `  .background(SemanticColor.actionBrand)`,
      comment: '绑定语义层，换肤零改动！',
      highlightFor: 'actionBg',
    },
    {
      code: `  .clipShape(RoundedRectangle(cornerRadius: ${r.btnPx === 999 ? '999' : r.btnPx}))`,
      comment: '使用圆角 Token',
      highlightFor: 'radius',
    },
  ];

  const androidLines: CodeLine[] = [
    {
      code: `// 方式 A：Android Jetpack Compose (现代声明式写法)`,
      comment: 'Kotlin 代码通过 AppTheme 全局读取语义 Token',
    },
    {
      code: `val ${theme.id.charAt(0).toUpperCase() + theme.id.slice(1)}Tokens = AppColors(`,
      comment: `当前激活主题：${theme.name}`,
    },
    {
      code: `  actionBrand = Color(0xFF${p.brandHex.slice(1)}),`,
      comment: `源自基础层 ${p.brandKey}`,
      highlightFor: 'actionBg',
    },
    {
      code: `  surfaceElevated = Color(0xFF${p.surfaceHex.slice(1)}),`,
      comment: `源自基础层 ${p.surfaceKey}`,
      highlightFor: 'surface',
    },
    {
      code: `  textPrimary = Color(0xFF${p.textHex.slice(1)}),`,
      comment: `源自基础层 ${p.textKey}`,
      highlightFor: 'textPrimary',
    },
    {
      code: `  borderSubtle = Color(0xFF${p.borderHex.slice(1)}),`,
      comment: `源自基础层 ${p.borderKey}`,
      highlightFor: 'border',
    },
    { code: `)`, comment: '' },
    {
      code: `Button(`,
      comment: 'Compose 组件只认语义属性',
      highlightFor: 'actionBg',
    },
    {
      code: `  colors = buttonColors(containerColor = AppTheme.colors.actionBrand),`,
      comment: '与 Web/iOS 命名完全一致！',
      highlightFor: 'actionBg',
    },
    {
      code: `  shape = RoundedCornerShape(${r.btnPx === 999 ? '50' : `${r.btnPx}.dp`})`,
      comment: '绑定圆角 Token',
      highlightFor: 'radius',
    },
    { code: `) { Text("升级设计系统") }`, comment: '' },
    { code: ``, comment: '' },
    {
      code: `<!-- 方式 B：传统 Android XML (res/values/colors.xml) -->`,
      comment: '老项目 XML 也同样支持语义引用',
    },
    {
      code: `<color name="color_action_brand">@color/${p.brandKey.replace('-', '_')}</color>`,
      comment: '在 values-night/ 下重写指向即可自动暗黑模式',
      highlightFor: 'actionBg',
    },
    {
      code: `<dimen name="radius_surface_card">${r.cardPx}dp</dimen>`,
      comment: '圆角/间距统一用 dimen 变量',
      highlightFor: 'radius',
    },
  ];

  const currentCodeLines =
    platform === 'css' ? cssLines : platform === 'swift' ? swiftLines : androidLines;

  return (
    <section
      id="tokens"
      className="scroll-mt-28 md:scroll-mt-20 py-12 sm:py-20 border-b border-stone-200/80"
    >
      <SectionHeader
        badge="专题 01 · Design Tokens"
        title="Design Tokens 与 CSS Variables / Swift / Android Token 到底是什么？"
        subtitle="为什么设计师在 Figma 里把一个颜色从 #4F46E5 改成 #059669，网页、iPhone App 和安卓 App 就能全部自动同步？秘密就在于把“具体的色值”变成“有含义的代号”。"
        accent="indigo"
      />

      <AnalogyCard
        icon={<ChefHat className="h-5 w-5" />}
        title="中央厨房配方表 + 三国语言同声翻译官"
        lead="不要在菜谱里写死“放 5 克 A 品牌精盐”，而是拆成三层：原料仓库 → 通用配方 → 具体菜品。"
      >
        <p>
          <strong className="text-zinc-900">1. 基础层 Primitive（原料仓库）：</strong>
          就像厨房货架上的原材料（<code className="rounded bg-amber-100/80 px-1.5 py-0.5 text-xs">indigo-600 = #4F46E5</code>、<code className="rounded bg-amber-100/80 px-1.5 py-0.5 text-xs">space-4 = 16px</code>）。它只记录“我有什么原料”，不关心用在哪。
        </p>
        <p>
          <strong className="text-zinc-900">2. 语义层 Semantic（通用配方）：</strong>
          给原料起一个<strong>表达设计意图的名字</strong>，比如 <code className="rounded bg-amber-100/80 px-1.5 py-0.5 text-xs">color.action.brand</code>（品牌主操作色）、<code className="rounded bg-amber-100/80 px-1.5 py-0.5 text-xs">color.surface.elevated</code>（悬浮卡片背景）。<strong>浅色/暗黑换肤和多品牌切换，全都在这一层搞定！</strong>
        </p>
        <p>
          <strong className="text-zinc-900">3. 组件层 Component（具体菜品）：</strong>
          精确绑定到按钮或卡片的某个部位（如 <code className="rounded bg-amber-100/80 px-1.5 py-0.5 text-xs">button.primary.bg</code>）。以后如果只想单独调亮按钮而不影响全站文字，改这一层就不怕牵一发动全身。
        </p>
        <p>
          <strong className="text-zinc-900">多端翻译官（Variable Code Syntax + JSON 同步）：</strong>
          同一份语义配方从 Figma 导出成标准 JSON 后，自动化工具会像同声传译一样，把它翻译成 Web 认识的 <strong>CSS Variables</strong>、iOS 认识的 <strong>SwiftUI Color</strong> 和 Android 认识的 <strong>Compose / XML</strong>。三端说不同方言，但共享同一张配方表！
        </p>
      </AnalogyCard>

      {/* Interactive Workbench */}
      <div className="rounded-2xl sm:rounded-3xl border border-stone-200 bg-white p-4 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        {/* Controls Header */}
        <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 sm:pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              互动实验室 · 动手切主题看三层链路 & 三端代码同步
            </div>
            <h3 className="mt-1 text-base sm:text-lg font-bold text-zinc-900">
              三层 Token 实时联动演示台
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            {/* Theme Switcher */}
            <div className="grid grid-cols-2 sm:inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1 gap-1">
              {(Object.values(THEMES) as ThemeDefinition[]).map((t) => {
                const Icon = t.icon;
                const active = themeId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-zinc-900 text-white shadow-xs'
                        : 'text-zinc-600 hover:bg-white hover:text-zinc-900'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Radius Mode Switcher */}
            <div className="grid grid-cols-3 sm:inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1 gap-1">
              {(Object.keys(RADIUS_MODES) as RadiusMode[]).map((rm) => (
                <button
                  key={rm}
                  type="button"
                  onClick={() => setRadiusMode(rm)}
                  className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                    radiusMode === rm
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-zinc-600 hover:bg-white hover:text-zinc-900'
                  }`}
                >
                  {RADIUS_MODES[rm].label.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Tier Visual Pipeline + Live Preview */}
        <div className="mt-5 sm:mt-6 grid gap-6 xl:grid-cols-12">
          {/* Left: 3-Tier Token Chain */}
          <div className="xl:col-span-7 min-w-0">
            <div className="mb-3 flex items-center justify-between text-xs text-zinc-500">
              <span>点击任意一行，高亮追踪三层引用与界面位置：</span>
              <span className="hidden sm:inline font-mono text-[11px] text-indigo-600">
                1 Primitive → 2 Semantic → 3 Component
              </span>
            </div>

            {/* Column Headers */}
            <div className="mb-2 hidden sm:grid sm:grid-cols-11 gap-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              <div className="col-span-3">① Primitive 基础层</div>
              <div className="col-span-1 text-center">→</div>
              <div className="col-span-3">② Semantic 语义层</div>
              <div className="col-span-1 text-center">→</div>
              <div className="col-span-3">③ Component 组件层</div>
            </div>

            <div className="space-y-2.5">
              {tokenRows.map((row) => {
                const isSelected = focus === row.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setFocus(row.id)}
                    className={`w-full text-left rounded-xl border p-3 transition cursor-pointer ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/15'
                        : 'border-stone-200 bg-stone-50/40 hover:border-stone-300 hover:bg-white'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between sm:hidden">
                      <span className="text-xs font-bold text-zinc-800">{row.label}</span>
                      <span className="font-mono text-[11px] text-zinc-500">{row.primitiveVal}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 sm:gap-2 sm:grid-cols-11 sm:items-center">
                      {/* Tier 1 */}
                      <div className="sm:col-span-3 flex items-center justify-between sm:justify-start gap-2 rounded-lg border border-stone-200/80 bg-white px-2.5 py-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {row.swatch ? (
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                              style={{ backgroundColor: row.swatch }}
                            />
                          ) : (
                            <span
                              className="h-4 w-4 shrink-0 border-2 border-indigo-500 bg-indigo-50"
                              style={{ borderRadius: `${Math.min(r.cardPx / 2, 8)}px` }}
                            />
                          )}
                          <div className="min-w-0">
                            <div className="truncate font-mono text-[11px] font-semibold text-zinc-800">
                              {row.primitive}
                            </div>
                            <div className="font-mono text-[10px] text-zinc-400">
                              {row.primitiveVal}
                            </div>
                          </div>
                        </div>
                        <span className="sm:hidden shrink-0 rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                          ① 基础层
                        </span>
                      </div>

                      <div className="flex sm:col-span-1 justify-center">
                        <ArrowRight
                          className={`hidden sm:block h-4 w-4 ${
                            isSelected ? 'text-indigo-600' : 'text-stone-300'
                          }`}
                        />
                        <ArrowDown
                          className={`sm:hidden h-3.5 w-3.5 ${
                            isSelected ? 'text-indigo-600' : 'text-stone-300'
                          }`}
                        />
                      </div>

                      {/* Tier 2 */}
                      <div
                        className={`sm:col-span-3 flex items-center justify-between sm:block rounded-lg border px-2.5 py-2 ${
                          isSelected
                            ? 'border-indigo-300 bg-indigo-600 text-white'
                            : 'border-stone-200/80 bg-white text-zinc-800'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate font-mono text-[11px] font-semibold">
                            {row.semantic}
                          </div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              isSelected ? 'text-indigo-100' : 'text-zinc-400'
                            }`}
                          >
                            {row.label}（意图）
                          </div>
                        </div>
                        <span
                          className={`sm:hidden shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-indigo-50 text-indigo-600'
                          }`}
                        >
                          ② 语义层
                        </span>
                      </div>

                      <div className="flex sm:col-span-1 justify-center">
                        <ArrowRight
                          className={`hidden sm:block h-4 w-4 ${
                            isSelected ? 'text-indigo-600' : 'text-stone-300'
                          }`}
                        />
                        <ArrowDown
                          className={`sm:hidden h-3.5 w-3.5 ${
                            isSelected ? 'text-indigo-600' : 'text-stone-300'
                          }`}
                        />
                      </div>

                      {/* Tier 3 */}
                      <div className="sm:col-span-3 flex items-center justify-between sm:block rounded-lg border border-stone-200/80 bg-white px-2.5 py-2">
                        <div className="min-w-0">
                          <div className="truncate font-mono text-[11px] font-semibold text-zinc-800">
                            {row.component}
                          </div>
                          <div className="text-[10px] text-zinc-400 mt-0.5">
                            组件精确绑定
                          </div>
                        </div>
                        <span className="sm:hidden shrink-0 rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                          ③ 组件层
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active row takeaway */}
            <div className="mt-4 rounded-xl border border-indigo-200/70 bg-indigo-50/50 px-3.5 sm:px-4 py-3 text-xs leading-relaxed text-indigo-950">
              <span className="font-bold">为什么这样分层？</span> {activeRow.why}
            </div>
          </div>

          {/* Right: Live UI Preview Card */}
          <div className="xl:col-span-5 flex flex-col min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
              <span>实时界面预览（{theme.name}）</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                <Sparkles className="h-3 w-3" /> 0 行组件逻辑改动
              </span>
            </div>

            <div
              className="flex-1 rounded-2xl border border-stone-200 p-4 sm:p-6 flex items-center justify-center transition-colors duration-300"
              style={{ backgroundColor: p.canvasHex }}
            >
              <div
                className="w-full max-w-sm p-5 sm:p-6 transition-all duration-300 relative"
                style={{
                  backgroundColor: p.surfaceHex,
                  borderColor: p.borderHex,
                  borderWidth: focus === 'border' ? '2px' : '1px',
                  borderStyle: 'solid',
                  borderRadius: `${r.cardPx}px`,
                  boxShadow:
                    focus === 'surface' || focus === 'radius'
                      ? `0 0 0 3px ${p.brandHex}40, 0 12px 28px rgba(0,0,0,0.08)`
                      : '0 10px 25px rgba(0,0,0,0.06)',
                }}
              >
                {/* Focus Callout Pill */}
                <div
                  className="mb-4 inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold transition-colors max-w-full"
                  style={{
                    backgroundColor: p.badgeBgHex,
                    color: p.badgeTextHex,
                    borderRadius: `${Math.min(r.btnPx, 999)}px`,
                  }}
                >
                  <Check className="h-3 w-3 shrink-0" />
                  <span className="truncate">正在高亮：{activeRow.semantic}</span>
                </div>

                <h4
                  className={`text-base sm:text-lg font-bold transition-all ${
                    focus === 'textPrimary' ? 'underline decoration-2 underline-offset-4' : ''
                  }`}
                  style={{ color: p.textHex }}
                >
                  Design System Pro 2.0
                </h4>
                <p
                  className="mt-2 text-[13px] sm:text-sm leading-relaxed"
                  style={{ color: p.mutedTextHex }}
                >
                  一套语义变量同时驱动 Web、iOS 与 Android 界面。切换上方主题，感受“改一处、全端生效”。
                </p>

                <div
                  className="mt-5 flex items-center gap-2.5 pt-4 border-t"
                  style={{ borderColor: p.borderHex }}
                >
                  <button
                    type="button"
                    className="flex-1 min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                    style={{
                      backgroundColor: p.brandHex,
                      color: p.btnTextHex,
                      borderRadius: `${r.btnPx}px`,
                      boxShadow:
                        focus === 'actionBg' ? `0 0 0 4px ${p.brandHex}45` : 'none',
                    }}
                  >
                    立即同步三端
                  </button>
                  <button
                    type="button"
                    className="min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium border transition-all cursor-pointer"
                    style={{
                      borderColor: p.borderHex,
                      color: p.textHex,
                      borderRadius: `${r.btnPx}px`,
                    }}
                  >
                    预览
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Platform Sync Code Panel */}
        <div className="mt-6 sm:mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 overflow-hidden">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between border-b border-zinc-800 bg-zinc-900/90 px-3.5 sm:px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'css', label: 'Web · CSS', dot: 'bg-sky-400' },
                { id: 'swift', label: 'iOS · SwiftUI', dot: 'bg-violet-400' },
                { id: 'android', label: 'Android · Compose/XML', dot: 'bg-teal-400' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPlatform(tab.id as PlatformTab)}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    platform === tab.id
                      ? 'bg-zinc-800 text-white ring-1 ring-zinc-700'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${tab.dot}`} />
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowComments((v) => !v)}
              className="self-start sm:self-auto min-h-[34px] inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-300 hover:text-white cursor-pointer"
            >
              {showComments ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{showComments ? '隐藏白话注释' : '显示白话注释'}</span>
            </button>
          </div>

          <div className="p-3 sm:p-5 font-mono text-[11px] sm:text-xs leading-6 space-y-1">
            {currentCodeLines.map((line, i) => {
              const isHighlighted = line.highlightFor === focus;
              return (
                <div
                  key={i}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-x-4 gap-y-0.5 rounded px-2 py-0.5 transition-colors ${
                    isHighlighted ? 'bg-indigo-500/20 ring-1 ring-indigo-400/40' : ''
                  }`}
                >
                  <div
                    className={`lg:col-span-7 overflow-x-auto no-scrollbar whitespace-pre ${
                      line.code.startsWith('/*') ||
                      line.code.startsWith('//') ||
                      line.code.startsWith('<!--')
                        ? 'text-zinc-400'
                        : isHighlighted
                          ? 'text-indigo-200 font-semibold'
                          : 'text-zinc-100'
                    }`}
                  >
                    {line.code || ' '}
                  </div>
                  {showComments && line.comment && (
                    <div className="lg:col-span-5 font-sans text-[11px] leading-snug text-amber-300/90 lg:text-right self-center whitespace-normal break-words pb-1 lg:pb-0">
                      ↳ {line.comment}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
