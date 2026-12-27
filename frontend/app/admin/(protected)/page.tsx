'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { adminApi, type AdminStats } from '@/lib/admin-api';
import { errorMessage } from '@/components/admin/admin-form';
import {
  ActivityChart,
  CategoryBars,
  DonutChart,
  ProgressRing,
  type ChartSegment,
} from '@/components/admin/DashboardCharts';
import { Avatar } from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';
import type { Profile } from '@/lib/types';

function useCountUp(target: number, duration = 900): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setValue(target);
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function timeAgo(iso: string): string {
  const time = new Date(iso).getTime();
  if (!Number.isFinite(time)) return '';
  const minutes = Math.floor((Date.now() - time) / 60_000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

interface KpiCardProps {
  label: string;
  value: number;
  icon: string;
  gradient: string;
  href: string;
  sub?: string;
  badge?: string;
  delay: number;
}

function KpiCard({ label, value, icon, gradient, href, sub, badge, delay }: KpiCardProps) {
  const display = useCountUp(value);

  return (
    <Link
      href={href}
      className="admin-enter group glass card-hover relative overflow-hidden rounded-2xl p-4 sm:p-5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={cn(
          'pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition group-hover:opacity-35',
          gradient,
        )}
      />
      <div className="relative flex items-start justify-between">
        <div
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-slate-50 shadow-lg',
            gradient,
          )}
        >
          <i className={`fas ${icon}`} />
        </div>
        {badge ? (
          <span className="rounded-full border border-brand-400/20 bg-brand-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-300">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="relative mt-5 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="break-words text-2xl font-bold tracking-tight sm:text-3xl">{display}</div>
          <div className="mt-0.5 break-words text-sm text-gray-400">{label}</div>
        </div>
        <span className="mb-1 whitespace-nowrap text-[11px] font-medium text-gray-500 transition group-hover:text-brand-400">
          Manage <i className="fas fa-arrow-right ml-0.5" />
        </span>
      </div>
      {sub ? <p className="relative mt-2 break-words text-xs text-gray-500">{sub}</p> : null}
    </Link>
  );
}

interface CheckItem {
  label: string;
  done: boolean;
  href: string;
}

