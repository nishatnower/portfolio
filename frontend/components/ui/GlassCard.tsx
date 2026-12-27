import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padded?: boolean;
}

export function GlassCard({ children, className, hover = false, padded = false }: GlassCardProps) {
  return (
    <div
      className={cn('glass rounded-2xl', hover && 'card-hover', padded && 'p-6', className)}
    >
      {children}
    </div>
  );
}
