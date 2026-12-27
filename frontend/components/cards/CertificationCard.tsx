import { assetUrl } from '@/lib/assets';
import { cn } from '@/lib/utils';
import type { Certification } from '@/lib/types';

export function CertificationCard({ certification }: { certification: Certification }) {
  const hasCredential =
    Boolean(certification.credentialUrl) && certification.credentialUrl !== '#';

  return (
    <article className="glass card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
      <div
        className={cn(
          'relative aspect-[16/10] overflow-hidden bg-gradient-to-br',
          certification.gradient,
        )}
      >
        {certification.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetUrl(certification.imageUrl)}
            alt={`${certification.title} certificate`}
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/80">
            <i className={cn(certification.icon, 'text-4xl text-white/35 sm:text-6xl')} />
            <span className="max-w-[calc(100%-2rem)] rounded-full border border-white/20 bg-white/10 px-3 py-1 text-center text-[10px] font-medium uppercase tracking-wider backdrop-blur sm:text-[11px]">
              Verified credential
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
        <span className="glass absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 truncate rounded-full px-2.5 py-1 text-[10px] sm:left-4 sm:top-4 sm:px-3 sm:text-xs">
          <i className="fas fa-circle-check flex-shrink-0 text-brand-400" /> <span className="truncate">{certification.date}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <p className="mb-2 break-words text-xs font-medium uppercase tracking-wider text-brand-400">
          {certification.issuer}
        </p>
        <h3 className="mb-3 break-words text-lg font-bold leading-snug transition group-hover:text-brand-400 sm:text-xl">
          {certification.title}
        </h3>
        <p className="mb-4 flex-1 break-words text-sm leading-relaxed text-gray-400">
          {certification.description}
        </p>

        {certification.skills && certification.skills.length > 0 ? (
          <div className="mb-5 flex flex-wrap gap-2">
            {certification.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="max-w-full break-words rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-gray-400"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
          {hasCredential ? (
            <a
              href={certification.credentialUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 break-words text-xs font-medium text-brand-400 transition-all hover:gap-3 sm:text-sm"
            >
              View credential <i className="fas fa-arrow-up-right-from-square flex-shrink-0 text-xs" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 break-words text-xs text-gray-500 sm:text-sm">
              <i className="fas fa-certificate flex-shrink-0 text-xs" /> Credential verified
            </span>
          )}
          <i className={cn(certification.icon, 'text-lg text-gray-500')} aria-hidden="true" />
        </div>
      </div>
    </article>
  );
}
