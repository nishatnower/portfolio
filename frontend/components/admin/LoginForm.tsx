'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/admin-api';
import { useToast } from '@/components/ui/Toast';
import { errorMessage } from './admin-form';

export function LoginForm() {
  const router = useRouter();
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    adminApi
      .me()
      .then(() => {
        if (active) router.replace('/admin');
      })
      .catch(() => {
        // Not signed in yet — that is expected on the login screen.
      });
    return () => {
      active = false;
    };
  }, [router]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await adminApi.login(email.trim(), password);
      toast.success('Welcome back', 'You are signed in to the admin console.');
      router.replace('/admin');
      router.refresh();
    } catch (err) {
      setError(errorMessage(err));
      toast.error('Sign-in failed', errorMessage(err));
      setLoading(false);
    }
  }

  return (
    <div className="glass w-full max-w-md rounded-2xl p-5 shadow-2xl sm:rounded-3xl sm:p-8">
      <div className="mb-7 text-center sm:mb-8">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-2xl font-bold text-white">
          A
        </div>
        <h1 className="text-2xl font-bold">Admin Console</h1>
        <p className="mt-1 text-sm text-gray-400">
          Sign in to manage every section of the portfolio.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="admin-email" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-gray-400">
            Email
          </label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="admin@portfolio.dev"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-brand-500 focus:ring-1 focus:ring-brand-500/40"
          />
        </div>

        <div>
          <label htmlFor="admin-password" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-gray-400">
            Password
          </label>
          <div className="relative">
            <input
              id="admin-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-12 text-sm outline-none transition focus:border-brand-500 focus:ring-1 focus:ring-brand-500/40"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-400 transition hover:text-brand-400"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <i className={showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'} />
            </button>
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
          >
            <i className="fas fa-exclamation-circle mr-2" />
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="btn-shine glow-btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 py-3.5 font-medium text-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <i className="fas fa-spinner fa-spin" />
          ) : (
            <i className="fas fa-right-to-bracket" />
          )}
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-400">
        <Link href="/" className="transition hover:text-brand-400">
          <i className="fas fa-arrow-left mr-1" /> Back to site
        </Link>
        <span className="text-xs">Manage your login from the dashboard.</span>
      </div>
    </div>
  );
}
