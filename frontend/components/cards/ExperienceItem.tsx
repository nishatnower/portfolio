import { TagChip } from '@/components/ui/TagChip';
import { cn } from '@/lib/utils';
import type { Experience } from '@/lib/types';

interface ExperienceItemProps {
  item: Experience;
  cardOnRight: boolean;
}

export function ExperienceItem({ item, cardOnRight }: ExperienceItemProps) {
  return (
    <div className="relative mb-12 md:mb-16 md:grid md:grid-cols-2 md:items-start">
      <span className="absolute left-4 top-2 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 ring-4 ring-slate-950 md:left-1/2" />

      <div
        className={cn(
          'mb-3 ml-10 min-w-0 sm:ml-12 md:mb-0 md:ml-0',
          cardOnRight ? 'md:col-start-1 md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12',
        )}
      >
        <span className="inline-block max-w-full break-words rounded-full glass px-3 py-1 font-mono text-xs text-brand-400">
          {item.period}
        </span>
      </div>

      <div
        className={cn(
          'ml-10 min-w-0 sm:ml-12 md:ml-0',
          cardOnRight ? 'md:col-start-2 md:pl-12' : 'md:col-start-1 md:pr-12',
        )}
      >
        <div className="glass card-hover rounded-2xl p-4 sm:p-6">
          <div className="mb-3 flex items-start gap-3 sm:gap-4">
            <div
              className={cn(
                'flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white sm:h-12 sm:w-12',
                item.gradient,
              )}
            >
              <i className={cn(item.icon, 'text-lg sm:text-xl')} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-bold sm:text-xl">{item.role}</h3>
              <p className={cn('break-words font-medium', item.companyAccent)}>{item.company}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="rounded-md glass px-2 py-1 text-xs">{item.type}</span>
                {item.mode ? (
                  <span className="rounded-md glass px-2 py-1 text-xs">{item.mode}</span>
                ) : null}
              </div>
            </div>
          </div>
          <p className="mb-3 break-words text-sm leading-relaxed text-gray-400">
            {item.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <TagChip key={tag}>{tag}</TagChip>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
