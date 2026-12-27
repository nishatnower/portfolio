import { randomUUID } from 'node:crypto';
import { MongoClient, type Db, type Document } from 'mongodb';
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
import type {
  BlogPost,
  Certification,
  ContactMessage,
  GithubStats,
  PortfolioData,
  Profile,
} from '../types.js';
import type { AdminMessage, ContactInput, DailyMessageCount } from '../lib/contactStore.js';

const SEED_VERSION = '1';

interface MongoDoc extends Document {
  _id?: string;
}

const globalForMongo = globalThis as typeof globalThis & {
  __portfolioMongoClient?: Promise<MongoClient>;
};

async function getClient(): Promise<MongoClient> {
  if (!globalForMongo.__portfolioMongoClient) {
    const client = new MongoClient(env.mongoUri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 10_000,
    });
    globalForMongo.__portfolioMongoClient = client
      .connect()
      .then(() => client)
      .catch((error) => {
        globalForMongo.__portfolioMongoClient = undefined;
        throw error;
      });
  }

  return globalForMongo.__portfolioMongoClient;
}

export async function getMongoDb(): Promise<Db> {
  const client = await getClient();
  return client.db(env.mongoDbName);
}

function stripMongoFields(doc: Record<string, unknown>): Record<string, unknown> {
  const item: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(doc)) {
    if (key === '_id' || key === 'sortOrder') continue;
    item[key] = value;
  }
  return item;
}

export async function initMongo(): Promise<void> {
  const db = await getMongoDb();

  await Promise.all([
    db.collection<MongoDoc>('admin_users').createIndex({ email: 1 }, { unique: true }),
    db.collection<MongoDoc>('sessions').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
    db.collection<MongoDoc>('contact_messages').createIndex({ createdAt: -1 }),
  ]);

  await seedContent(db);
  await ensureMongoCertifications(db);
  await db
    .collection<MongoDoc>('github')
    .updateOne(
      { _id: 'singleton', sectionEyebrow: '07. GITHUB' },
      { $set: { sectionEyebrow: '08. GITHUB' } },
    );
  await seedAdmin(db);
}

export interface MongoImage {
  mime: string;
  data: Buffer;
}

export async function saveMongoImage(
  filename: string,
  mime: string,
  data: Buffer,
): Promise<void> {
  const db = await getMongoDb();
  await db.collection<MongoDoc>('uploaded_images').updateOne(
    { _id: filename },
    {
      $set: {
        mime,
        data: data.toString('base64'),
        createdAt: new Date().toISOString(),
      },
    },
    { upsert: true },
  );
}

export async function getMongoImage(filename: string): Promise<MongoImage | null> {
  const db = await getMongoDb();
  const doc = await db.collection<MongoDoc>('uploaded_images').findOne({ _id: filename });
  if (!doc || typeof doc.data !== 'string') return null;

  return {
    mime: String(doc.mime ?? 'application/octet-stream'),
    data: Buffer.from(doc.data, 'base64'),
  };
}

export async function deleteMongoImage(filename: string): Promise<void> {
  const db = await getMongoDb();
  await db.collection<MongoDoc>('uploaded_images').deleteOne({ _id: filename });
}

