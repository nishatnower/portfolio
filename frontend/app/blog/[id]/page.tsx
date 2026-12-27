import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Background } from '@/components/layout/Background';
import { BlogHeader } from '@/components/blog/BlogHeader';
import { BlogContent } from '@/components/blog/BlogContent';
import { ReadingProgress } from '@/components/blog/ReadingProgress';
import { BlogCard } from '@/components/cards/BlogCard';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { getBlogPost, getBlogPosts, getProfile } from '@/lib/api';
import { initialOf } from '@/components/ui/BrandName';
import { assetUrl } from '@/lib/assets';
import {
  buildMetadata,
  isoDate,
  jsonLdBreadcrumbs,
  jsonLdBlogPosting,
} from '@/lib/seo';
import { cn } from '@/lib/utils';

export const dynamic = 'force-dynamic';

interface BlogDetailProps {
  params: { id: string };
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const [post, profile] = await Promise.all([getBlogPost(params.id), getProfile()]);

  if (!post) {
    return {
      title: 'Article not found',
      robots: { index: false, follow: false },
    };
  }

  const published = isoDate(post.date);
  return buildMetadata({
    profile,
    title: post.title,
    description: post.excerpt || `${post.title} — article by ${post.author || profile.name}`,
    path: `/blog/${encodeURIComponent(post.id)}`,
    image: post.imageUrl,
    imageAlt: post.title,
    type: 'article',
    keywords: [...(post.tags ?? []), post.category].filter(Boolean),
    publishedTime: published,
    modifiedTime: published,
    authors: [post.author || profile.name],
    section: post.category,
    tags: post.tags,
  });
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const post = await getBlogPost(params.id);

  if (!post) {
    notFound();
  }

  const [allPosts, profile] = await Promise.all([getBlogPosts(), getProfile()]);
  const related = allPosts.filter((entry) => entry.id !== post.id).slice(0, 2);
  const authorName = post.author || profile.name;

  return (
    <>
      <ReadingProgress />
      <Background />
      <BlogHeader name={profile.name} />
      <JsonLd
        data={[
          jsonLdBlogPosting(post, profile),
          jsonLdBreadcrumbs(
            [
              { name: 'Home', path: '/' },
              { name: 'Articles', path: '/blog' },
              { name: post.title, path: `/blog/${encodeURIComponent(post.id)}` },
            ],
            profile,
          ),
        ]}
      />

      <main className="relative px-4 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <Reveal>
            <Link
              href="/blog"
              className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-brand-400 sm:mb-8"
            >
              <i className="fas fa-arrow-left text-xs" /> Back to all articles
            </Link>

            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <span className="inline-flex items-center rounded-full glass px-3 py-1 text-xs">
                <i className={cn(post.categoryIcon, post.categoryAccent, 'mr-1')} /> {post.category}
              </span>
              <span className="text-gray-400">
                <i className="far fa-calendar mr-1" /> {post.date}
              </span>
              <span className="text-gray-400">
                <i className="far fa-clock mr-1" /> {post.readTime}
              </span>
            </div>

            <h1 className="mb-4 break-words text-2xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mb-6 break-words text-base leading-relaxed text-gray-400 sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyan-500 font-bold">
                  {initialOf(authorName)}
                </div>
                <div className="min-w-0">
                  <div className="truncate font-medium">{authorName}</div>
                  <div className="truncate text-xs text-gray-400">{profile.role}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-gray-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={cn(
                'relative mb-10 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br',
                post.gradient,
              )}
            >
              {post.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={assetUrl(post.imageUrl)}
                  alt={`${post.title} cover image`}
                  width={1200}
                  height={675}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              ) : (
                <i className={cn(post.icon, 'text-6xl text-white/20 sm:text-[10rem]')} />
              )}
            </div>
          </Reveal>

          <BlogContent blocks={post.content} html={post.contentHtml} />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Link
              href="/#contact"
              className="flex items-center gap-2 text-sm font-medium text-brand-400 transition-all hover:gap-3"
            >
              Let&apos;s work together <i className="fas fa-arrow-right text-xs" />
            </Link>
          </div>
        </article>

        {related.length > 0 ? (
          <section className="mx-auto mt-14 max-w-4xl sm:mt-20">
            <h2 className="mb-6 text-xl font-bold sm:text-2xl">
              More <span className="gradient-text">articles</span>
            </h2>
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
              {related.map((entry, index) => (
                <Reveal key={entry.id} delay={index * 100} className="min-w-0">
                  <BlogCard post={entry} />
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
