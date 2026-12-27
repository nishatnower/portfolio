import { randomUUID } from 'node:crypto';
import { env } from '../config.js';
import {
  blog,
  certifications,
  education,
  experience,
  github,
  profile,
  projects,
  repos,
  skillGroups,
  skills,
} from '../data/index.js';
import { hashPassword } from '../lib/password.js';
import { db, type DbStatement } from './connection.js';

const SEED_VERSION = '1';

function insert(
  statements: DbStatement[],
  table: string,
  row: Record<string, unknown>,
): void {
  const columns = Object.keys(row);
  const placeholders = columns.map(() => '?').join(', ');
  statements.push({
    sql: `INSERT OR IGNORE INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`,
    args: columns.map((column) => row[column]),
  });
}

export async function seedDatabase(): Promise<void> {
  const seeded = await db.get('SELECT value FROM app_meta WHERE key = ?', ['seed_version']);
  if (seeded) return;

  const statements: DbStatement[] = [];

  insert(statements, 'profile', {
    id: 1,
    name: profile.name,
    handle: profile.handle,
    role: profile.role,
    tagline: profile.tagline,
    bio: profile.bio,
    email: profile.email,
    phone: profile.phone,
    location: profile.location,
    years_experience: profile.yearsExperience,
    available: profile.available ? 1 : 0,
    resume_url: profile.resumeUrl,
    avatar_url: profile.avatarUrl,
    site_url: profile.siteUrl,
    seo_title: profile.seoTitle,
    seo_description: profile.seoDescription,
    seo_keywords: profile.seoKeywords,
    og_image: profile.ogImage,
    hero_tech: JSON.stringify(profile.heroTech),
    social: JSON.stringify(profile.social),
    roles: JSON.stringify(profile.roles),
    stats: JSON.stringify(profile.stats),
    highlights: JSON.stringify(profile.highlights),
  });

  insert(statements, 'github', {
    id: 1,
    handle: github.handle,
    role: github.role,
    repos: github.repos,
    stars: github.stars,
    followers: github.followers,
    contributions: github.contributions,
    profile_url: github.profileUrl,
    contributions_last_year: github.contributionsLastYear,
    graph: JSON.stringify(github.graph),
    section_eyebrow: github.sectionEyebrow,
    section_title: github.sectionTitle,
    section_highlight: github.sectionHighlight,
    section_subtitle: github.sectionSubtitle,
    activity_title: github.activityTitle,
    profile_label: github.profileLabel,
    repos_label: github.reposLabel,
    stars_label: github.starsLabel,
    followers_label: github.followersLabel,
  });

  skills.forEach((skill, index) => {
    insert(statements, 'skills', {
      name: skill.name,
      icon: skill.icon,
      color: skill.color,
      level: skill.level,
      category: skill.category,
      sort_order: index + 1,
    });
  });

  skillGroups.forEach((group, index) => {
    insert(statements, 'skill_groups', {
      id: group.id,
      title: group.title,
      icon: group.icon,
      accent: group.accent,
      items: JSON.stringify(group.items),
      sort_order: index + 1,
    });
  });

  projects.forEach((project, index) => {
    insert(statements, 'projects', {
      id: project.id,
      title: project.title,
      description: project.description,
      category: project.category,
      tags: JSON.stringify(project.tags),
      gradient: project.gradient,
      icon: project.icon,
      image_url: project.imageUrl ?? '',
      featured: project.featured ? 1 : 0,
      github: project.github,
      demo: project.demo,
      sort_order: index + 1,
    });
  });

  experience.forEach((item, index) => {
    insert(statements, 'experience', {
      id: item.id,
      period: item.period,
      role: item.role,
      company: item.company,
      company_accent: item.companyAccent,
      icon: item.icon,
      gradient: item.gradient,
      type: item.type,
      mode: item.mode,
      description: item.description,
      tags: JSON.stringify(item.tags),
      sort_order: index + 1,
    });
  });

  education.forEach((item, index) => {
    insert(statements, 'education', {
      id: item.id,
      period: item.period,
      title: item.title,
      institution: item.institution,
      icon: item.icon,
      accent: item.accent,
      gradient: item.gradient,
      description: item.description,
      footer_label: item.footerLabel,
      footer_value: item.footerValue,
      footer_icon: item.footerIcon ?? '',
      sort_order: index + 1,
    });
  });

  blog.forEach((post, index) => {
    insert(statements, 'blog_posts', {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      category_icon: post.categoryIcon,
      category_accent: post.categoryAccent,
      date: post.date,
      read_time: post.readTime,
      gradient: post.gradient,
      icon: post.icon,
      author: post.author,
      url: post.url,
      image_url: post.imageUrl ?? '',
      tags: JSON.stringify(post.tags),
      content: JSON.stringify(post.content),
      content_html: post.contentHtml ?? '',
      sort_order: index + 1,
    });
  });

  repos.forEach((repo, index) => {
    insert(statements, 'repos', {
      name: repo.name,
      description: repo.description,
      language: repo.language,
      language_color: repo.languageColor,
      stars: repo.stars,
      forks: repo.forks,
      url: repo.url,
      visibility: repo.visibility,
      sort_order: index + 1,
    });
  });

  insert(statements, 'app_meta', {
    key: 'seed_version',
    value: SEED_VERSION,
  });

  await db.batch(statements);
}

export async function seedCertifications(): Promise<void> {
  const row = await db.get<{ count?: unknown }>('SELECT COUNT(*) AS count FROM certifications');
  if (Number(row?.count ?? 0) > 0) return;

  const statements: DbStatement[] = [];
  certifications.forEach((item, index) => {
    insert(statements, 'certifications', {
      id: item.id,
      title: item.title,
      issuer: item.issuer,
      date: item.date,
      description: item.description,
      image_url: item.imageUrl ?? '',
      credential_url: item.credentialUrl ?? '',
      credential_id: item.credentialId ?? '',
      skills: JSON.stringify(item.skills ?? []),
      icon: item.icon,
      gradient: item.gradient,
      sort_order: index + 1,
    });
  });

  if (statements.length > 0) await db.batch(statements);
}

export async function seedAdmin(): Promise<void> {
  const row = await db.get<{ count?: unknown }>('SELECT COUNT(*) AS count FROM admin_users');
  const total = Number(row?.count ?? 0);
  if (total > 0) return;

  const { salt, hash } = hashPassword(env.admin.password);

  await db.run(
    `INSERT OR IGNORE INTO admin_users
       (id, email, name, password_salt, password_hash, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      randomUUID(),
      env.admin.email.toLowerCase(),
      env.admin.name,
      salt,
      hash,
      new Date().toISOString(),
    ],
  );
}
