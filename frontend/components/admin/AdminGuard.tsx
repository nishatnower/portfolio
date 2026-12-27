'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ApiError, adminApi, type AdminUser } from '@/lib/admin-api';
import { errorMessage } from './admin-form';
import { AdminAccountProvider } from './AdminAccountContext';
import { AdminShell } from './AdminShell';

type State = 'loading' | 'ready' | 'error';

export function AdminGuard({
  portfolioName,
  children,
}: {
  portfolioName: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const [state, setState] = useState<State>('loading');
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [error, setError] = useState('');

  const check = useCallback(async () => {
    setState('loading');
    setError('');
    try {
      const session = await adminApi.me();
      setAdmin(session);
      setState('ready');
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace('/admin/login');
        return;
      }
      setError(errorMessage(err));
      setState('error');
    }
  }, [router]);

  useEffect(() => {
    void check();
  }, [check]);

  if (state === 'error') {
    return (
      <div className="flex min-h-screen items-center justify-center px-4">
        <div className="glass w-full max-w-md rounded-2xl p-8 text-center">
          <i className="fas fa-plug-circle-xmark mb-4 text-4xl text-red-400" />
          <h1 className="mb-2 text-xl font-bold">Cannot reach the API</h1>
          <p className="mb-6 text-sm text-gray-400">{error}</p>
          <div className="flex justify-center gap-3">
            <button
              type="button"
              onClick={() => void check()}
              className="rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-white"
            >
              Retry
            </button>
            <Link
              href="/"
              className="rounded-xl glass px-5 py-2.5 text-sm font-medium transition hover:bg-white/10"
            >
              Back to site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (state === 'loading' || !admin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-gray-400">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-brand-500" />
        <p className="text-sm">Checking your session...</p>
      </div>
    );
  }

  return (
    <AdminAccountProvider admin={admin} setAdmin={(next) => setAdmin(next)}>
      <AdminShell portfolioName={portfolioName}>{children}</AdminShell>
    </AdminAccountProvider>
  );
}
