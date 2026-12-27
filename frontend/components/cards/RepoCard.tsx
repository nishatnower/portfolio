import { cn } from '@/lib/utils';
import type { Repo } from '@/lib/types';

export function RepoCard({ repo }: { repo: Repo }) {
  return (
    <a href={repo.url} className="glass card-hover group block min-w-0 rounded-2xl p-5">
      <div className="mb-3 flex items-start justify-between gap-2">
        <i className="fas fa-book flex-shrink-0 text-brand-400" />
        <span className="text-xs text-gray-400">{repo.visibility}</span>
      </div>
      <h4 className="mb-2 break-words font-bold transition group-hover:text-brand-400">
        {repo.name}
      </h4>
      <p className="mb-4 break-words text-sm leading-relaxed text-gray-400">
        {repo.description}
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
        <span className="flex min-w-0 items-center gap-1">
          <span className={cn('h-3 w-3 flex-shrink-0 rounded-full', repo.languageColor)} />{' '}
          <span className="truncate">{repo.language}</span>
        </span>
        <span className="flex items-center gap-1">
          <i className="fas fa-star text-yellow-400" /> {repo.stars}
        </span>
        <span className="flex items-center gap-1">
          <i className="fas fa-code-branch text-gray-400" /> {repo.forks}
        </span>
      </div>
    </a>
  );
}
