import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BlogCard } from '@/components/cards/BlogCard';
import type { BlogPost } from '@/lib/types';

export function Blog({ posts }: { posts: BlogPost[] }) {
  return (
    <section id="blog" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-10 sm:mb-16">
          <SectionHeading
            eyebrow="07. BLOG"
            title="Latest"
            highlight="Articles"
            subtitle="Thoughts, tutorials, and insights from my journey"
          />
        </Reveal>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 100} className="min-w-0">
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center sm:mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl glass px-5 py-2.5 text-sm font-medium transition-all hover:gap-3 hover:bg-white/10 sm:px-6 sm:py-3"
          >
            View all articles <i className="fas fa-arrow-right text-xs" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
