import { env } from '../config.js';
import type {
  BlogPost,
  Certification,
  Education,
  Experience,
  GithubStats,
  PortfolioData,
  Profile,
  Project,
  Repo,
  Skill,
  SkillGroup,
} from '../types.js';
import { db } from './connection.js';
import * as mongo from './mongo.js';

type ColumnKind = 'text' | 'json' | 'bool' | 'int';

interface ColumnDef {
  key: string;
  column: string;
  kind?: ColumnKind;
}

interface CollectionDef {
  table: string;
  idKey: string;
  idColumn: string;
  columns: ColumnDef[];
  orderBy: string;
}

export type CollectionName =
  | 'projects'
  | 'skills'
  | 'skill-groups'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'blog'
  | 'repos';

const DEFAULT_ORDER = 'sort_order ASC';

export const collectionDefs: Record<CollectionName, CollectionDef> = {
  projects: {
    table: 'projects',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'description', column: 'description' },
      { key: 'category', column: 'category' },
      { key: 'tags', column: 'tags', kind: 'json' },
      { key: 'gradient', column: 'gradient' },
      { key: 'icon', column: 'icon' },
      { key: 'imageUrl', column: 'image_url' },
      { key: 'featured', column: 'featured', kind: 'bool' },
      { key: 'github', column: 'github' },
      { key: 'demo', column: 'demo' },
    ],
  },
  skills: {
    table: 'skills',
    idKey: 'name',
    idColumn: 'name',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'name', column: 'name' },
      { key: 'icon', column: 'icon' },
      { key: 'color', column: 'color' },
      { key: 'level', column: 'level', kind: 'int' },
      { key: 'category', column: 'category' },
    ],
  },
  'skill-groups': {
    table: 'skill_groups',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'icon', column: 'icon' },
      { key: 'accent', column: 'accent' },
      { key: 'items', column: 'items', kind: 'json' },
    ],
  },
  experience: {
    table: 'experience',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'period', column: 'period' },
      { key: 'role', column: 'role' },
      { key: 'company', column: 'company' },
      { key: 'companyAccent', column: 'company_accent' },
      { key: 'icon', column: 'icon' },
      { key: 'gradient', column: 'gradient' },
      { key: 'type', column: 'type' },
      { key: 'mode', column: 'mode' },
      { key: 'description', column: 'description' },
      { key: 'tags', column: 'tags', kind: 'json' },
    ],
  },
  education: {
    table: 'education',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'period', column: 'period' },
      { key: 'title', column: 'title' },
      { key: 'institution', column: 'institution' },
      { key: 'icon', column: 'icon' },
      { key: 'accent', column: 'accent' },
      { key: 'gradient', column: 'gradient' },
      { key: 'description', column: 'description' },
      { key: 'footerLabel', column: 'footer_label' },
      { key: 'footerValue', column: 'footer_value' },
      { key: 'footerIcon', column: 'footer_icon' },
    ],
  },
  certifications: {
    table: 'certifications',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'issuer', column: 'issuer' },
      { key: 'date', column: 'date' },
      { key: 'description', column: 'description' },
      { key: 'imageUrl', column: 'image_url' },
      { key: 'credentialUrl', column: 'credential_url' },
      { key: 'credentialId', column: 'credential_id' },
      { key: 'skills', column: 'skills', kind: 'json' },
      { key: 'icon', column: 'icon' },
      { key: 'gradient', column: 'gradient' },
    ],
  },
  blog: {
    table: 'blog_posts',
    idKey: 'id',
    idColumn: 'id',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'id', column: 'id' },
      { key: 'title', column: 'title' },
      { key: 'excerpt', column: 'excerpt' },
      { key: 'category', column: 'category' },
      { key: 'categoryIcon', column: 'category_icon' },
      { key: 'categoryAccent', column: 'category_accent' },
      { key: 'date', column: 'date' },
      { key: 'readTime', column: 'read_time' },
      { key: 'gradient', column: 'gradient' },
      { key: 'icon', column: 'icon' },
      { key: 'author', column: 'author' },
      { key: 'url', column: 'url' },
      { key: 'imageUrl', column: 'image_url' },
      { key: 'tags', column: 'tags', kind: 'json' },
      { key: 'content', column: 'content', kind: 'json' },
      { key: 'contentHtml', column: 'content_html' },
    ],
  },
  repos: {
    table: 'repos',
    idKey: 'name',
    idColumn: 'name',
    orderBy: DEFAULT_ORDER,
    columns: [
      { key: 'name', column: 'name' },
      { key: 'description', column: 'description' },
      { key: 'language', column: 'language' },
      { key: 'languageColor', column: 'language_color' },
      { key: 'stars', column: 'stars' },
      { key: 'forks', column: 'forks' },
      { key: 'url', column: 'url' },
      { key: 'visibility', column: 'visibility' },
    ],
  },
};

