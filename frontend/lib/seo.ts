import type { Metadata } from 'next';
import type { BlogPost, Profile, Project } from './types';

const DEFAULT_SITE_URL = 'http://localhost:3000';

function clean(value: string | null | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

export function truncate(value: string | null | undefined, max: number): string {
  const text = clean(value);
  if (text.length <= max) return text;
  return `${text.slice(0, Math.max(0, max - 1)).trimEnd()}…`;
}

function normalizeUrl(value: string | null | undefined): string | null {
  const raw = clean(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url.toString().replace(/\/+$/, '');
  } catch {
    return null;
  }
}

export function envSiteUrl(): string {
  const explicit = normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL);
  if (explicit) return explicit;

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProduction) {
    const normalized = normalizeUrl(
      /^https?:\/\//i.test(vercelProduction) ? vercelProduction : `https://${vercelProduction}`,
    );
    if (normalized) return normalized;
  }

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) {
    const normalized = normalizeUrl(/^https?:\/\//i.test(vercel) ? vercel : `https://${vercel}`);
    if (normalized) return normalized;
  }

  return DEFAULT_SITE_URL;
}

export function siteUrlFor(profile?: Profile | null): string {
  return normalizeUrl(profile?.siteUrl) ?? envSiteUrl();
}

export function absoluteUrl(value: string | null | undefined, siteUrl: string): string {
  const raw = clean(value);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith('//')) return `https:${raw}`;
  const base = siteUrl.replace(/\/+$/, '');
  return `${base}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

export function absoluteAssetUrl(value: string | null | undefined, siteUrl: string): string {
  const raw = (value ?? '').trim();
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith('//')) return `https:${raw}`;
  if (raw.startsWith('data:') || raw.startsWith('blob:')) return raw;
  return absoluteUrl(raw.startsWith('/') ? raw : `/${raw}`, siteUrl);
}

export function profileTitle(profile: Profile): string {
  const name = clean(profile.name) || 'Portfolio';
  const role = clean(profile.role);
  const custom = clean(profile.seoTitle);
  return custom || (role ? `${name} — ${role}` : name);
}

export function profileDescription(profile: Profile): string {
  const custom = clean(profile.seoDescription);
  if (custom) return custom;
  const bio = truncate(profile.bio, 160);
  if (bio) return bio;
  const name = clean(profile.name) || 'Portfolio';
  const role = clean(profile.role);
  return role ? `${name} — ${role}.` : `${name} portfolio.`;
}

export function profileKeywords(profile: Profile): string[] {
  const custom = (profile.seoKeywords ?? '')
    .split(',')
    .map((entry) => clean(entry))
    .filter(Boolean);
  if (custom.length > 0) return custom;

  const tech = (profile.heroTech ?? []).map((item) => clean(item.name)).filter(Boolean);
  const name = clean(profile.name);
  const role = clean(profile.role);
  return Array.from(
    new Set(
      [
        name,
        role,
        name ? `${name} portfolio` : '',
        name ? `${name} developer` : '',
        ...tech,
        clean(profile.location),
        'portfolio',
        'software engineer',
      ].filter(Boolean),
    ),
  );
}

export function generatedOgUrl(
  input: { title?: string; subtitle?: string; name?: string; role?: string },
  siteUrl: string,
): string {
  const params = new URLSearchParams();
  if (input.title) params.set('title', input.title);
  if (input.subtitle) params.set('subtitle', input.subtitle);
  if (input.name) params.set('name', input.name);
  if (input.role) params.set('role', input.role);
  const query = params.toString();
  return `${siteUrl.replace(/\/+$/, '')}/og${query ? `?${query}` : ''}`;
}

export function socialImageUrl(
  profile: Profile,
  siteUrl: string,
  override?: string | null,
): string {
  return (
    absoluteAssetUrl(override, siteUrl) ||
    absoluteAssetUrl(profile.ogImage, siteUrl) ||
    generatedOgUrl(
      {
        title: profileTitle(profile),
        subtitle: profileDescription(profile),
        name: profile.name,
        role: profile.role,
      },
      siteUrl,
    )
  );
}

export function isoDate(value: string | null | undefined): string | undefined {
  const raw = clean(value);
  if (!raw) return undefined;
  const parsed = new Date(raw);
  return Number.isFinite(parsed.getTime()) ? parsed.toISOString() : undefined;
}

export interface PageMetadataInput {
  profile: Profile;
  title: string;
  description: string;
  path: string;
  image?: string | null;
  imageAlt?: string;
  type?: 'website' | 'article';
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  section?: string;
  tags?: string[];
  titleAbsolute?: boolean;
  noIndex?: boolean;
}

export function buildMetadata(input: PageMetadataInput): Metadata {
  const {
    profile,
    title,
    path,
    image,
    imageAlt,
    type = 'website',
    keywords,
    publishedTime,
    modifiedTime,
    authors,
    section,
    tags,
    titleAbsolute = false,
    noIndex = false,
  } = input;

  const siteUrl = siteUrlFor(profile);
  const siteName = clean(profile.name) || 'Portfolio';
  const description = truncate(input.description || profileDescription(profile), 320);
  const canonical = absoluteUrl(path || '/', siteUrl);
  const socialImage = socialImageUrl(profile, siteUrl, image);
  const resolvedImageAlt = imageAlt || title;
  const resolvedKeywords =
    keywords && keywords.length > 0 ? keywords : profileKeywords(profile);
  const resolvedAuthors = authors && authors.length > 0 ? authors : [siteName];

  const openGraph: NonNullable<Metadata['openGraph']> =
    type === 'article'
      ? {
          type: 'article',
          siteName,
          title,
          description,
          url: canonical,
          images: [{ url: socialImage, width: 1200, height: 630, alt: resolvedImageAlt }],
          publishedTime,
          modifiedTime: modifiedTime ?? publishedTime,
          authors: resolvedAuthors,
          section,
          tags,
        }
      : {
          type: 'website',
          siteName,
          title,
          description,
          url: canonical,
          images: [{ url: socialImage, width: 1200, height: 630, alt: resolvedImageAlt }],
        };

  return {
    title: titleAbsolute ? { absolute: title } : title,
    description,
    keywords: resolvedKeywords,
    authors: resolvedAuthors.map((name) => ({ name })),
    creator: siteName,
    publisher: siteName,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  };
}

function isPublicHttpUrl(value: string | null | undefined): value is string {
  const raw = clean(value);
  return Boolean(raw) && raw !== '#' && /^https?:\/\//i.test(raw);
}

export function jsonLdPerson(profile: Profile): Record<string, unknown> {
  const siteUrl = siteUrlFor(profile);
  const name = clean(profile.name) || 'Portfolio';
  const image =
    absoluteAssetUrl(profile.avatarUrl, siteUrl) ||
    absoluteAssetUrl(profile.ogImage, siteUrl) ||
    undefined;
  const sameAs = Array.from(
    new Set(
      (profile.social ?? [])
        .map((link) => clean(link.url))
        .filter((url): url is string => isPublicHttpUrl(url)),
    ),
  );
  const email = clean(profile.email);
  const location = clean(profile.location);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name,
    url: `${siteUrl}/`,
    image,
    jobTitle: clean(profile.role) || undefined,
    description: profileDescription(profile),
    email: email ? `mailto:${email}` : undefined,
    address: location
      ? { '@type': 'PostalAddress', addressLocality: location }
      : undefined,
    knowsAbout: (profile.heroTech ?? []).map((item) => clean(item.name)).filter(Boolean),
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };
}

export function jsonLdWebsite(profile: Profile): Record<string, unknown> {
  const siteUrl = siteUrlFor(profile);
  const name = clean(profile.name) || 'Portfolio';
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name,
    url: `${siteUrl}/`,
    description: profileDescription(profile),
    image: socialImageUrl(profile, siteUrl),
    inLanguage: 'en',
    publisher: { '@id': `${siteUrl}/#person` },
  };
}

