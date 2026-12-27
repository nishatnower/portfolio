import type { MetadataRoute } from 'next';
import { getPortfolioData } from '@/lib/api';
import { isoDate, siteUrlFor } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getPortfolioData();
  const base = siteUrlFor(data.profile);
  const now = new Date();

  const blogEntries: MetadataRoute.Sitemap = data.blog.map((post) => ({
    url: `${base}/blog/${encodeURIComponent(post.id)}`,
    lastModified: isoDate(post.date) ?? now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const projectEntries: MetadataRoute.Sitemap = data.projects.map((project) => ({
    url: `${base}/projects/${encodeURIComponent(project.id)}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${base}/blog`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...blogEntries,
    ...projectEntries,
  ];
}
