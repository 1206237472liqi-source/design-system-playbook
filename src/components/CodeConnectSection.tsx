import { useState } from 'react';
import {
  QrCode,
  Figma,
  FileCode2,
  UploadCloud,
  Bot,
  Rocket,
  ArrowRight,
  ArrowDown,
  Sparkles,
  XCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
} from 'lucide-react';
import { SectionHeader, AnalogyCard } from './SectionHeader';

type BtnVariant = 'primary' | 'secondary' | 'outline' | 'danger';
type BtnSize = 'sm' | 'md' | 'lg';

const FLOW_STEPS = [
  {
    id: 0,
    icon: Figma,
    title: '① 设计师在 Figma 选组件',
    role: '设计师负责',
    summary: '规范使用团队组件库的 Variables、Auto Layout 与 Component Properties。',
    detail:
      '设计师不需要写代码！只要像平时一样从团队组件库里拖出 <Button>，在右侧面板点选 Variant、Size 和 Icon 开关，保持图层干净规范即可。',
  },
  {
    id: 1,
    icon: FileCode2,
    title: '② 编写 Code Connect 词典',
    role: '前端/客户端开发负责',
    summary: '在代码仓库里给每个组件配一份几行代码的 .figma.tsx 映射文件。',
    detail:
      '开发用 figma.connect() 把 Figma 组件 URL 与仓库里的真实组件绑定起来，并声明“Figma 的 Size=Large 等于代码的 size="lg"”。只需配置一次，全团队长期受益。',
  },
  {
    id: 2,
    icon: UploadCloud,
    title: '③ 发布映射到 Figma 云端',
    role: 'CI 自动完成',
    summary: '执行 npx figma connect publish，将词典同步到团队 Figma 库。',
    detail:
      '就像把最新的“组件身份证”上传到云端数据库。之后每当代码库更新组件属性，CI 流程会自动重新发布，避免文档过期。',
  },
  {
    id: 3,
    icon: Bot,
    title: '④ Dev Mode / Cursor + MCP',
    role: '人与 AI 共同读取',
    summary: '开发在 Dev Mode 查看，或复制 Figma 链接发给 Cursor / Claude Code。',
    detail:
      '重点来了：Figma MCP Server 会把“组件结构 + 语义 Token 名 + Code Connect 指向的真实代码路径与 Props”一并交给 AI，AI 不再靠看截图盲猜！',
  },
  {
    id: 4,
    icon: Rocket,
    title: '⑤ 输出真实生产级代码',
    role: '直接可上线',
    summary: '零散装 div、零硬编码 px，直接复用团队现成组件库。',
    detail:
      '无论人工开发还是 AI Agent，拿到的都是 <Button variant="primary" size="lg">，天然自带团队的暗黑模式、无障碍焦点、Loading 动效与点击埋点！',
  },
];

const VARIANT_STYLES: Record<
  BtnVariant,
  { bg: string; hexBg: string; text: string; hexText: string; border: string; label: string }
> = {
  primary: {
    bg: 'bg-indigo-600 text-white border-transparent',
    hexBg: '#4F46E5',
    text: '#FFFFFF',
    hexText: '#FFFFFF',
    border: 'none',
    label: 'Primary（主按钮）',
  },
  secondary: {
    bg: 'bg-zinc-900 text-white border-transparent',
    hexBg: '#18181B',
    text: '#FFFFFF',
    hexText: '#FFFFFF',
    border: 'none',
    label: 'Secondary（次按钮）',
  },
  outline: {
    bg: 'bg-white text-zinc-900 border-stone-300',
    hexBg: '#FFFFFF',
    text: '#18181B',
    hexText: '#18181B',
    border: '1px solid #D6D3D1',
    label: 'Outline（描边）',
  },
  danger: {
    bg: 'bg-rose-600 text-white border-transparent',
    hexBg: '#E11D48',
    text: '#FFFFFF',
    hexText: '#FFFFFF',
    border: 'none',
    label: 'Danger（危险操作）',
  },
};

const SIZE_STYLES: Record<
  BtnSize,
  { cls: string; pad: string; fontSize: string; radius: string; height: string }
> = {
  sm: { cls: 'px-3 py-1.5 text-xs rounded-lg', pad: '6px 12px', fontSize: '12px', radius: '8px', height: '32px' },
  md: { cls: 'px-4 py-2 text-sm rounded-xl', pad: '8px 16px', fontSize: '14px', radius: '10px', height: '40px' },
  lg: { cls: 'px-6 py-3 text-base rounded-xl', pad: '12px 24px', fontSize: '16px', radius: '12px', height: '48px' },
};

