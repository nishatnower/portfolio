import { cn } from '@/lib/utils';

const LEVEL_CLASSES = [
  'bg-white/5',
  'bg-brand-500/20',
  'bg-brand-500/40',
  'bg-brand-500/70',
  'bg-brand-500',
];

export function ContributionGraph({ graph }: { graph: number[] }) {
  return (
    <div className="overflow-x-auto pb-1">
      <div
        className="grid grid-rows-7 gap-[3px] sm:gap-1"
        style={{ gridAutoFlow: 'column', gridAutoColumns: 'minmax(8px, 1fr)' }}
      >
        {graph.map((level, index) => (
          <div
            key={index}
            title={`${level * 3} contributions`}
            className={cn(
              'contrib-cell aspect-square w-full rounded-sm',
              LEVEL_CLASSES[level] ?? LEVEL_CLASSES[0],
            )}
          />
        ))}
      </div>
    </div>
  );
}
