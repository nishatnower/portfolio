import sanitizeHtml from 'sanitize-html';
import { z } from 'zod';

const requiredText = z.string().trim().min(1, 'Required');

const contentBlockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('paragraph'), text: z.string() }),
  z.object({
    type: z.literal('heading'),
    level: z.union([z.literal(2), z.literal(3)]),
    text: z.string(),
  }),
  z.object({ type: z.literal('list'), ordered: z.boolean().optional(), items: z.array(z.string()) }),
  z.object({ type: z.literal('code'), language: z.string(), code: z.string() }),
  z.object({ type: z.literal('quote'), text: z.string(), cite: z.string().optional() }),
  z.object({
    type: z.literal('image'),
    src: z.string().trim().min(1, 'Image is required').max(2000),
    alt: z.string().max(300).optional(),
    caption: z.string().max(500).optional(),
  }),
]);

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const accountSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(120, 'Name must be 120 characters or fewer'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Enter a valid email address')
    .max(254, 'Email must be 254 characters or fewer'),
  currentPassword: z.string().min(1, 'Current password is required'),
});

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z
      .string()
      .min(8, 'New password must be at least 8 characters')
      .max(128, 'New password must be 128 characters or fewer'),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: 'New password must be different from the current password',
    path: ['newPassword'],
  });

export const profileSchema = z.object({
  name: requiredText,
  handle: requiredText,
  role: requiredText,
  tagline: z.string(),
  bio: z.string(),
  email: z.string().trim().email(),
  phone: z.string(),
  location: z.string(),
  yearsExperience: z.number().int().min(0).max(80),
  available: z.boolean(),
  resumeUrl: z.string(),
  avatarUrl: z.string().max(600).optional().default(''),
  siteUrl: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default('')
    .refine(
      (value) => value === '' || /^https?:\/\/[^\s]+$/i.test(value),
      'Enter a full URL starting with http:// or https://',
    ),
  seoTitle: z.string().trim().max(120).optional().default(''),
  seoDescription: z.string().trim().max(320).optional().default(''),
  seoKeywords: z.string().trim().max(300).optional().default(''),
  ogImage: z.string().trim().max(600).optional().default(''),
  heroTech: z
    .array(
      z.object({
        name: requiredText.max(40),
        icon: requiredText.max(120),
        color: requiredText.max(80),
      }),
    )
    .min(1, 'Add at least one technology')
    .max(6, 'Keep the hero stack to 6 technologies or fewer'),
  social: z.array(z.object({ label: requiredText, icon: z.string(), url: z.string() })),
  roles: z.array(z.string()),
  stats: z.array(
    z.object({ label: requiredText, value: z.number(), suffix: z.string().optional() }),
  ),
  highlights: z.array(z.object({ label: requiredText, value: z.string(), icon: z.string() })),
});

export const githubSchema = z.object({
  handle: requiredText,
  role: z.string(),
  repos: z.string(),
  stars: z.string(),
  followers: z.string(),
  contributions: z.string(),
  profileUrl: z.string(),
  contributionsLastYear: z.string(),
  graph: z.array(z.number().int().min(0).max(4)),
  sectionEyebrow: z.string().trim().max(60).default('08. GITHUB'),
  sectionTitle: z.string().trim().max(120).default('My'),
  sectionHighlight: z.string().trim().max(120).default('Open Source'),
  sectionSubtitle: z.string().trim().max(300).default('Contributions and repositories on GitHub'),
  activityTitle: z.string().trim().max(120).default('Contribution Activity'),
  profileLabel: z.string().trim().max(60).default('View Profile'),
  reposLabel: z.string().trim().max(40).default('Repos'),
  starsLabel: z.string().trim().max(40).default('Stars'),
  followersLabel: z.string().trim().max(40).default('Followers'),
});

export const skillSchema = z.object({
  name: requiredText,
  icon: z.string(),
  color: z.string(),
  level: z.number().int().min(0).max(100),
  category: z.enum(['frontend', 'backend', 'database', 'devops', 'tools']),
});

export const skillGroupSchema = z.object({
  id: requiredText,
  title: requiredText,
  icon: z.string(),
  accent: z.string(),
  items: z.array(z.object({ name: requiredText, level: z.number().int().min(0).max(100) })),
});

export const projectSchema = z.object({
  id: requiredText,
  title: requiredText,
  description: z.string(),
  category: z.enum(['web', 'mobile', 'ai', 'saas']),
  tags: z.array(z.string()),
  gradient: z.string(),
  icon: z.string(),
  imageUrl: z.string().trim().max(600).optional().default(''),
  featured: z.boolean(),
  github: z.string(),
  demo: z.string(),
});

export const experienceSchema = z.object({
  id: requiredText,
  period: z.string(),
  role: requiredText,
  company: requiredText,
  companyAccent: z.string(),
  icon: z.string(),
  gradient: z.string(),
  type: z.string(),
  mode: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
});

export const educationSchema = z.object({
  id: requiredText,
  period: z.string(),
  title: requiredText,
  institution: z.string(),
  icon: z.string(),
  accent: z.string(),
  gradient: z.string(),
  description: z.string(),
  footerLabel: z.string(),
  footerValue: z.string(),
  footerIcon: z.string().optional(),
});

const cleanRichHtml = (value: string): string =>
  sanitizeHtml(value, {
    allowedTags: [
      'p',
      'br',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'strike',
      'h1',
      'h2',
      'h3',
      'h4',
      'ul',
      'ol',
      'li',
      'blockquote',
      'pre',
      'code',
      'a',
      'img',
      'figure',
      'figcaption',
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
      pre: ['class'],
      code: ['class'],
    },
    allowedClasses: {
      pre: ['ql-syntax'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowedSchemesByTag: {
      img: ['http', 'https'],
    },
    transformTags: {
      a: sanitizeHtml.simpleTransform('a', {
        rel: 'noopener noreferrer',
        target: '_blank',
      }),
    },
  });

const richTextHasContent = (html: string): boolean => {
  const text = sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > 0 || /<(?:img|pre|blockquote|ul|ol)\b/i.test(html);
};

export const certificationSchema = z.object({
  id: requiredText,
  title: requiredText,
  issuer: requiredText,
  date: z.string(),
  description: z.string(),
  imageUrl: z.string().trim().max(600).optional().default(''),
  credentialUrl: z.string().trim().max(1000).optional().default(''),
  credentialId: z.string().trim().max(200).optional().default(''),
  skills: z.array(z.string()).optional().default([]),
  icon: z.string(),
  gradient: z.string(),
});

export const blogSchema = z
  .object({
    id: requiredText,
    title: requiredText,
    excerpt: z.string(),
    category: z.string(),
    categoryIcon: z.string(),
    categoryAccent: z.string(),
    date: z.string(),
    readTime: z.string(),
    gradient: z.string(),
    icon: z.string(),
    author: z.string(),
    url: z.string(),
    imageUrl: z.string().trim().max(600).optional().default(''),
    tags: z.array(z.string()),
    content: z.array(contentBlockSchema).default([]),
    contentHtml: z
      .string()
      .max(500_000)
      .optional()
      .default('')
      .transform(cleanRichHtml),
  })
  .refine((data) => data.content.length > 0 || richTextHasContent(data.contentHtml), {
    message: 'Add article content',
    path: ['contentHtml'],
  });

export const repoSchema = z.object({
  name: requiredText,
  description: z.string(),
  language: z.string(),
  languageColor: z.string(),
  stars: z.string(),
  forks: z.string(),
  url: z.string(),
  visibility: z.enum(['Public', 'Private']),
});

export const messageReadSchema = z.object({ read: z.boolean() });
