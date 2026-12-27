import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div className={cn('text-center', className)}>
      <span className="mb-3 inline-block font-mono text-xs text-brand-400 sm:text-sm">
        {eyebrow}
      </span>
      <h2 className="mb-4 break-words text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
        {title} {highlight ? <span className="gradient-text">{highlight}</span> : null}
      </h2>
      {subtitle ? (
        <p className="mx-auto max-w-2xl text-sm text-gray-400 sm:text-base">{subtitle}</p>
      ) : null}
      {children}
    </div>
  );
}
