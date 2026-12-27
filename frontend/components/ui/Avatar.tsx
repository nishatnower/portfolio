'use client';

import { useEffect, useState } from 'react';
import { assetUrl } from '@/lib/assets';
import { cn } from '@/lib/utils';

interface AvatarProps {
  name?: string;
  src?: string | null;
  className?: string;
  textClassName?: string;
  alt?: string;
}

function initials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
}

export function Avatar({ name = '', src, className, textClassName, alt }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const url = assetUrl(src);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  return (
    <span
      className={cn(
        'relative flex flex-shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-600 via-brand-500 to-cyan-500 text-slate-50',
        className,
      )}
    >
      {url && !failed ? (
        <img
          src={url}
          alt={alt ?? (name ? `${name} avatar` : 'Profile avatar')}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.45), transparent 45%), radial-gradient(circle at 80% 75%, rgba(255,255,255,0.25), transparent 40%)',
            }}
          />
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-[inherit] border border-white/25"
          />
          <span className={cn('relative font-bold uppercase tracking-tight', textClassName)}>
            {initials(name)}
          </span>
        </>
      )}
    </span>
  );
}
