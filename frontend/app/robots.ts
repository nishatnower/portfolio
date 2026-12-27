import type { MetadataRoute } from 'next';
import { getProfile } from '@/lib/api';
import { siteUrlFor } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const profile = await getProfile();
  const base = siteUrlFor(profile);

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/api/'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