async function seedContent(db: Db): Promise<void> {
  const meta = await db.collection<MongoDoc>('app_meta').findOne({ _id: 'seed_version' });
  if (meta) return;

  const statements: Array<{ collection: string; docs: MongoDoc[] }> = [
    {
      collection: 'profile',
      docs: [{ _id: 'singleton', ...profile }],
    },
    {
      collection: 'github',
      docs: [{ _id: 'singleton', ...github }],
    },
    {
      collection: 'skills',
      docs: skills.map((skill, index) => ({
        _id: skill.name,
        ...skill,
        sortOrder: index + 1,
      })),
    },
    {
      collection: 'skill_groups',
      docs: skillGroups.map((group, index) => ({
        _id: group.id,
        ...group,
        sortOrder: index + 1,
      })),
    },
    {
      collection: 'projects',
      docs: projects.map((project, index) => ({
        _id: project.id,
        ...project,
        imageUrl: project.imageUrl ?? '',
        sortOrder: index + 1,
      })),
    },
    {
      collection: 'experience',
      docs: experience.map((item, index) => ({
        _id: item.id,
        ...item,
        sortOrder: index + 1,
      })),
    },
    {
      collection: 'education',
      docs: education.map((item, index) => ({
        _id: item.id,
        ...item,
        sortOrder: index + 1,
      })),
    },
    {
      collection: 'blog_posts',
      docs: blog.map((post, index) => ({
        _id: post.id,
        ...post,
        sortOrder: index + 1,
      })),
    },
    {
      collection: 'repos',
      docs: repos.map((repo, index) => ({
        _id: repo.name,
        ...repo,
        sortOrder: index + 1,
      })),
    },
  ];

  for (const { collection, docs } of statements) {
    if (docs.length === 0) continue;
    await db.collection<MongoDoc>(collection).bulkWrite(
      docs.map((doc) => ({
        updateOne: {
          filter: { _id: doc._id },
          update: { $setOnInsert: doc },
          upsert: true,
        },
      })),
      { ordered: false },
    );
  }

  await db
    .collection<MongoDoc>('app_meta')
    .updateOne(
      { _id: 'seed_version' },
      { $setOnInsert: { _id: 'seed_version', value: SEED_VERSION } },
      { upsert: true },
    );
}

async function ensureMongoCertifications(db: Db): Promise<void> {
  const collection = db.collection<MongoDoc>('certifications');
  if ((await collection.countDocuments()) > 0) return;

  await collection.bulkWrite(
    certifications.map((certification, index) => ({
      updateOne: {
        filter: { _id: certification.id },
        update: {
          $setOnInsert: {
            _id: certification.id,
            ...certification,
            imageUrl: certification.imageUrl ?? '',
            credentialUrl: certification.credentialUrl ?? '',
            credentialId: certification.credentialId ?? '',
            skills: certification.skills ?? [],
            sortOrder: index + 1,
          },
        },
        upsert: true,
      },
    })),
    { ordered: false },
  );
}

async function seedAdmin(db: Db): Promise<void> {
  const total = await db.collection<MongoDoc>('admin_users').countDocuments();
  if (total > 0) return;

  const { salt, hash } = hashPassword(env.admin.password);
  const email = env.admin.email.toLowerCase();

  try {
    await db.collection<MongoDoc>('admin_users').updateOne(
      { email },
      {
        $setOnInsert: {
          _id: randomUUID(),
          email,
          name: env.admin.name,
          passwordSalt: salt,
          passwordHash: hash,
          createdAt: new Date().toISOString(),
        },
      },
      { upsert: true },
    );
  } catch (error) {
    if (!(error instanceof Error) || !/duplicate key/i.test(error.message)) throw error;
  }
}

export async function listMongoItems(name: string): Promise<Record<string, unknown>[]> {
  const db = await getMongoDb();
  const docs = await db.collection<MongoDoc>(name).find().sort({ sortOrder: 1 }).toArray();
  return docs.map((doc) => stripMongoFields(doc as Record<string, unknown>));
}

export async function getMongoItem(
  name: string,
  id: string,
): Promise<Record<string, unknown> | null> {
  const db = await getMongoDb();
  const doc = await db.collection<MongoDoc>(name).findOne({ _id: id });
  return doc ? stripMongoFields(doc as Record<string, unknown>) : null;
}

export async function createMongoItem(
  name: string,
  idKey: string,
  item: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  const db = await getMongoDb();
  const id = String(item[idKey] ?? '');
  const collection = db.collection<MongoDoc>(name);
  const last = await collection.find().sort({ sortOrder: -1 }).limit(1).next();
  const nextSort = Number((last as Record<string, unknown> | null)?.sortOrder ?? 0) + 1;

  await collection.insertOne({ _id: id, ...item, sortOrder: nextSort });
  return stripMongoFields({ _id: id, ...item, sortOrder: nextSort });
}

export async function updateMongoItem(
  name: string,
  id: string,
  item: Record<string, unknown>,
): Promise<Record<string, unknown> | null> {
  const db = await getMongoDb();
  await db.collection<MongoDoc>(name).updateOne({ _id: id }, { $set: item });
  return getMongoItem(name, id);
}

export async function deleteMongoItem(name: string, id: string): Promise<boolean> {
  const db = await getMongoDb();
  const result = await db.collection<MongoDoc>(name).deleteOne({ _id: id });
  return result.deletedCount > 0;
}

