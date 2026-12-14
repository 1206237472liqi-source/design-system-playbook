import type { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';

interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
  accent?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'violet';
}

const ACCENT_MAP = {
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  rose: 'bg-rose-50 text-rose-700 border-rose-200/80',
  violet: 'bg-violet-50 text-violet-700 border-violet-200/80',
};

export function SectionHeader({
  badge,
  title,
  subtitle,
  accent = 'indigo',
}: SectionHeaderProps) {
  return (
    <div className="mb-8 sm:mb-10 max-w-3xl">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${ACCENT_MAP[accent]}`}
      >
        {badge}
      </span>
      <h2 className="mt-3.5 sm:mt-4 text-xl font-bold tracking-tight text-zinc-900 sm:text-3xl leading-snug">
        {title}
      </h2>
      <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] leading-relaxed text-zinc-600">
        {subtitle}
      </p>
    </div>
  );
}

interface AnalogyCardProps {
  title: string;
  lead: string;
  children: ReactNode;
  icon?: ReactNode;
}

export function AnalogyCard({ title, lead, children, icon }: AnalogyCardProps) {
  return (
    <div className="mb-8 sm:mb-10 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/80 via-white to-orange-50/40 p-4 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
        <div className="flex items-center gap-2.5 sm:block">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            {icon ?? <Lightbulb className="h-5 w-5" />}
          </div>
          <div className="sm:hidden text-xs font-semibold uppercase tracking-wider text-amber-700">
            生活化类比 · 秒懂底层逻辑
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="hidden sm:block text-xs font-semibold uppercase tracking-wider text-amber-700">
            生活化类比 · 秒懂底层逻辑
          </div>
          <h3 className="sm:mt-1 text-base sm:text-lg font-bold text-zinc-900 leading-snug">
            {title}
          </h3>
          <p className="mt-1.5 text-[13px] sm:text-sm font-medium text-zinc-700 leading-relaxed">
            {lead}
          </p>
          <div className="mt-3 text-[13px] sm:text-sm text-zinc-600 leading-7 space-y-2 break-words">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
