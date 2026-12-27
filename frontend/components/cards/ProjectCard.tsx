import Link from 'next/link';
import { TagChip } from '@/components/ui/TagChip';
import { assetUrl } from '@/lib/assets';
import type { Project } from '@/lib/types';

export function ProjectCard({ project }: { project: Project }) {
  const detailsHref = `/projects/${encodeURIComponent(project.id)}`;

  return (
    <article className="glass card-hover group overflow-hidden rounded-2xl">
      <div className={`relative aspect-video overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        {project.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetUrl(project.imageUrl)}
            alt={`${project.title} preview`}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <i
              className={`fas ${project.icon} text-8xl text-white/30 transition-transform duration-500 group-hover:scale-110`}
            />
          </div>
        )}
        {project.featured ? (
          <div className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-3 py-1 text-xs font-bold text-slate-900">
            <i className="fas fa-star mr-1" /> Featured
          </div>
        ) : null}
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:bg-black/40 [@media(hover:none)]:opacity-100">
          <a
            href={project.github}
            aria-label={`${project.title} source code`}
            className="flex h-11 w-11 items-center justify-center rounded-full glass transition hover:scale-110"
          >
            <i className="fab fa-github" />
          </a>
          <a
            href={project.demo}
            aria-label={`${project.title} live demo`}
            className="flex h-11 w-11 items-center justify-center rounded-full glass transition hover:scale-110"
          >
            <i className="fas fa-external-link-alt" />
          </a>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="mb-2 break-words text-lg font-bold transition group-hover:text-brand-400 sm:text-xl">
          <Link href={detailsHref} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mb-4 break-words text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TagChip key={tag}>{tag}</TagChip>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <Link
            href={detailsHref}
            aria-label={`View details for ${project.title}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-400 transition-all hover:gap-3"
          >
            View details <i className="fas fa-arrow-right text-xs" />
          </Link>
          <span className="text-[11px] uppercase tracking-wider text-gray-500">
            {project.category}
          </span>
        </div>
      </div>
    </article>
  );
}