export async function countMongoRows(table: string): Promise<number> {
  const db = await getMongoDb();
  return db.collection<MongoDoc>(table).countDocuments();
}

export async function countMongoFeaturedProjects(): Promise<number> {
  const db = await getMongoDb();
  return db.collection<MongoDoc>('projects').countDocuments({ featured: true });
}

export async function countMongoSkillsByCategory(): Promise<Record<string, number>> {
  const db = await getMongoDb();
  const rows = await db
    .collection<MongoDoc>('skills')
    .aggregate<{ _id?: unknown; count?: number }>([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ])
    .toArray();

  const result: Record<string, number> = {
    frontend: 0,
    backend: 0,
    database: 0,
    devops: 0,
    tools: 0,
  };

  for (const row of rows) {
    result[String(row._id ?? '')] = Number(row.count ?? 0);
  }
  return result;
}

function mapMongoProfile(doc: Record<string, unknown>): Profile {
  return {
    name: String(doc.name ?? ''),
    handle: String(doc.handle ?? ''),
    role: String(doc.role ?? ''),
    tagline: String(doc.tagline ?? ''),
    bio: String(doc.bio ?? ''),
    email: String(doc.email ?? ''),
    phone: String(doc.phone ?? ''),
    location: String(doc.location ?? ''),
    yearsExperience: Number(doc.yearsExperience ?? 0),
    available: Boolean(doc.available),
    resumeUrl: String(doc.resumeUrl ?? ''),
    avatarUrl: String(doc.avatarUrl ?? ''),
    siteUrl: String(doc.siteUrl ?? ''),
    seoTitle: String(doc.seoTitle ?? ''),
    seoDescription: String(doc.seoDescription ?? ''),
    seoKeywords: String(doc.seoKeywords ?? ''),
    ogImage: String(doc.ogImage ?? ''),
    heroTech: Array.isArray(doc.heroTech) ? (doc.heroTech as Profile['heroTech']) : [],
    social: Array.isArray(doc.social) ? (doc.social as Profile['social']) : [],
    roles: Array.isArray(doc.roles) ? (doc.roles as string[]) : [],
    stats: Array.isArray(doc.stats) ? (doc.stats as Profile['stats']) : [],
    highlights: Array.isArray(doc.highlights)
      ? (doc.highlights as Profile['highlights'])
      : [],
  };
}

export async function getMongoProfile(): Promise<Profile> {
  const db = await getMongoDb();
  const doc = await db.collection<MongoDoc>('profile').findOne({ _id: 'singleton' });
  if (!doc) throw new Error('Profile has not been seeded');
  return mapMongoProfile(doc as Record<string, unknown>);
}

export async function updateMongoProfile(profileData: Profile): Promise<Profile> {
  const db = await getMongoDb();
  await db
    .collection<MongoDoc>('profile')
    .updateOne({ _id: 'singleton' }, { $set: profileData }, { upsert: true });
  return getMongoProfile();
}

function mapMongoGithub(doc: Record<string, unknown>): GithubStats {
  return {
    handle: String(doc.handle ?? ''),
    role: String(doc.role ?? ''),
    repos: String(doc.repos ?? ''),
    stars: String(doc.stars ?? ''),
    followers: String(doc.followers ?? ''),
    contributions: String(doc.contributions ?? ''),
    profileUrl: String(doc.profileUrl ?? ''),
    contributionsLastYear: String(doc.contributionsLastYear ?? ''),
    graph: Array.isArray(doc.graph) ? (doc.graph as number[]) : [],
    sectionEyebrow: String(doc.sectionEyebrow ?? '08. GITHUB'),
    sectionTitle: String(doc.sectionTitle ?? 'My'),
    sectionHighlight: String(doc.sectionHighlight ?? 'Open Source'),
    sectionSubtitle: String(
      doc.sectionSubtitle ?? 'Contributions and repositories on GitHub',
    ),
    activityTitle: String(doc.activityTitle ?? 'Contribution Activity'),
    profileLabel: String(doc.profileLabel ?? 'View Profile'),
    reposLabel: String(doc.reposLabel ?? 'Repos'),
    starsLabel: String(doc.starsLabel ?? 'Stars'),
    followersLabel: String(doc.followersLabel ?? 'Followers'),
  };
}

