import { heroTech } from '../data/hero-tech.js';
import { db } from './connection.js';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS app_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  admin_id TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions (expires_at);

CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  handle TEXT NOT NULL,
  role TEXT NOT NULL,
  tagline TEXT NOT NULL,
  bio TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  years_experience INTEGER NOT NULL,
  available INTEGER NOT NULL,
  resume_url TEXT NOT NULL,
  avatar_url TEXT NOT NULL DEFAULT '',
  site_url TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_description TEXT NOT NULL DEFAULT '',
  seo_keywords TEXT NOT NULL DEFAULT '',
  og_image TEXT NOT NULL DEFAULT '',
  hero_tech TEXT NOT NULL DEFAULT '[]',
  social TEXT NOT NULL,
  roles TEXT NOT NULL,
  stats TEXT NOT NULL,
  highlights TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS github (
  id INTEGER PRIMARY KEY,
  handle TEXT NOT NULL,
  role TEXT NOT NULL,
  repos TEXT NOT NULL,
  stars TEXT NOT NULL,
  followers TEXT NOT NULL,
  contributions TEXT NOT NULL,
  profile_url TEXT NOT NULL,
  contributions_last_year TEXT NOT NULL,
  graph TEXT NOT NULL,
  section_eyebrow TEXT NOT NULL DEFAULT '08. GITHUB',
  section_title TEXT NOT NULL DEFAULT 'My',
  section_highlight TEXT NOT NULL DEFAULT 'Open Source',
  section_subtitle TEXT NOT NULL DEFAULT 'Contributions and repositories on GitHub',
  activity_title TEXT NOT NULL DEFAULT 'Contribution Activity',
  profile_label TEXT NOT NULL DEFAULT 'View Profile',
  repos_label TEXT NOT NULL DEFAULT 'Repos',
  stars_label TEXT NOT NULL DEFAULT 'Stars',
  followers_label TEXT NOT NULL DEFAULT 'Followers'
);

CREATE TABLE IF NOT EXISTS skills (
  name TEXT PRIMARY KEY,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  level INTEGER NOT NULL,
  category TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skill_groups (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  icon TEXT NOT NULL,
  accent TEXT NOT NULL,
  items TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  tags TEXT NOT NULL,
  gradient TEXT NOT NULL,
  icon TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  featured INTEGER NOT NULL,
  github TEXT NOT NULL,
  demo TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experience (
  id TEXT PRIMARY KEY,
  period TEXT NOT NULL,
  role TEXT NOT NULL,
  company TEXT NOT NULL,
  company_accent TEXT NOT NULL,
  icon TEXT NOT NULL,
  gradient TEXT NOT NULL,
  type TEXT NOT NULL,
  mode TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS education (
  id TEXT PRIMARY KEY,
  period TEXT NOT NULL,
  title TEXT NOT NULL,
  institution TEXT NOT NULL,
  icon TEXT NOT NULL,
  accent TEXT NOT NULL,
  gradient TEXT NOT NULL,
  description TEXT NOT NULL,
  footer_label TEXT NOT NULL,
  footer_value TEXT NOT NULL,
  footer_icon TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS certifications (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  date TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  credential_url TEXT NOT NULL DEFAULT '',
  credential_id TEXT NOT NULL DEFAULT '',
  skills TEXT NOT NULL DEFAULT '[]',
  icon TEXT NOT NULL,
  gradient TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  category TEXT NOT NULL,
  category_icon TEXT NOT NULL,
  category_accent TEXT NOT NULL,
  date TEXT NOT NULL,
  read_time TEXT NOT NULL,
  gradient TEXT NOT NULL,
  icon TEXT NOT NULL,
  author TEXT NOT NULL,
  url TEXT NOT NULL,
  tags TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  content_html TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS repos (
  name TEXT PRIMARY KEY,
  description TEXT NOT NULL,
  language TEXT NOT NULL,
  language_color TEXT NOT NULL,
  stars TEXT NOT NULL,
  forks TEXT NOT NULL,
  url TEXT NOT NULL,
  visibility TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL,
  is_read INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_messages_created ON contact_messages (created_at DESC);
`;

async function addColumn(
  table: string,
  column: string,
  definition: string,
): Promise<boolean> {
  try {
    await db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
    return true;
  } catch (error) {
    if (
      error instanceof Error &&
      /duplicate column name|already exists/i.test(error.message)
    ) {
      return false;
    }
    throw error;
  }
}

export async function createSchema(): Promise<void> {
  await db.exec(SCHEMA);

  const profileColumns = await db.all<{ name: string }>(
    "SELECT name FROM pragma_table_info('profile')",
  );
  if (!profileColumns.some((column) => column.name === 'avatar_url')) {
    await addColumn('profile', 'avatar_url', "TEXT NOT NULL DEFAULT ''");
  }
  const profileSeoColumns: Array<[string, string]> = [
    ['site_url', "TEXT NOT NULL DEFAULT ''"],
    ['seo_title', "TEXT NOT NULL DEFAULT ''"],
    ['seo_description', "TEXT NOT NULL DEFAULT ''"],
    ['seo_keywords', "TEXT NOT NULL DEFAULT ''"],
    ['og_image', "TEXT NOT NULL DEFAULT ''"],
  ];
  for (const [column, definition] of profileSeoColumns) {
    if (!profileColumns.some((existing) => existing.name === column)) {
      await addColumn('profile', column, definition);
    }
  }
  if (!profileColumns.some((column) => column.name === 'hero_tech')) {
    const added = await addColumn('profile', 'hero_tech', "TEXT NOT NULL DEFAULT '[]'");
    if (added) {
      const hasProfile = await db.get('SELECT id FROM profile WHERE id = 1');
      if (hasProfile) {
        await db.run('UPDATE profile SET hero_tech = ? WHERE id = 1', [
          JSON.stringify(heroTech),
        ]);
      }
    }
  }

  const projectColumns = await db.all<{ name: string }>(
    "SELECT name FROM pragma_table_info('projects')",
  );
  if (!projectColumns.some((column) => column.name === 'image_url')) {
    await addColumn('projects', 'image_url', "TEXT NOT NULL DEFAULT ''");
  }

  const blogColumns = await db.all<{ name: string }>(
    "SELECT name FROM pragma_table_info('blog_posts')",
  );
  if (!blogColumns.some((column) => column.name === 'image_url')) {
    await addColumn('blog_posts', 'image_url', "TEXT NOT NULL DEFAULT ''");
  }
  if (!blogColumns.some((column) => column.name === 'content_html')) {
    await addColumn('blog_posts', 'content_html', "TEXT NOT NULL DEFAULT ''");
  }

  const githubColumns = await db.all<{ name: string }>(
    "SELECT name FROM pragma_table_info('github')",
  );
  const githubSectionDefaults: Record<string, string> = {
    section_eyebrow: "'08. GITHUB'",
    section_title: "'My'",
    section_highlight: "'Open Source'",
    section_subtitle: "'Contributions and repositories on GitHub'",
    activity_title: "'Contribution Activity'",
    profile_label: "'View Profile'",
    repos_label: "'Repos'",
    stars_label: "'Stars'",
    followers_label: "'Followers'",
  };
  for (const [column, fallback] of Object.entries(githubSectionDefaults)) {
    if (!githubColumns.some((existing) => existing.name === column)) {
      await addColumn('github', column, `TEXT NOT NULL DEFAULT ${fallback}`);
    }
  }
}
