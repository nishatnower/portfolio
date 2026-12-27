import type { Metadata } from 'next';
import { Background } from '@/components/layout/Background';
import { BlogHeader } from '@/components/blog/BlogHeader';
import { BlogCard } from '@/components/cards/BlogCard';
import { Pagination } from '@/components/ui/Pagination';
import { Reveal } from '@/components/ui/Reveal';
import { JsonLd } from '@/components/seo/JsonLd';
import { getBlogPage, getProfile } from '@/lib/api';
import { buildMetadata, jsonLdBreadcrumbs } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const PAGE_SIZE = 9;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return buildMetadata({
    profile,
    title: 'Articles',
    description:
      'Thoughts, tutorials, and insights on software engineering, cloud, and product.',
    path: '/blog',
    keywords: [
      'articles',
      'blog',
      'software engineering',
      'web development',
      'cloud',
      'tutorials',
    ],
  });
}

interface BlogIndexProps {
  searchParams: { page?: string };
}

function parsePage(value: string | undefined): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const page = parsePage(searchParams.page);
  const [profile, { posts, meta }] = await Promise.all([
    getProfile(),
    getBlogPage(page, PAGE_SIZE),
  ]);

  return (
    <>
      <Background />
      <BlogHeader name={profile.name} backHref="/" backLabel="Portfolio" />
      <JsonLd
        data={jsonLdBreadcrumbs(
          [
            { name: 'Home', path: '/' },
            { name: 'Articles', path: '/blog' },
          ],
          profile,
        )}
      />

      <main className="relative px-4 pb-20 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-10 text-center sm:mb-14">
            <span className="mb-3 inline-block font-mono text-xs text-brand-400 sm:text-sm">
              THE BLOG
            </span>
            <h1 className="mb-4 break-words text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              All <span className="gradient-text">Articles</span>
            </h1>
            <p className="mx-auto max-w-2xl text-sm text-gray-400 sm:text-base">
              Deep dives, practical tutorials, and lessons learned while building for the web.
            </p>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-gray-400">
              <i className="fas fa-newspaper text-brand-400" />
              {meta.total} {meta.total === 1 ? 'article' : 'articles'}
            </span>
          </Reveal>

          {posts.length > 0 ? (
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <Reveal key={post.id} delay={index * 80} className="min-w-0">
                  <BlogCard post={post} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="glass rounded-2xl px-4 py-12 text-center sm:px-6 sm:py-16">
              <i className="fas fa-pen-nib mb-4 text-4xl text-brand-400" />
              <h2 className="mb-2 text-xl font-bold">No articles yet</h2>
              <p className="text-sm text-gray-400">New writing is on the way. Check back soon.</p>
            </div>
          )}

          <Pagination meta={meta} basePath="/blog" className="mt-10 sm:mt-14" />
        </div>
      </main>
    </>
  );
}