export async function getMongoGithub(): Promise<GithubStats> {
  const db = await getMongoDb();
  const doc = await db.collection<MongoDoc>('github').findOne({ _id: 'singleton' });
  if (!doc) throw new Error('GitHub stats have not been seeded');
  return mapMongoGithub(doc as Record<string, unknown>);
}

export async function updateMongoGithub(stats: GithubStats): Promise<GithubStats> {
  const db = await getMongoDb();
  await db
    .collection<MongoDoc>('github')
    .updateOne({ _id: 'singleton' }, { $set: stats }, { upsert: true });
  return getMongoGithub();
}

export async function getMongoBlogPost(id: string): Promise<BlogPost | null> {
  return (await getMongoItem('blog_posts', id)) as unknown as BlogPost | null;
}

export async function getMongoPortfolioData(blogLimit?: number): Promise<PortfolioData> {
  const [
    profileData,
    skillsData,
    skillGroupsData,
    projectsData,
    experienceData,
    educationData,
    certificationsData,
    blogData,
    reposData,
    githubData,
  ] = await Promise.all([
    getMongoProfile(),
    listMongoItems('skills'),
    listMongoItems('skill_groups'),
    listMongoItems('projects'),
    listMongoItems('experience'),
    listMongoItems('education'),
    listMongoItems('certifications'),
    listMongoItems('blog_posts'),
    listMongoItems('repos'),
    getMongoGithub(),
  ]);

  return {
    profile: profileData,
    skills: skillsData as unknown as PortfolioData['skills'],
    skillGroups: skillGroupsData as unknown as PortfolioData['skillGroups'],
    projects: projectsData as unknown as PortfolioData['projects'],
    experience: experienceData as unknown as PortfolioData['experience'],
    education: educationData as unknown as PortfolioData['education'],
    certifications: certificationsData as unknown as Certification[],
    blog: (blogLimit ? blogData.slice(0, blogLimit) : blogData) as unknown as PortfolioData['blog'],
    repos: reposData as unknown as PortfolioData['repos'],
    github: githubData,
  };
}

export interface MongoAdminRecord {
  id: string;
  email: string;
  name: string;
  passwordSalt: string;
  passwordHash: string;
}

function mapMongoAdmin(doc: Record<string, unknown>): MongoAdminRecord {
  return {
    id: String(doc._id ?? ''),
    email: String(doc.email ?? ''),
    name: String(doc.name ?? ''),
    passwordSalt: String(doc.passwordSalt ?? ''),
    passwordHash: String(doc.passwordHash ?? ''),
  };
}

export async function findMongoAdminByEmail(
  email: string,
): Promise<MongoAdminRecord | null> {
  const db = await getMongoDb();
  const doc = await db.collection<MongoDoc>('admin_users').findOne({ email });
  return doc ? mapMongoAdmin(doc as Record<string, unknown>) : null;
}

export async function findMongoAdminById(
  id: string,
): Promise<MongoAdminRecord | null> {
  const db = await getMongoDb();
  const doc = await db.collection<MongoDoc>('admin_users').findOne({ _id: id });
  return doc ? mapMongoAdmin(doc as Record<string, unknown>) : null;
}

export async function updateMongoAdminAccount(
  id: string,
  account: { name: string; email: string },
): Promise<MongoAdminRecord | null> {
  const db = await getMongoDb();
  await db
    .collection<MongoDoc>('admin_users')
    .updateOne(
      { _id: id },
      { $set: { name: account.name, email: account.email.toLowerCase() } },
    );
  return findMongoAdminById(id);
}

export async function updateMongoAdminPassword(
  id: string,
  passwordSalt: string,
  passwordHash: string,
): Promise<boolean> {
  const db = await getMongoDb();
  const result = await db
    .collection<MongoDoc>('admin_users')
    .updateOne({ _id: id }, { $set: { passwordSalt, passwordHash } });
  return result.matchedCount > 0;
}

export async function deleteMongoOtherAdminSessions(
  adminId: string,
  keepToken: string,
): Promise<void> {
  const db = await getMongoDb();
  await db
    .collection<MongoDoc>('sessions')
    .deleteMany({ adminId, _id: { $ne: keepToken } });
}

