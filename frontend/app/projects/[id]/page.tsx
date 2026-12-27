import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Background } from '@/components/layout/Background';
import { BlogHeader } from '@/components/blog/BlogHeader';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { TagChip } from '@/components/ui/TagChip';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { getProfile, getProject, getProjects } from '@/lib/api';
import { buildMetadata, jsonLdBreadcrumbs, jsonLdProject } from '@/lib/seo';
import { assetUrl } from '@/lib/assets';
import { cn } from '@/lib/utils';

export const dynamic = 'force-dynamic';

interface ProjectDetailProps {
  params: { id: string };
}

const CATEGORY_LABELS: Record<string, string> = {
  web: 'Web App',
  mobile: 'Mobile App',
  ai: 'AI / ML',
  saas: 'SaaS',
};

function externalLink(value: string | undefined): string | null {
  const url = (value ?? '').trim();
  if (!url || url === '#' || !/^https?:\/\//i.test(url)) return null;
  return url;
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const [project, profile] = await Promise.all([getProject(params.id), getProfile()]);

  if (!project) {
    return {
      title: 'Project not found',
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    profile,
    title: project.title,
    description:
      project.description ||
      `${project.title} — a ${CATEGORY_LABELS[project.category] ?? project.category} project by ${profile.name}.`,
    path: `/projects/${encodeURIComponent(project.id)}`,
    image: project.imageUrl,
    imageAlt: project.title,
    keywords: [...(project.tags ?? []), project.category, project.title].filter(Boolean),
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const [project, profile] = await Promise.all([getProject(params.id), getProfile()]);

  if (!project) {
    notFound();
  }

  const allProjects = await getProjects();
  const related = allProjects
    .filter((entry) => entry.id !== project.id)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  const github = externalLink(project.github);
  const demo = externalLink(project.demo);
  const categoryLabel = CATEGORY_LABELS[project.category] ?? project.category;

  return (
    <>
      <Background />
      <BlogHeader name={profile.name} backHref="/#projects" backLabel="Projects" />
      <JsonLd
        data={[
          jsonLdProject(project, profile),
          jsonLdBreadcrumbs(
            [
              { name: 'Home', path: '/' },
              { name: 'Projects', path: '/#projects' },
              { name: project.title, path: `/projects/${encodeURIComponent(project.id)}` },
            ],
            profile,
          ),
        ]}
      />

      <main className="relative px-4 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <article className="mx-auto max-w-4xl">
          <Link
            href="/#projects"
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-brand-400 sm:mb-8"
          >
            <i className="fas fa-arrow-left text-xs" /> Back to all projects
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs">
              <i className="fas fa-layer-group text-brand-400" /> {categoryLabel}
            </span>
            {project.featured ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-3 py-1 text-xs font-bold text-slate-900">
                <i className="fas fa-star" /> Featured
              </span>
            ) : null}
          </div>

          <h1 className="mb-4 break-words text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mb-8 max-w-3xl break-words text-base leading-relaxed text-gray-400 sm:text-lg">
            {project.description}
          </p>

          <div
            className={cn(
              'relative mb-10 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br',
              project.gradient,
            )}
          >
            {project.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={assetUrl(project.imageUrl)}
                alt={`${project.title} project screenshot`}
                width={1200}
                height={675}
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : (
              <i className={cn('fas', project.icon, 'text-7xl text-white/25 sm:text-[9rem]')} />
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,280px)]">
            <section className="glass rounded-2xl p-5 sm:p-6">
              <h2 className="mb-3 text-xl font-bold">
                About this <span className="gradient-text">project</span>
              </h2>
              <p className="mb-5 break-words leading-relaxed text-gray-400">
                {project.description}
              </p>
              {project.tags.length > 0 ? (
                <div>
                  <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <TagChip key={tag}>{tag}</TagChip>
                    ))}
                  </div>
                </div>
              ) : null}
            </section>

            <aside className="glass h-fit rounded-2xl p-5 sm:p-6">
              <h2 className="mb-4 text-lg font-bold">Project details</h2>
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <dt className="text-gray-400">Category</dt>
                  <dd className="font-medium">{categoryLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <dt className="text-gray-400">Type</dt>
                  <dd className="font-medium">{project.featured ? 'Featured work' : 'Selected work'}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-gray-400">Stack</dt>
                  <dd className="text-right font-medium">{project.tags.length} technologies</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-col gap-2">
                {demo ? (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-shine glow-btn inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white"
                  >
                    View live demo <i className="fas fa-external-link-alt text-xs" />
                  </a>
                ) : null}
                {github ? (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium transition hover:bg-white/10"
                  >
                    <i className="fab fa-github" /> Source code
                  </a>
                ) : null}
                {!demo && !github ? (
                  <span className="rounded-xl glass px-4 py-2.5 text-center text-xs text-gray-400">
                    Links coming soon
                  </span>
                ) : null}
              </div>
            </aside>
          </div>
        </article>

        {related.length > 0 ? (
          <section className="mx-auto mt-14 max-w-6xl sm:mt-20">
            <h2 className="mb-6 text-xl font-bold sm:text-2xl">
              More <span className="gradient-text">projects</span>
            </h2>
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((entry, index) => (
                <Reveal key={entry.id} delay={index * 100} className="min-w-0">
                  <ProjectCard project={entry} />
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mx-auto mt-10 max-w-3xl text-center sm:mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-sm font-medium transition hover:bg-white/10 sm:px-6 sm:py-3 sm:text-base"
          >
            <i className="fas fa-house" /> Back to portfolio
          </Link>
        </div>
      </main>
    </>
  );
}
