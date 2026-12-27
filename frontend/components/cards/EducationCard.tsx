import { cn } from '@/lib/utils';
import type { Education } from '@/lib/types';

export function EducationCard({ item }: { item: Education }) {
  const isCertified = Boolean(item.footerIcon);

  return (
    <div className="glass card-hover rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-start gap-3 sm:gap-4">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white sm:h-14 sm:w-14',
            item.gradient,
          )}
        >
          <i className={cn(item.icon, 'text-xl sm:text-2xl')} />
        </div>
        <div className="min-w-0 flex-1">
          <span className={cn('break-words font-mono text-xs', item.accent)}>{item.period}</span>
          <h3 className="mt-1 break-words text-lg font-bold sm:text-xl">{item.title}</h3>
          <p className="break-words text-sm text-gray-400 sm:text-base">{item.institution}</p>
        </div>
      </div>
      <p className="mb-3 break-words text-sm leading-relaxed text-gray-400">
        {item.description}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
        <span className="text-xs text-gray-500">{item.footerLabel}</span>
        <span
          className={cn(
            'break-words text-sm font-bold sm:text-base',
            isCertified ? 'text-green-400' : 'gradient-text',
          )}
        >
          {item.footerIcon ? <i className={cn(item.footerIcon, 'mr-1')} /> : null}
          {item.footerValue}
        </span>
      </div>
    </div>
  );
}