export interface MongoAdminSession {
  id: string;
  email: string;
  name: string;
}

export async function createMongoSession(
  adminId: string,
  token: string,
  ttlMs: number,
): Promise<void> {
  const db = await getMongoDb();
  const now = Date.now();

  await db.collection<MongoDoc>('sessions').deleteMany({ expiresAt: { $lte: new Date(now) } });
  await db.collection<MongoDoc>('sessions').insertOne({
    _id: token,
    adminId,
    expiresAt: new Date(now + ttlMs),
    createdAt: new Date(now).toISOString(),
  });
}

export async function getMongoSession(
  token: string,
): Promise<MongoAdminSession | null> {
  const db = await getMongoDb();
  const session = await db.collection<MongoDoc>('sessions').findOne({ _id: token });
  if (!session) return null;

  const expiresAt = new Date(session.expiresAt as string | Date | number);
  if (!Number.isFinite(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) {
    await db.collection<MongoDoc>('sessions').deleteOne({ _id: token });
    return null;
  }

  const admin = await db
    .collection<MongoDoc>('admin_users')
    .findOne({ _id: String(session.adminId ?? '') });
  if (!admin) return null;

  return {
    id: String(admin._id ?? ''),
    email: String(admin.email ?? ''),
    name: String(admin.name ?? ''),
  };
}

export async function deleteMongoSession(token: string): Promise<void> {
  const db = await getMongoDb();
  await db.collection<MongoDoc>('sessions').deleteOne({ _id: token });
}

export async function saveMongoContactMessage(
  input: ContactInput,
): Promise<ContactMessage> {
  const db = await getMongoDb();
  const message: ContactMessage = {
    id: randomUUID(),
    ...input,
    createdAt: new Date().toISOString(),
  };

  await db.collection<MongoDoc>('contact_messages').insertOne({
    _id: message.id,
    name: message.name,
    email: message.email,
    subject: message.subject,
    message: message.message,
    createdAt: message.createdAt,
    isRead: false,
  });

  return message;
}

export async function countMongoMessages(): Promise<number> {
  const db = await getMongoDb();
  return db.collection<MongoDoc>('contact_messages').countDocuments();
}

export async function countMongoUnreadMessages(): Promise<number> {
  const db = await getMongoDb();
  return db.collection<MongoDoc>('contact_messages').countDocuments({ isRead: false });
}

export async function listMongoMessages(limit?: number): Promise<AdminMessage[]> {
  const db = await getMongoDb();
  let cursor = db.collection<MongoDoc>('contact_messages').find().sort({ createdAt: -1 });
  if (typeof limit === 'number' && limit > 0) cursor = cursor.limit(limit);

  const docs = await cursor.toArray();
  return docs.map((doc) => ({
    id: String(doc._id ?? ''),
    name: String(doc.name ?? ''),
    email: String(doc.email ?? ''),
    subject: String(doc.subject ?? ''),
    message: String(doc.message ?? ''),
    createdAt: String(doc.createdAt ?? ''),
    read: Boolean(doc.isRead),
  }));
}

export async function setMongoMessageRead(id: string, read: boolean): Promise<boolean> {
  const db = await getMongoDb();
  const result = await db
    .collection<MongoDoc>('contact_messages')
    .updateOne({ _id: id }, { $set: { isRead: read } });
  return result.matchedCount > 0;
}

export async function deleteMongoMessage(id: string): Promise<boolean> {
  const db = await getMongoDb();
  const result = await db.collection<MongoDoc>('contact_messages').deleteOne({ _id: id });
  return result.deletedCount > 0;
}

export async function mongoMessageActivity(days = 7): Promise<DailyMessageCount[]> {
  const db = await getMongoDb();
  const total = Math.max(1, Math.min(31, Math.floor(days)));
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (total - 1));

  const docs = await db
    .collection<MongoDoc>('contact_messages')
    .find({ createdAt: { $gte: start.toISOString() } }, { projection: { createdAt: 1 } })
    .toArray();

  const counts = new Map<string, number>();
  for (const doc of docs) {
    const key = String(doc.createdAt ?? '').slice(0, 10);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }

  return Array.from({ length: total }, (_, index) => {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + index);
    const key = day.toISOString().slice(0, 10);
    return { date: key, count: counts.get(key) ?? 0 };
  });
}
