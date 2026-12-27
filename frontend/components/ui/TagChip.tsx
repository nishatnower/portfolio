import { cn } from '@/lib/utils';

interface TagChipProps {
  children: string;
  className?: string;
}

export function TagChip({ children, className }: TagChipProps) {
  return (
    <span
      className={cn(
        'tag-chip rounded-full bg-white/5 px-3 py-1 text-xs',
        className,
      )}
    >
      {children}
    </span>
  );
}
