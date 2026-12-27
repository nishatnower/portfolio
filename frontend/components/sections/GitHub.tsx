import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContributionGraph } from '@/components/cards/ContributionGraph';
import { RepoCard } from '@/components/cards/RepoCard';
import type { GithubStats, Repo } from '@/lib/types';

interface GitHubProps {
  stats: GithubStats;
  repos: Repo[];
}

const LEGEND = [
  'bg-white/5',
  'bg-brand-500/20',
  'bg-brand-500/40',
  'bg-brand-500/70',
  'bg-brand-500',
];

export function GitHub({ stats, repos }: GitHubProps) {
  const statCards = [
    { label: stats.reposLabel ?? 'Repos', value: stats.repos },
    { label: stats.starsLabel ?? 'Stars', value: stats.stars },
    { label: stats.followersLabel ?? 'Followers', value: stats.followers },
  ];

  return (
    <section id="github" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow={stats.sectionEyebrow ?? '08. GITHUB'}
            title={stats.sectionTitle ?? 'My'}
            highlight={stats.sectionHighlight ?? 'Open Source'}
            subtitle={stats.sectionSubtitle ?? 'Contributions and repositories on GitHub'}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="min-w-0">
            <div className="glass card-hover rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 sm:h-16 sm:w-16">
                  <i className="fab fa-github text-2xl text-white sm:text-3xl" />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-bold sm:text-xl">@{stats.handle}</h3>
                  <p className="break-words text-xs text-gray-400 sm:text-sm">{stats.role}</p>
                </div>
              </div>

              <div className="mb-5 grid grid-cols-3 gap-2 sm:mb-6 sm:gap-3">
                {statCards.map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/5 p-2.5 text-center sm:p-3">
                    <div className="text-lg font-bold gradient-text sm:text-2xl">{stat.value}</div>
                    <div className="break-words text-[10px] leading-tight text-gray-400 sm:text-xs">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={stats.profileUrl}
                className="flex w-full items-center justify-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium transition hover:bg-white/10 sm:py-3 sm:text-base"
              >
                <i className="fab fa-github" /> {stats.profileLabel ?? 'View Profile'}
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="min-w-0 lg:col-span-2">
            <div className="glass rounded-2xl p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
                <h3 className="break-words text-lg font-bold sm:text-xl">
                  {stats.activityTitle ?? 'Contribution Activity'}
                </h3>
                <span className="text-xs text-gray-400 sm:text-sm">
                  {stats.contributionsLastYear}
                </span>
              </div>

              <ContributionGraph graph={stats.graph} />

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 text-xs text-gray-400">
                <span>Less</span>
                {LEGEND.map((cls) => (
                  <div key={cls} className={`h-3 w-3 rounded-sm ${cls}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repos.length === 0 ? (
            <div className="glass rounded-2xl p-6 text-center text-sm text-gray-400 md:col-span-2 lg:col-span-3">
              <i className="fab fa-github mb-2 block text-2xl text-brand-400/70" />
              No pinned repositories yet.
            </div>
          ) : (
            repos.map((repo, index) => (
              <Reveal key={repo.name} delay={index * 100}>
                <RepoCard repo={repo} />
              </Reveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
