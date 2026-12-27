import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { PaginationMeta } from '@/lib/types';

interface PaginationProps {
  meta: PaginationMeta;
  basePath: string;
  className?: string;
}

function pageItems(page: number, totalPages: number): Array<number | 'ellipsis'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, totalPages, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((value) => pages.add(value));
  if (page >= totalPages - 2) {
    [totalPages - 3, totalPages - 2, totalPages - 1].forEach((value) => pages.add(value));
  }

  const sorted = [...pages].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b);
  const result: Array<number | 'ellipsis'> = [];

  sorted.forEach((value, index) => {
    const previous = index > 0 ? sorted[index - 1] : undefined;
    if (previous !== undefined && value - previous > 1) result.push('ellipsis');
    result.push(value);
  });

  return result;
}

export function Pagination({ meta, basePath, className }: PaginationProps) {
  if (meta.totalPages <= 1) return null;

  const items = pageItems(meta.page, meta.totalPages);
  const href = (page: number) => `${basePath}?page=${page}`;

  return (
    <nav
      aria-label="Pagination"
      className={cn('flex flex-wrap items-center justify-center gap-2', className)}
    >
      {meta.hasPrev ? (
        <Link
          href={href(meta.page - 1)}
          className="inline-flex h-9 items-center gap-2 rounded-xl glass px-3 text-xs font-medium transition hover:bg-white/10 sm:h-10 sm:px-4 sm:text-sm"
        >
          <i className="fas fa-arrow-left text-xs" /> Previous
        </Link>
      ) : (
        <span className="inline-flex h-9 cursor-not-allowed items-center gap-2 rounded-xl border border-white/5 px-3 text-xs font-medium text-gray-600 sm:h-10 sm:px-4 sm:text-sm">
          <i className="fas fa-arrow-left text-xs" /> Previous
        </span>
      )}

      <div className="flex flex-wrap items-center justify-center gap-1">
        {items.map((item, index) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              className="flex h-9 w-9 items-center justify-center text-gray-500 sm:h-10 sm:w-10"
            >
              …
            </span>
          ) : (
            <Link
              key={item}
              href={href(item)}
              aria-current={item === meta.page ? 'page' : undefined}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-xl text-xs font-medium transition sm:h-10 sm:w-10 sm:text-sm',
                item === meta.page
                  ? 'bg-gradient-to-r from-brand-600 to-cyan-500 text-white shadow-lg'
                  : 'glass text-gray-400 hover:bg-white/10 hover:text-white',
              )}
            >
              {item}
            </Link>
          ),
        )}
      </div>

      {meta.hasNext ? (
        <Link
          href={href(meta.page + 1)}
          className="inline-flex h-9 items-center gap-2 rounded-xl glass px-3 text-xs font-medium transition hover:bg-white/10 sm:h-10 sm:px-4 sm:text-sm"
        >
          Next <i className="fas fa-arrow-right text-xs" />
        </Link>
      ) : (
        <span className="inline-flex h-9 cursor-not-allowed items-center gap-2 rounded-xl border border-white/5 px-3 text-xs font-medium text-gray-600 sm:h-10 sm:px-4 sm:text-sm">
          Next <i className="fas fa-arrow-right text-xs" />
        </span>
      )}
    </nav>
  );
}
