'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { adminApi } from '@/lib/admin-api';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import { BrandName, initialOf } from '@/components/ui/BrandName';
import { useAdminAccount } from './AdminAccountContext';

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: 'fa-gauge-high' },
  { href: '/admin/profile', label: 'Profile', icon: 'fa-user' },
  { href: '/admin/projects', label: 'Projects', icon: 'fa-diagram-project' },
  { href: '/admin/skills', label: 'Skills', icon: 'fa-layer-group' },
  { href: '/admin/experience', label: 'Experience', icon: 'fa-briefcase' },
  { href: '/admin/education', label: 'Education', icon: 'fa-graduation-cap' },
  { href: '/admin/certifications', label: 'Certifications', icon: 'fa-certificate' },
  { href: '/admin/blog', label: 'Blog', icon: 'fa-newspaper' },
  { href: '/admin/github', label: 'GitHub', icon: 'fa-code-branch' },
  { href: '/admin/messages', label: 'Messages', icon: 'fa-envelope' },
];

function isActive(pathname: string, href: string): boolean {
  return href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
}

export function AdminShell({
  portfolioName,
  children,
}: {
  portfolioName: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const toast = useToast();
  const { admin } = useAdminAccount();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const current = NAV.find((item) => isActive(pathname, item.href)) ?? {
    href: '/admin',
    label: 'Dashboard',
    icon: 'fa-gauge-high',
  };

  async function logout() {
    setLoggingOut(true);
    try {
      await adminApi.logout();
    } catch {
      // Even if the request fails, send the user back to the login screen.
    } finally {
      toast.info('Signed out', 'Your admin session has ended.');
      router.replace('/admin/login');
      router.refresh();
    }
  }

  return (
    <div className="min-h-screen">
      <aside
        className={cn(
          'glass fixed inset-y-0 left-0 z-50 flex w-64 max-w-[85vw] flex-col border-r p-4 transition-transform duration-300 sm:p-5 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <Link
          href="/admin"
          className="mb-6 flex min-w-0 items-center gap-2 sm:mb-8"
          onClick={() => setOpen(false)}
        >
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 text-lg font-bold text-white">
            {initialOf(portfolioName)}
          </div>
          <div className="min-w-0">
            <BrandName
              name={portfolioName}
              className="block max-w-[11rem] truncate text-sm font-bold leading-tight"
            />
            <div className="text-[11px] text-gray-400">Admin Console</div>
          </div>
        </Link>

        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto">
          {NAV.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                  active
                    ? 'bg-gradient-to-r from-brand-600/25 to-cyan-500/10 text-brand-400'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white',
                )}
              >
                <i className={cn('fas w-4 text-center', item.icon)} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 flex-shrink-0 border-t border-white/10 pt-4">
          <Link
            href="/admin/profile#account-settings"
            onClick={() => setOpen(false)}
            title="Manage account"
            className="group mb-3 flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-white/5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 text-xs font-bold text-white">
              {admin.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{admin.name}</div>
              <div className="truncate text-[11px] text-gray-400">{admin.email}</div>
            </div>
            <i className="fas fa-gear text-[11px] text-gray-500 transition group-hover:text-brand-400" />
          </Link>
          <button
            type="button"
            onClick={() => void logout()}
            disabled={loggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20 disabled:opacity-60"
          >
            {loggingOut ? (
              <i className="fas fa-spinner fa-spin" />
            ) : (
              <i className="fas fa-right-from-bracket" />
            )}
            {loggingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </aside>

      {open ? (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
        />
      ) : null}

      <div className="min-w-0 lg:pl-64">
        <header className="glass sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b px-3 sm:gap-3 sm:px-4 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-white/10 hover:text-white lg:hidden"
              aria-label="Open menu"
            >
              <i className="fas fa-bars" />
            </button>
            <div className="min-w-0">
              <div className="text-[10px] uppercase tracking-wide text-gray-400 sm:text-xs">Admin</div>
              <div className="truncate text-sm font-semibold">{current.label}</div>
            </div>
          </div>

          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/"
              aria-label="View site"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-400 transition hover:bg-white/10 hover:text-brand-400 sm:px-3"
            >
              <i className="fas fa-arrow-up-right-from-square text-xs" />
              <span className="hidden sm:inline">View site</span>
            </Link>
            <ThemeToggle />
          </div>
        </header>

        <main className="px-3 py-5 sm:px-5 sm:py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
