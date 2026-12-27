import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { BrandName, initialOf } from '@/components/ui/BrandName';

interface BlogHeaderProps {
  name: string;
  backHref?: string;
  backLabel?: string;
}

export function BlogHeader({ name, backHref = '/blog', backLabel = 'All Articles' }: BlogHeaderProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 glass shadow-lg">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 text-lg font-bold text-white transition-transform group-hover:scale-110 sm:h-10 sm:w-10">
            {initialOf(name)}
          </div>
          <BrandName
            name={name}
            className="hidden max-w-[14rem] truncate text-lg font-bold sm:block"
          />
        </Link>

        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href={backHref}
            aria-label={backLabel}
            className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-xl glass text-sm font-medium transition hover:bg-white/10 sm:h-auto sm:w-auto sm:px-4 sm:py-2"
          >
            <i className="fas fa-arrow-left text-xs" />
            <span className="hidden sm:inline">{backLabel}</span>
          </Link>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="btn-shine glow-btn hidden rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white md:inline-flex"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </header>
  );
}