export function CodeConnectSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [variant, setVariant] = useState<BtnVariant>('primary');
  const [size, setSize] = useState<BtnSize>('lg');
  const [disabled, setDisabled] = useState(false);
  const [hasIcon, setHasIcon] = useState(true);
  const [label, setLabel] = useState('提交设计方案');
  const [showMappingFile, setShowMappingFile] = useState(false);

  const vStyle = VARIANT_STYLES[variant];
  const sStyle = SIZE_STYLES[size];
  const currentFlow = FLOW_STEPS[activeStep];

  return (
    <section
      id="codeconnect"
      className="scroll-mt-28 md:scroll-mt-20 py-12 sm:py-20 border-b border-stone-200/80"
    >
      <SectionHeader
        badge="专题 04 · 设计与代码 & AI 终极闭环"
        title="Figma Code Connect 打通设计与代码（含 Figma MCP + AI 工作流）"
        subtitle="为什么你画得再规范，AI 或新手开发还是会写出满屏散装 <div>？因为 Figma 和代码仓库之间少了一张“身份证”。看懂 Code Connect 与 Figma MCP 如何彻底消除看图猜代码。"
        accent="indigo"
      />

      <AnalogyCard
        icon={<QrCode className="h-5 w-5" />}
        title="给每个 Figma 组件贴上代码仓库的「二维码身份证」+ AI 的「同声传译词典」"
        lead="没有 Code Connect 时，Dev Mode 和 AI 只能看到“一个 48px 高的蓝色圆角矩形”；贴上身份证后，它们一眼就能认出“这就是团队仓库里的 <Button size='lg' />”！"
      >
        <p>
          <strong className="text-zinc-900">过去为什么总会“看图猜代码”？</strong>
          Figma 里的设计组件和 Git 仓库里的 React / Swift / Kotlin 代码原本是两个平行世界。即使你在 Figma 把图层命名成 <code className="font-mono text-xs">Button</code>，工具也不知道仓库里这个组件叫 <code className="font-mono text-xs">PrimaryBtn</code> 还是 <code className="font-mono text-xs">Button</code>、从哪个包 import、接收哪些参数。
        </p>
        <p>
          <strong className="text-zinc-900">Code Connect 做了什么？</strong>
          它是一份放在代码仓库里的轻量“翻译词典”，把 Figma 组件的链接与属性一一映射到真实代码组件。
        </p>
        <p>
          <strong className="text-zinc-900">加上 Figma MCP 后，AI 直接起飞：</strong>
          当开发（甚至设计师自己）把 Figma 链接发给 <strong>Cursor / Claude Code</strong> 时，Figma MCP 会把 Code Connect 里的真实组件名、导入路径和语义 Token 打包喂给 AI——AI 不再重新发明轮子，而是像老员工一样精准调用你们团队自己的组件库！
        </p>
      </AnalogyCard>

      {/* Visual Architecture Flowchart */}
      <div className="mb-7 sm:mb-8 rounded-2xl sm:rounded-3xl border border-stone-200 bg-white p-4 sm:p-7 shadow-[0_2px_14px_rgba(0,0,0,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              可视化架构流程图 · 点击任意节点查看职责分工
            </div>
            <h3 className="mt-1 text-base sm:text-lg font-bold text-zinc-900">
              从 Figma 画布到 AI / 研发真实代码的 5 步闭环
            </h3>
          </div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
            步骤 {activeStep + 1} / 5
          </span>
        </div>

        {/* 5 Nodes */}
        <div className="grid grid-cols-1 gap-1.5 md:gap-3 md:grid-cols-5">
          {FLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <div key={step.id} className="flex flex-col md:flex-row md:items-center">
                <button
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left rounded-2xl border p-3.5 sm:p-4 transition cursor-pointer ${
                    isActive
                      ? 'border-indigo-500 bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                      : 'border-stone-200 bg-stone-50/70 text-zinc-800 hover:border-indigo-300 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-white text-indigo-600 border border-stone-200'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-stone-200/70 text-zinc-600'
                      }`}
                    >
                      {step.role}
                    </span>
                  </div>
                  <div className="mt-2.5 sm:mt-3 text-xs font-bold leading-snug">{step.title}</div>
                  <div
                    className={`mt-1 text-[11px] leading-relaxed ${
                      isActive ? 'text-indigo-100' : 'text-zinc-500'
                    }`}
                  >
                    {step.summary}
                  </div>
                </button>
                {idx < FLOW_STEPS.length - 1 && (
                  <>
                    <ArrowRight className="hidden md:block h-4 w-4 shrink-0 text-stone-300 mx-1" />
                    <div className="flex md:hidden justify-center py-0.5">
                      <ArrowDown className="h-3.5 w-3.5 text-stone-300" />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step Detail Box */}
        <div className="mt-4 rounded-xl border border-indigo-200/70 bg-indigo-50/50 p-3.5 sm:p-4 text-[13px] sm:text-sm text-indigo-950 leading-relaxed">
          <span className="font-bold text-indigo-700">{currentFlow.title}：</span>
          {currentFlow.detail}
        </div>
      </div>

      {/* Interactive Props -> Code Output Comparison */}
      <div className="rounded-2xl sm:rounded-3xl border border-stone-200 bg-white p-4 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="mb-5 sm:mb-6 border-b border-stone-200 pb-4 sm:pb-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            互动实验室 · 拨动 Figma 组件属性，对比 Dev Mode & AI 输出的代码天壤之别
          </div>
          <h3 className="mt-1 text-base sm:text-lg font-bold text-zinc-900">
            没有 Code Connect（散装 div）vs 有 Code Connect（团队真实组件）
          </h3>
        </div>

        <div className="grid gap-5 sm:gap-6 xl:grid-cols-12">
          {/* Left: Simulated Figma Component & Properties Panel */}
          <div className="xl:col-span-4 min-w-0 rounded-2xl border border-stone-200 bg-stone-50/80 p-3.5 sm:p-4 flex flex-col">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-700 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-purple-600" />
                Figma 右侧组件属性面板
              </span>
              <span className="font-mono text-[11px] text-purple-600">◆ Button</span>
            </div>

            {/* Live Figma Canvas Preview */}
            <div className="rounded-xl border border-purple-200 bg-white dot-grid p-5 sm:p-6 flex flex-col items-center justify-center mb-4">
              <div className="relative p-2 border border-dashed border-purple-400 rounded-2xl max-w-full">
                <span className="absolute -top-2.5 left-2 bg-purple-600 text-white font-mono text-[9px] px-1.5 rounded">
                  ◆ Button
                </span>
                <button
                  type="button"
                  disabled={disabled}
                  className={`inline-flex items-center justify-center gap-2 font-semibold border transition-all ${vStyle.bg} ${sStyle.cls} ${
                    disabled ? 'opacity-45 cursor-not-allowed' : 'shadow-xs'
                  }`}
                >
                  {hasIcon && <Sparkles className="h-4 w-4 shrink-0" />}
                  <span>{label || '按钮文案'}</span>
                </button>
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-3.5 text-xs flex-1">
              <div>
                <div className="font-semibold text-zinc-600 mb-1.5">Variant（样式变体）</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {(Object.keys(VARIANT_STYLES) as BtnVariant[]).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariant(v)}
                      className={`min-h-[38px] rounded-lg border px-2.5 py-1.5 text-left font-medium transition cursor-pointer ${
                        variant === v
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                          : 'border-stone-200 bg-white text-zinc-600 hover:border-stone-300'
                      }`}
                    >
                      {VARIANT_STYLES[v].label.split('（')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-semibold text-zinc-600 mb-1.5">Size（尺寸）</div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['sm', 'md', 'lg'] as BtnSize[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`min-h-[38px] rounded-lg border py-1.5 font-mono font-semibold transition cursor-pointer ${
                        size === s
                          ? 'border-indigo-500 bg-zinc-900 text-white'
                          : 'border-stone-200 bg-white text-zinc-600 hover:border-stone-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between min-h-[44px] rounded-lg border border-stone-200 bg-white px-3 py-2 cursor-pointer select-none">
                <span className="font-medium text-zinc-700">Leading Icon（前置图标）</span>
                <input
                  type="checkbox"
                  checked={hasIcon}
                  onChange={(e) => setHasIcon(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between min-h-[44px] rounded-lg border border-stone-200 bg-white px-3 py-2 cursor-pointer select-none">
                <span className="font-medium text-zinc-700">Disabled（禁用态）</span>
                <input
                  type="checkbox"
                  checked={disabled}
                  onChange={(e) => setDisabled(e.target.checked)}
                  className="h-4 w-4 accent-indigo-600 cursor-pointer"
                />
              </label>

              <div>
                <div className="font-semibold text-zinc-600 mb-1.5">Label（文本属性）</div>
                <input
                  type="text"
                  value={label}
                  maxLength={20}
                  onChange={(e) => setLabel(e.target.value)}
                  className="w-full min-h-[38px] rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:border-indigo-500 focus:outline-none"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {['提交设计方案', '保存配置', '删除项目'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setLabel(preset)}
                      className="rounded-md bg-stone-200/80 px-2.5 py-1 text-[11px] text-zinc-700 hover:bg-stone-300 cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Side-by-Side Code Output */}
          <div className="xl:col-span-8 min-w-0 grid gap-4 md:grid-cols-2">
            {/* WITHOUT Code Connect */}
            <div className="min-w-0 rounded-2xl border border-rose-200 bg-zinc-950 text-zinc-100 flex flex-col overflow-hidden">
              <div className="border-b border-zinc-800 bg-rose-950/50 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-300">
                  <XCircle className="h-4 w-4 shrink-0" />
                  没有 Code Connect（看图猜代码）
                </span>
                <span className="font-mono text-[10px] text-rose-400 shrink-0">散装 div</span>
              </div>
              <pre className="flex-1 overflow-x-auto p-3.5 sm:p-4 font-mono text-[11px] leading-5 text-zinc-300">
{`// Dev Mode / AI 不认识你的组件库
// 只能把视觉像素硬翻译成散装 HTML + 写死数值
<div
  className="frame-4821-btn"
  style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    height: '${sStyle.height}',
    padding: '${sStyle.pad}',
    backgroundColor: '${vStyle.hexBg}',
    color: '${vStyle.hexText}',
    border: '${vStyle.border}',
    borderRadius: '${sStyle.radius}',
    fontSize: '${sStyle.fontSize}',
    fontWeight: 600,${disabled ? "\n    opacity: 0.45," : ''}
  }}
>${hasIcon ? '\n  <svg width="16" height="16">...</svg>' : ''}
  <span>${label || '按钮文案'}</span>
</div>`}
              </pre>
              <div className="border-t border-zinc-800 bg-rose-950/35 px-3.5 sm:px-4 py-3 text-[11px] leading-relaxed text-rose-200">
                <strong>致命缺陷：</strong>完全没复用团队的 Button 组件！色值和圆角全部写死、暗黑模式失效、丢掉了键盘焦点/无障碍属性与点击交互态。
              </div>
            </div>

            {/* WITH Code Connect + MCP */}
            <div className="min-w-0 rounded-2xl border border-emerald-300 bg-zinc-950 text-zinc-100 flex flex-col overflow-hidden ring-2 ring-emerald-500/15">
              <div className="border-b border-zinc-800 bg-emerald-950/50 px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  接入 Code Connect + Figma MCP
                </span>
                <span className="font-mono text-[10px] text-emerald-400 shrink-0">生产级代码</span>
              </div>
              <pre className="flex-1 overflow-x-auto p-3.5 sm:p-4 font-mono text-[11px] sm:text-[12px] leading-6 text-emerald-200">
{`// 直接调用团队真实设计系统组件！
import { Button } from '@team/design-system';${hasIcon ? "\nimport { SparklesIcon } from '@team/icons';" : ''}

<Button
  variant="${variant}"
  size="${size}"${hasIcon ? '\n  leadingIcon={<SparklesIcon />}' : ''}${disabled ? '\n  disabled' : ''}
>
  ${label || '按钮文案'}
</Button>`}
              </pre>
              <div className="border-t border-zinc-800 bg-emerald-950/35 px-3.5 sm:px-4 py-3 text-[11px] leading-relaxed text-emerald-200">
                <strong>为什么如此干净？</strong>Dev Mode 与 Cursor 通过 MCP 读到了 Code Connect 词典，直接输出团队真实组件、真实导入路径和精准 Props！
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Behind-the-scenes .figma.tsx Dictionary */}
        <div className="mt-6 rounded-2xl border border-stone-200 bg-stone-50/70 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowMappingFile((v) => !v)}
            className="w-full min-h-[48px] flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left text-xs sm:text-sm font-semibold text-zinc-800 hover:bg-stone-100/70 transition cursor-pointer"
          >
            <span className="leading-relaxed">
              好奇幕后原理？点此展开查看开发写的{' '}
              <code className="font-mono text-indigo-600">Button.figma.tsx</code> 映射词典（就 15 行！）
            </span>
            {showMappingFile ? (
              <ChevronUp className="h-4 w-4 text-zinc-500 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 text-zinc-500 shrink-0" />
            )}
          </button>

          {showMappingFile && (
            <div className="border-t border-stone-200 bg-zinc-950 p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-6 text-zinc-200 overflow-x-auto">
              <pre>{`import figma from '@figma/code-connect';
import { Button } from './Button';

// 把 Figma 组件 URL 与仓库里的真实 <Button /> 绑定起来：
figma.connect(Button, 'https://www.figma.com/design/xxxx?node-id=12:34', {
  props: {
    // 告诉 Figma：设计稿里的 "Variant" 下拉框 -> 对应代码的 variant 属性
    variant: figma.enum('Variant', {
      Primary: 'primary',
      Secondary: 'secondary',
      Outline: 'outline',
      Danger: 'danger',
    }),
    size: figma.enum('Size', { Small: 'sm', Medium: 'md', Large: 'lg' }),
    disabled: figma.boolean('Disabled'),
    leadingIcon: figma.boolean('Has Icon', { true: <SparklesIcon />, false: undefined }),
    label: figma.string('Label'),
  },
  // 定义最终在 Dev Mode 和 Figma MCP 里吐出的真实代码模板：
  example: (props) => (
    <Button variant={props.variant} size={props.size} leadingIcon={props.leadingIcon} disabled={props.disabled}>
      {props.label}
    </Button>
  ),
});`}</pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
