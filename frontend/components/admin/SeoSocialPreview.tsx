'use client';

import { assetUrl } from '@/lib/assets';

interface SeoSocialPreviewProps {
  name?: string;
  role?: string;
  title?: string;
  description?: string;
  image?: string;
}

function clean(value: string | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

function clip(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).trimEnd()}…`;
}

export function SeoSocialPreview({
  name,
  role,
  title,
  description,
  image,
}: SeoSocialPreviewProps) {
  const displayName = clean(name) || 'Portfolio';
  const displayRole = clean(role);
  const defaultTitle = displayRole ? `${displayName} — ${displayRole}` : displayName;
  const displayTitle = clean(title) || defaultTitle;
  const displayDescription =
    clean(description) ||
    'Add an SEO description to control how your portfolio appears in search and social previews.';

  const params = new URLSearchParams({
    title: displayTitle,
    subtitle: clip(displayDescription, 160),
    name: displayName,
    role: displayRole || 'Software Engineer',
  });
  const imageSrc = clean(image) ? assetUrl(image) : `/og?${params.toString()}`;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            Search &amp; social preview
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            Shows the uploaded Open Graph image, or a generated brand card when empty.
          </p>
        </div>
        <span className="rounded-full bg-brand-500/15 px-2.5 py-1 text-[11px] text-brand-300">
          Live preview
        </span>
      </div>

      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-slate-950 shadow-xl">
        <div className="relative aspect-[1200/630] w-full overflow-hidden bg-gradient-to-br from-brand-600 to-cyan-500">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={`${displayTitle} social share preview`}
            width={1200}
            height={630}
            className="h-full w-full object-cover"
            onError={(event) => {
              const target = event.currentTarget;
              if (target.dataset.fallback === 'true') return;
              target.dataset.fallback = 'true';
              target.src = `/og?${params.toString()}`;
            }}
          />
        </div>
        <div className="p-4">
          <div className="truncate text-[11px] uppercase tracking-wide text-cyan-400">
            Portfolio
          </div>
          <div className="mt-1 line-clamp-2 break-words text-base font-semibold text-white">
            {displayTitle}
          </div>
          <p className="mt-1 line-clamp-2 break-words text-sm leading-relaxed text-gray-400">
            {displayDescription}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={imageSrc}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium transition hover:bg-white/10"
        >
          <i className="fas fa-image" /> Open image
        </a>
        <span className="inline-flex min-w-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-gray-400">
          <i className="fas fa-link flex-shrink-0" />
          <span className="truncate">
            {clean(image)
              ? 'Uses your uploaded Open Graph image on all pages.'
              : 'Uses the generated /og image with your title and description.'}
          </span>
        </span>
      </div>
    </div>
  );
}
