'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface SkillBarProps {
  level: number;
  name?: string;
  accent?: string;
  showLabel?: boolean;
  height?: string;
  delay?: number;
  barClassName?: string;
}

export function SkillBar({
  level,
  name,
  accent = 'text-brand-400',
  showLabel = false,
  height = 'h-2',
  delay = 0,
  barClassName,
}: SkillBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setWidth(level);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTimeout(() => setWidth(level), delay);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div ref={ref} className="w-full">
      {showLabel && name ? (
        <div className="mb-2 flex justify-between">
          <span className="text-sm">{name}</span>
          <span className={cn('text-sm', accent)}>{level}%</span>
        </div>
      ) : null}
      <div className={cn('overflow-hidden rounded-full bg-white/5', height)}>
        <div
          className={cn('skill-bar h-full rounded-full', barClassName)}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