function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="admin-shimmer h-44 rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="admin-shimmer h-36 rounded-2xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="admin-shimmer h-64 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  const load = useCallback(async () => {
    setRefreshing(true);
    setError('');
    try {
      const [nextStats, nextProfile] = await Promise.all([
        adminApi.stats(),
        adminApi.getSingleton<Profile>('profile'),
      ]);
      setStats(nextStats);
      setProfile(nextProfile);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const segments = useMemo<ChartSegment[]>(() => {
    if (!stats) return [];
    return [
      { label: 'Projects', value: stats.projects, color: '#8b5cf6' },
      { label: 'Blog posts', value: stats.blog, color: '#06b6d4' },
      { label: 'Skills', value: stats.skills, color: '#ec4899' },
      { label: 'Repositories', value: stats.repos, color: '#f59e0b' },
      { label: 'Experience', value: stats.experience, color: '#10b981' },
      { label: 'Education', value: stats.education, color: '#3b82f6' },
      {
        label: 'Certifications',
        value: stats.certifications ?? 0,
        color: '#14b8a6',
      },
    ];
  }, [stats]);

  const totalContent = useMemo(
    () => segments.reduce((sum, segment) => sum + segment.value, 0),
    [segments],
  );

  const skillSegments = useMemo<ChartSegment[]>(() => {
    const categories = [
      { key: 'frontend', label: 'Frontend', color: '#8b5cf6' },
      { key: 'backend', label: 'Backend', color: '#06b6d4' },
      { key: 'database', label: 'Database', color: '#10b981' },
      { key: 'devops', label: 'DevOps', color: '#f59e0b' },
      { key: 'tools', label: 'Tools', color: '#ec4899' },
    ];
    return categories.map((category) => ({
      label: category.label,
      value: stats?.skillsByCategory[category.key] ?? 0,
      color: category.color,
    }));
  }, [stats]);

  const completeness = useMemo(() => {
    const checks: CheckItem[] = [
      { label: 'Add a profile photo', done: Boolean(profile?.avatarUrl), href: '/admin/profile' },
      {
        label: 'Choose hero tech icons',
        done: (profile?.heroTech?.length ?? 0) >= 3,
        href: '/admin/profile',
      },
      {
        label: 'Write a compelling bio',
        done: (profile?.bio.trim().length ?? 0) >= 40,
        href: '/admin/profile',
      },
      { label: 'Publish 3+ projects', done: (stats?.projects ?? 0) >= 3, href: '/admin/projects' },
      { label: 'Write an article', done: (stats?.blog ?? 0) >= 1, href: '/admin/blog' },
      { label: 'Map your skills', done: (stats?.skills ?? 0) >= 5, href: '/admin/skills' },
      { label: 'Pin repositories', done: (stats?.repos ?? 0) >= 1, href: '/admin/github' },
    ];
    const done = checks.filter((check) => check.done).length;
    return {
      checks,
      done,
      total: checks.length,
      percent: checks.length > 0 ? Math.round((done / checks.length) * 100) : 0,
    };
  }, [profile, stats]);

  const hour = now?.getHours() ?? 9;
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = profile?.name.trim().split(/\s+/)[0] || 'there';
  const today =
    now?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) ??
    'Today';

  const quickActions = [
    {
      href: '/admin/profile',
      label: 'Update profile',
      hint: 'Photo, bio & hero stack',
      icon: 'fa-user-pen',
      gradient: 'from-brand-500 to-fuchsia-500',
    },
    {
      href: '/admin/projects',
      label: 'Add a project',
      hint: 'Showcase new work',
      icon: 'fa-diagram-project',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      href: '/admin/blog',
      label: 'Write an article',
      hint: 'Share your insights',
      icon: 'fa-pen-nib',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      href: '/admin/github',
      label: 'Update GitHub',
      hint: 'Stats & pinned repos',
      icon: 'fa-code-branch',
      gradient: 'from-amber-500 to-orange-500',
    },
  ];

  if (!stats && !error) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-400">Loading your portfolio analytics...</p>
        </div>
        <DashboardSkeleton />
      </div>
    );
  }

  if (!stats && error) {
    return (
      <div className="glass mx-auto mt-10 max-w-lg rounded-2xl p-5 text-center sm:p-8">
        <i className="fas fa-chart-line mb-4 text-3xl text-brand-400" />
        <h1 className="text-xl font-bold">Dashboard unavailable</h1>
        <p className="mt-2 break-words text-sm text-gray-400">{error}</p>
        <button
          type="button"
          onClick={() => void load()}
          disabled={refreshing}
          className="glow-btn mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-5 py-2.5 text-sm font-medium text-slate-50 disabled:opacity-70"
        >
          <i className={cn('fas', refreshing ? 'fa-spinner fa-spin' : 'fa-rotate')} /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="admin-enter relative overflow-hidden rounded-2xl glass p-5 sm:rounded-3xl sm:p-8">
        <div className="admin-float pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              API connected · live database
            </div>
            <h1 className="break-words text-xl font-bold sm:text-3xl">
              {greeting}, <span className="gradient-text">{firstName}</span>
            </h1>
            <p className="mt-1.5 max-w-xl break-words text-sm leading-relaxed text-gray-400">
              Here is how your portfolio is performing. Every change you make here is published
              to the live site immediately.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] text-gray-400">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1">
                <i className="fas fa-calendar-day text-brand-400" /> {today}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1">
                <i className="fas fa-database text-cyan-400" /> {totalContent} content items
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1">
                <i className="fas fa-envelope text-pink-400" /> {stats?.unreadMessages ?? 0} unread
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Avatar
              name={profile?.name ?? 'Portfolio Admin'}
              src={profile?.avatarUrl}
              className="h-14 w-14 flex-shrink-0 rounded-2xl text-lg sm:h-16 sm:w-16 sm:text-xl"
            />
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{profile?.name ?? 'Portfolio Admin'}</div>
              <div className="truncate text-xs text-gray-400">{profile?.role ?? 'Administrator'}</div>
              <div className="mt-2 flex gap-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium transition hover:bg-white/10"
                >
                  <i className="fas fa-arrow-up-right-from-square text-[10px]" /> View site
                </Link>
                <button
                  type="button"
                  onClick={() => void load()}
                  disabled={refreshing}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] font-medium transition hover:bg-white/10 disabled:opacity-60"
                >
                  <i className={cn('fas', refreshing ? 'fa-spinner fa-spin' : 'fa-rotate')} />
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {error ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
          <span>
            <i className="fas fa-triangle-exclamation mr-2" />
            Showing cached data — refresh failed: {error}
          </span>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-lg border border-amber-400/30 px-3 py-1 text-xs font-medium transition hover:bg-amber-500/10"
          >
            Try again
          </button>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Projects"
          value={stats?.projects ?? 0}
          icon="fa-diagram-project"
          gradient="from-brand-500 to-fuchsia-500"
          href="/admin/projects"
          sub="Featured work & case studies"
          badge={`${stats?.featuredProjects ?? 0} featured`}
          delay={80}
        />
        <KpiCard
          label="Blog posts"
          value={stats?.blog ?? 0}
          icon="fa-newspaper"
          gradient="from-cyan-500 to-blue-500"
          href="/admin/blog"
          sub="Articles published to /blog"
          delay={140}
        />
        <KpiCard
          label="Skills"
          value={stats?.skills ?? 0}
          icon="fa-layer-group"
          gradient="from-pink-500 to-rose-500"
          href="/admin/skills"
          sub={`${stats?.skillGroups ?? 0} proficiency groups`}
          delay={200}
        />
        <KpiCard
          label="Unread messages"
          value={stats?.unreadMessages ?? 0}
          icon="fa-envelope-open-text"
          gradient="from-amber-500 to-orange-500"
          href="/admin/messages"
          sub={`${stats?.messages ?? 0} messages received`}
          badge={(stats?.unreadMessages ?? 0) > 0 ? 'Needs reply' : 'Inbox zero'}
          delay={260}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section
          className="admin-enter glass rounded-2xl p-4 sm:p-5"
          style={{ animationDelay: '300ms' }}
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300">
                <i className="fas fa-chart-pie text-sm" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">Content mix</h2>
                <p className="text-[11px] text-gray-500">Everything in the database</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
            <DonutChart
              segments={segments}
              centerLabel="items"
              centerValue={totalContent}
              size={168}
              thickness={15}
            />
            <ul className="grid w-full grid-cols-1 gap-x-4 gap-y-2.5 min-[360px]:grid-cols-2">
              {segments.map((segment) => (
                <li
                  key={segment.label}
                  className="flex min-w-0 items-center justify-between gap-2 text-xs"
                >
                  <span className="flex min-w-0 items-center gap-2 text-gray-400">
                    <span
                      className="h-2 w-2 flex-shrink-0 rounded-full"
                      style={{ backgroundColor: segment.color }}
                    />
                    <span className="truncate">{segment.label}</span>
                  </span>
                  <span className="flex-shrink-0 font-semibold text-gray-300">{segment.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="admin-enter glass rounded-2xl p-4 sm:p-5"
          style={{ animationDelay: '360ms' }}
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                <i className="fas fa-chart-column text-sm" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">Message activity</h2>
                <p className="text-[11px] text-gray-500">Last 7 days</p>
              </div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-gray-400">
              {stats?.messagesByDay.reduce((sum, day) => sum + day.count, 0) ?? 0} new
            </span>
          </div>
          <ActivityChart data={stats?.messagesByDay ?? []} />
          <p className="mt-4 text-[11px] text-gray-500">
            {(stats?.messagesByDay.reduce((sum, day) => sum + day.count, 0) ?? 0) === 0
              ? 'No contact messages in the last week. Share your site to start conversations.'
              : 'Contact form submissions grouped by day. Open the inbox to reply.'}
          </p>
        </section>

        <section
          className="admin-enter glass rounded-2xl p-4 sm:p-5"
          style={{ animationDelay: '420ms' }}
        >
          <div className="mb-5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-500/15 text-pink-300">
                <i className="fas fa-signal text-sm" />
              </span>
              <div>
                <h2 className="text-sm font-semibold">Skills by category</h2>
                <p className="text-[11px] text-gray-500">
                  {stats?.skills ?? 0} skills · {stats?.skillGroups ?? 0} groups
                </p>
              </div>
            </div>
            <Link
              href="/admin/skills"
              className="text-[11px] font-medium text-brand-400 transition hover:text-brand-300"
            >
              Manage
            </Link>
          </div>
          <CategoryBars data={skillSegments} />
        </section>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section
          className="admin-enter glass rounded-2xl p-4 sm:p-5"
          style={{ animationDelay: '460ms' }}
        >
          <div className="mb-5">
            <h2 className="text-sm font-semibold">Profile completeness</h2>
            <p className="text-[11px] text-gray-500">
              {completeness.done} of {completeness.total} steps done
            </p>
          </div>
          <div className="flex flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
            <ProgressRing value={completeness.percent} label="Complete" size={124} />
            <ul className="w-full flex-1 space-y-1">
              {completeness.checks.map((check) => (
                <li key={check.label}>
                  <Link
                    href={check.href}
                    className="group flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-xs transition hover:bg-white/5"
                  >
                    <span
                      className={cn(
                        'flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-[9px]',
                        check.done
                          ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-400'
                          : 'border-white/10 bg-white/5 text-gray-500',
                      )}
                    >
                      <i className={cn('fas', check.done ? 'fa-check' : 'fa-plus')} />
                    </span>
                    <span
                      className={cn(
                        'flex-1 truncate',
                        check.done ? 'text-gray-400' : 'text-gray-300',
                      )}
                    >
                      {check.label}
                    </span>
                    <i className="fas fa-chevron-right text-[9px] text-gray-600 transition group-hover:translate-x-0.5 group-hover:text-brand-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 border-t border-white/10 pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-gray-400">Hero tech orbit</span>
              <Link
                href="/admin/profile"
                className="text-[11px] font-medium text-brand-400 transition hover:text-brand-300"
              >
                Edit
              </Link>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(profile?.heroTech ?? []).slice(0, 6).map((tech, index) => (
                <span
                  key={`${tech.name}-${index}`}
                  className="inline-flex max-w-full items-center gap-1.5 break-words rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-left text-[10px] text-gray-300"
                  title={tech.name}
                >
                  <i className={`${tech.icon} ${tech.color} flex-shrink-0 text-xs`} />
                  <span className="min-w-0 break-words">{tech.name}</span>
                </span>
              ))}
              {(profile?.heroTech?.length ?? 0) === 0 ? (
                <span className="text-[11px] text-gray-500">No hero icons selected yet.</span>
              ) : null}
            </div>
          </div>
        </section>

        <section
          className="admin-enter glass rounded-2xl p-4 sm:p-5 lg:col-span-2"
          style={{ animationDelay: '520ms' }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold">Recent messages</h2>
              <p className="text-[11px] text-gray-500">
                {stats?.unreadMessages ?? 0} unread · newest first
              </p>
            </div>
            <Link
              href="/admin/messages"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-400 transition hover:text-brand-300"
            >
              Open inbox <i className="fas fa-arrow-right text-[9px]" />
            </Link>
          </div>

          {stats && stats.recentMessages.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-400">
              <i className="fas fa-inbox mb-2 block text-2xl text-gray-500" />
              No messages yet. New contact form submissions will appear here.
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {(stats?.recentMessages ?? []).map((message) => (
                <li key={message.id} className="flex items-start gap-3 py-3">
                  <Avatar
                    name={message.name}
                    className="h-9 w-9 rounded-xl text-[11px]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {!message.read ? (
                        <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-400" />
                      ) : null}
                      <span className="truncate text-sm font-medium">{message.subject}</span>
                    </div>
                    <div className="truncate text-[11px] text-gray-400">
                      {message.name} · {message.email}
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 flex-col items-end gap-1">
                    <span className="whitespace-nowrap text-[10px] text-gray-500">
                      {timeAgo(message.createdAt)}
                    </span>
                    {!message.read ? (
                      <span className="rounded-full bg-brand-500/15 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-brand-300">
                        New
                      </span>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((action, index) => (
          <Link
            key={action.href}
            href={action.href}
            className="admin-enter group glass flex items-center gap-3 rounded-2xl p-4 transition duration-300 hover:-translate-y-0.5 hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/10"
            style={{ animationDelay: `${560 + index * 60}ms` }}
          >
            <span
              className={cn(
                'flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-slate-50',
                action.gradient,
              )}
            >
              <i className={`fas ${action.icon} text-sm`} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{action.label}</div>
              <div className="truncate text-[11px] text-gray-500">{action.hint}</div>
            </div>
            <i className="fas fa-chevron-right text-[10px] text-gray-600 transition group-hover:translate-x-0.5 group-hover:text-brand-400" />
          </Link>
        ))}
      </div>

      <p className="px-1 pt-1 text-center text-[11px] text-gray-600">
        <i className="fas fa-circle-info mr-1" />
        Data is served live from SQLite — changes appear on the public site on the next request.
      </p>
    </div>
  );
}