function encodeValue(value: unknown, kind: ColumnKind = 'text'): unknown {
  switch (kind) {
    case 'json':
      return JSON.stringify(value ?? null);
    case 'bool':
      return value ? 1 : 0;
    case 'int': {
      const numeric = Number(value ?? 0);
      return Number.isFinite(numeric) ? Math.trunc(numeric) : 0;
    }
    default:
      return value == null ? '' : String(value);
  }
}

function decodeValue(value: unknown, kind: ColumnKind = 'text'): unknown {
  switch (kind) {
    case 'json': {
      if (typeof value !== 'string' || value.length === 0) return null;
      try {
        return JSON.parse(value);
      } catch {
        return null;
      }
    }
    case 'bool':
      return Number(value ?? 0) !== 0;
    case 'int':
      return Number(value ?? 0);
    default:
      return value == null ? '' : String(value);
  }
}

function rowToItem(def: CollectionDef, row: Record<string, unknown>): Record<string, unknown> {
  const item: Record<string, unknown> = {};
  for (const column of def.columns) {
    item[column.key] = decodeValue(row[column.column], column.kind);
  }
  return item;
}

function parseJson<T>(value: unknown, fallback: T): T {
  if (typeof value !== 'string' || value.length === 0) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export async function listItems(name: CollectionName): Promise<Record<string, unknown>[]> {
  const def = collectionDefs[name];
  if (env.mongoUri) return mongo.listMongoItems(def.table);

  const rows = await db.all(`SELECT * FROM ${def.table} ORDER BY ${def.orderBy}`);
  return rows.map((row) => rowToItem(def, row));
}

export async function getItem(
  name: CollectionName,
  id: string,
): Promise<Record<string, unknown> | null> {
  const def = collectionDefs[name];
  if (env.mongoUri) return mongo.getMongoItem(def.table, id);

  const row = await db.get(`SELECT * FROM ${def.table} WHERE ${def.idColumn} = ?`, [id]);
  return row ? rowToItem(def, row) : null;
}

export async function createItem(
  name: CollectionName,
  item: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const def = collectionDefs[name];
  if (env.mongoUri) return mongo.createMongoItem(def.table, def.idKey, item);

  const nextRow = await db.get<{ next?: unknown }>(
    `SELECT COALESCE(MAX(sort_order), 0) + 1 AS next FROM ${def.table}`,
  );
  const nextSort = Number(nextRow?.next ?? 1);

  const columns = def.columns;
  const placeholders = columns.map(() => '?').join(', ');
  const values = columns.map((column) => encodeValue(item[column.key], column.kind));

  await db.run(
    `INSERT INTO ${def.table} (${columns.map((column) => column.column).join(', ')}, sort_order)
     VALUES (${placeholders}, ?)`,
    [...values, nextSort],
  );

  return (await getItem(name, String(item[def.idKey] ?? ''))) ?? {};
}

export async function updateItem(
  name: CollectionName,
  id: string,
  item: Record<string, unknown>,
): Promise<Record<string, unknown> | null> {
  const def = collectionDefs[name];
  if (env.mongoUri) return mongo.updateMongoItem(def.table, id, item);

  const columns = def.columns.filter((column) => column.column !== def.idColumn);
  if (columns.length > 0) {
    const assignments = columns.map((column) => `${column.column} = ?`).join(', ');
    const values = columns.map((column) => encodeValue(item[column.key], column.kind));
    await db.run(`UPDATE ${def.table} SET ${assignments} WHERE ${def.idColumn} = ?`, [
      ...values,
      id,
    ]);
  }
  return getItem(name, id);
}

export async function deleteItem(name: CollectionName, id: string): Promise<boolean> {
  const def = collectionDefs[name];
  if (env.mongoUri) return mongo.deleteMongoItem(def.table, id);

  const result = await db.run(`DELETE FROM ${def.table} WHERE ${def.idColumn} = ?`, [id]);
  return Number(result.changes) > 0;
}

export interface AdminCredentials {
  id: string;
  email: string;
  name: string;
  passwordSalt: string;
  passwordHash: string;
}

function mapAdminRow(row: Record<string, unknown>): AdminCredentials {
  return {
    id: String(row.id ?? ''),
    email: String(row.email ?? ''),
    name: String(row.name ?? ''),
    passwordSalt: String(row.password_salt ?? ''),
    passwordHash: String(row.password_hash ?? ''),
  };
}

export async function findAdminByEmail(
  email: string,
): Promise<AdminCredentials | null> {
  if (env.mongoUri) return mongo.findMongoAdminByEmail(email);

  const row = await db.get<Record<string, unknown>>(
    'SELECT * FROM admin_users WHERE email = ?',
    [email.toLowerCase()],
  );
  return row ? mapAdminRow(row) : null;
}

export async function getAdminById(id: string): Promise<AdminCredentials | null> {
  if (env.mongoUri) return mongo.findMongoAdminById(id);

  const row = await db.get<Record<string, unknown>>(
    'SELECT * FROM admin_users WHERE id = ?',
    [id],
  );
  return row ? mapAdminRow(row) : null;
}

export interface AdminAccountUpdate {
  name: string;
  email: string;
}

export async function updateAdminAccount(
  id: string,
  account: AdminAccountUpdate,
): Promise<AdminCredentials | null> {
  if (env.mongoUri) return mongo.updateMongoAdminAccount(id, account);

  await db.run('UPDATE admin_users SET name = ?, email = ? WHERE id = ?', [
    account.name,
    account.email.toLowerCase(),
    id,
  ]);
  return getAdminById(id);
}

export async function updateAdminPassword(
  id: string,
  passwordSalt: string,
  passwordHash: string,
): Promise<boolean> {
  if (env.mongoUri) {
    return mongo.updateMongoAdminPassword(id, passwordSalt, passwordHash);
  }

  const result = await db.run(
    'UPDATE admin_users SET password_salt = ?, password_hash = ? WHERE id = ?',
    [passwordSalt, passwordHash, id],
  );
  return Number(result.changes) > 0;
}

export async function deleteOtherAdminSessions(
  adminId: string,
  keepToken: string,
): Promise<void> {
  if (env.mongoUri) {
    await mongo.deleteMongoOtherAdminSessions(adminId, keepToken);
    return;
  }

  await db.run('DELETE FROM sessions WHERE admin_id = ? AND id <> ?', [
    adminId,
    keepToken,
  ]);
}

export async function countRows(table: string): Promise<number> {
  if (env.mongoUri) return mongo.countMongoRows(table);

  const row = await db.get(`SELECT COUNT(*) AS count FROM ${table}`);
  return Number(row?.count ?? 0);
}

export async function countFeaturedProjects(): Promise<number> {
  if (env.mongoUri) return mongo.countMongoFeaturedProjects();

  const row = await db.get('SELECT COUNT(*) AS count FROM projects WHERE featured = 1');
  return Number(row?.count ?? 0);
}

export async function countSkillsByCategory(): Promise<Record<string, number>> {
  if (env.mongoUri) return mongo.countMongoSkillsByCategory();

  const rows = await db.all<{ category?: unknown; count?: unknown }>(
    'SELECT category, COUNT(*) AS count FROM skills GROUP BY category',
  );

  const result: Record<string, number> = {
    frontend: 0,
    backend: 0,
    database: 0,
    devops: 0,
    tools: 0,
  };

  for (const row of rows) {
    result[String(row.category ?? '')] = Number(row.count ?? 0);
  }
  return result;
}

function mapProfile(row: Record<string, unknown>): Profile {
  return {
    name: String(row.name ?? ''),
    handle: String(row.handle ?? ''),
    role: String(row.role ?? ''),
    tagline: String(row.tagline ?? ''),
    bio: String(row.bio ?? ''),
    email: String(row.email ?? ''),
    phone: String(row.phone ?? ''),
    location: String(row.location ?? ''),
    yearsExperience: Number(row.years_experience ?? 0),
    available: Number(row.available ?? 0) !== 0,
    resumeUrl: String(row.resume_url ?? ''),
    avatarUrl: String(row.avatar_url ?? ''),
    siteUrl: String(row.site_url ?? ''),
    seoTitle: String(row.seo_title ?? ''),
    seoDescription: String(row.seo_description ?? ''),
    seoKeywords: String(row.seo_keywords ?? ''),
    ogImage: String(row.og_image ?? ''),
    heroTech: parseJson(row.hero_tech, [] as Profile['heroTech']),
    social: parseJson(row.social, [] as Profile['social']),
    roles: parseJson(row.roles, [] as string[]),
    stats: parseJson(row.stats, [] as Profile['stats']),
    highlights: parseJson(row.highlights, [] as Profile['highlights']),
  };
}

export async function getProfile(): Promise<Profile> {
  if (env.mongoUri) return mongo.getMongoProfile();

  const row = await db.get('SELECT * FROM profile WHERE id = 1');
  if (!row) throw new Error('Profile has not been seeded');
  return mapProfile(row);
}

export async function updateProfile(profile: Profile): Promise<Profile> {
  if (env.mongoUri) return mongo.updateMongoProfile(profile);

  await db.run(
    `UPDATE profile SET
       name = ?, handle = ?, role = ?, tagline = ?, bio = ?, email = ?, phone = ?, location = ?,
       years_experience = ?, available = ?, resume_url = ?, avatar_url = ?, site_url = ?,
       seo_title = ?, seo_description = ?, seo_keywords = ?, og_image = ?, hero_tech = ?,
       social = ?, roles = ?, stats = ?, highlights = ?
     WHERE id = 1`,
    [
      profile.name,
      profile.handle,
      profile.role,
      profile.tagline,
      profile.bio,
      profile.email,
      profile.phone,
      profile.location,
      profile.yearsExperience,
      profile.available ? 1 : 0,
      profile.resumeUrl,
      profile.avatarUrl,
      profile.siteUrl,
      profile.seoTitle,
      profile.seoDescription,
      profile.seoKeywords,
      profile.ogImage,
      JSON.stringify(profile.heroTech),
      JSON.stringify(profile.social),
      JSON.stringify(profile.roles),
      JSON.stringify(profile.stats),
      JSON.stringify(profile.highlights),
    ],
  );
  return getProfile();
}

function mapGithub(row: Record<string, unknown>): GithubStats {
  return {
    handle: String(row.handle ?? ''),
    role: String(row.role ?? ''),
    repos: String(row.repos ?? ''),
    stars: String(row.stars ?? ''),
    followers: String(row.followers ?? ''),
    contributions: String(row.contributions ?? ''),
    profileUrl: String(row.profile_url ?? ''),
    contributionsLastYear: String(row.contributions_last_year ?? ''),
    graph: parseJson(row.graph, [] as number[]),
    sectionEyebrow: String(row.section_eyebrow ?? '08. GITHUB'),
    sectionTitle: String(row.section_title ?? 'My'),
    sectionHighlight: String(row.section_highlight ?? 'Open Source'),
    sectionSubtitle: String(
      row.section_subtitle ?? 'Contributions and repositories on GitHub',
    ),
    activityTitle: String(row.activity_title ?? 'Contribution Activity'),
    profileLabel: String(row.profile_label ?? 'View Profile'),
    reposLabel: String(row.repos_label ?? 'Repos'),
    starsLabel: String(row.stars_label ?? 'Stars'),
    followersLabel: String(row.followers_label ?? 'Followers'),
  };
}

export async function getGithub(): Promise<GithubStats> {
  if (env.mongoUri) return mongo.getMongoGithub();

  const row = await db.get('SELECT * FROM github WHERE id = 1');
  if (!row) throw new Error('GitHub stats have not been seeded');
  return mapGithub(row);
}

export async function updateGithub(stats: GithubStats): Promise<GithubStats> {
  if (env.mongoUri) return mongo.updateMongoGithub(stats);

  await db.run(
    `UPDATE github SET
       handle = ?, role = ?, repos = ?, stars = ?, followers = ?, contributions = ?,
       profile_url = ?, contributions_last_year = ?, graph = ?, section_eyebrow = ?,
       section_title = ?, section_highlight = ?, section_subtitle = ?, activity_title = ?,
       profile_label = ?, repos_label = ?, stars_label = ?, followers_label = ?
     WHERE id = 1`,
    [
      stats.handle,
      stats.role,
      stats.repos,
      stats.stars,
      stats.followers,
      stats.contributions,
      stats.profileUrl,
      stats.contributionsLastYear,
      JSON.stringify(stats.graph),
      stats.sectionEyebrow,
      stats.sectionTitle,
      stats.sectionHighlight,
      stats.sectionSubtitle,
      stats.activityTitle,
      stats.profileLabel,
      stats.reposLabel,
      stats.starsLabel,
      stats.followersLabel,
    ],
  );
  return getGithub();
}

export async function getBlogPost(id: string): Promise<BlogPost | null> {
  if (env.mongoUri) return mongo.getMongoBlogPost(id);
  return (await getItem('blog', id)) as unknown as BlogPost | null;
}

export async function getPortfolioData(blogLimit?: number): Promise<PortfolioData> {
  if (env.mongoUri) return mongo.getMongoPortfolioData(blogLimit);

  const [
    profile,
    skills,
    skillGroups,
    projects,
    experience,
    education,
    certifications,
    blog,
    repos,
    github,
  ] = await Promise.all([
    getProfile(),
    listItems('skills'),
    listItems('skill-groups'),
    listItems('projects'),
    listItems('experience'),
    listItems('education'),
    listItems('certifications'),
    listItems('blog'),
    listItems('repos'),
    getGithub(),
  ]);

  return {
    profile,
    skills: skills as unknown as Skill[],
    skillGroups: skillGroups as unknown as SkillGroup[],
    projects: projects as unknown as Project[],
    experience: experience as unknown as Experience[],
    education: education as unknown as Education[],
    certifications: certifications as unknown as Certification[],
    blog: (blogLimit ? blog.slice(0, blogLimit) : blog) as unknown as BlogPost[],
    repos: repos as unknown as Repo[],
    github,
  };
}
