import { cn } from '@/lib/utils';
import type { SocialLink } from '@/lib/types';

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
  itemClassName?: string;
  iconClassName?: string;
  gap?: string;
}

export function SocialLinks({
  links,
  className,
  itemClassName,
  iconClassName,
  gap = 'gap-3',
}: SocialLinksProps) {
  return (
    <div className={cn('flex items-center', gap, className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          aria-label={link.label}
          title={link.label}
          className={cn(
            'flex items-center justify-center rounded-xl glass transition hover:scale-110 hover:text-brand-400',
            itemClassName,
          )}
        >
          <i className={cn(link.icon, iconClassName)} />
        </a>
      ))}
    </div>
  );
}