export function jsonLdProfilePage(profile: Profile): Record<string, unknown> {
  const siteUrl = siteUrlFor(profile);
  const name = clean(profile.name) || 'Portfolio';
  const url = `${siteUrl}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${url}#webpage`,
    url,
    name: profileTitle(profile),
    description: profileDescription(profile),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: socialImageUrl(profile, siteUrl),
    },
    image: socialImageUrl(profile, siteUrl),
    inLanguage: 'en',
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#person` },
    mainEntity: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name,
      url,
      jobTitle: clean(profile.role) || undefined,
    },
  };
}

export function jsonLdBreadcrumbs(
  items: Array<{ name: string; path: string }>,
  profile: Profile,
): Record<string, unknown> {
  const siteUrl = siteUrlFor(profile);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, siteUrl),
    })),
  };
}

export function jsonLdBlogPosting(
  post: BlogPost,
  profile: Profile,
): Record<string, unknown> {
  const siteUrl = siteUrlFor(profile);
  const authorName = clean(post.author) || clean(profile.name) || 'Portfolio';
  const url = absoluteUrl(`/blog/${encodeURIComponent(post.id)}`, siteUrl);
  const image = socialImageUrl(profile, siteUrl, post.imageUrl);
  const date = isoDate(post.date);
  const publisherImage =
    absoluteAssetUrl(profile.avatarUrl, siteUrl) ||
    absoluteAssetUrl(profile.ogImage, siteUrl) ||
    undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [image],
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    datePublished: date,
    dateModified: date,
    inLanguage: 'en',
    articleSection: post.category || undefined,
    keywords: post.tags?.length ? post.tags.join(', ') : undefined,
    author:
      authorName === clean(profile.name)
        ? {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            name: authorName,
            url: `${siteUrl}/`,
          }
        : { '@type': 'Person', name: authorName },
    publisher: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: clean(profile.name) || 'Portfolio',
      image: publisherImage,
    },
  };
}

export function jsonLdProject(project: Project, profile: Profile): Record<string, unknown> {
  const siteUrl = siteUrlFor(profile);
  const url = absoluteUrl(`/projects/${encodeURIComponent(project.id)}`, siteUrl);
  const image = absoluteAssetUrl(project.imageUrl, siteUrl) || undefined;
  const github = clean(project.github);
  const demo = clean(project.demo);

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#project`,
    name: project.title,
    description: project.description,
    url,
    image: image ? [image] : undefined,
    keywords: project.tags?.length ? project.tags.join(', ') : undefined,
    genre: project.category || undefined,
    creator: {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: clean(profile.name) || 'Portfolio',
    },
    codeRepository: isPublicHttpUrl(github) ? github : undefined,
    sameAs: isPublicHttpUrl(demo) ? [demo] : undefined,
  };
}
