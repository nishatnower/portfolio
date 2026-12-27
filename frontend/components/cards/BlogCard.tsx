import Link from 'next/link';
import { assetUrl } from '@/lib/assets';
import { cn } from '@/lib/utils';
import type { BlogPost } from '@/lib/types';

export function BlogCard({ post }: { post: BlogPost }) {
  const href = `/blog/${encodeURIComponent(post.id)}`;

  return (
    <Link
      href={href}
      className="glass card-hover group block overflow-hidden rounded-2xl"
      aria-label={`Read article: ${post.title}`}
    >
      <div className={cn('relative aspect-video overflow-hidden bg-gradient-to-br', post.gradient)}>
        {post.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetUrl(post.imageUrl)}
            alt={`${post.title} cover image`}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <i
              className={cn(
                post.icon,
                'text-8xl text-white/30 transition-transform duration-500 group-hover:scale-110',
              )}
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
        <div className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs">
          <i className={cn(post.categoryIcon, post.categoryAccent, 'mr-1')} /> {post.category}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
          <span>
            <i className="far fa-calendar mr-1" /> {post.date}
          </span>
          <span>
            <i className="far fa-clock mr-1" /> {post.readTime}
          </span>
        </div>
        <h3 className="mb-2 break-words text-lg font-bold transition group-hover:text-brand-400 sm:text-xl">
          {post.title}
        </h3>
        <p className="mb-4 break-words text-sm leading-relaxed text-gray-400">{post.excerpt}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="max-w-full break-words rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-gray-400"
            >
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 text-xs font-bold">
              A
            </div>
            <span className="truncate text-sm">{post.author}</span>
          </div>
          <span className="flex flex-shrink-0 items-center gap-1 text-sm font-medium text-brand-400 transition-all group-hover:gap-2">
            Read <i className="fas fa-arrow-right text-xs" />
          </span>
        </div>
      </div>
    </Link>
  );
}
