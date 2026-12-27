import type { Request, Response } from 'express';
import {
  getBlogPost as findBlogPost,
  getGithub as readGithub,
  getItem,
  getPortfolioData,
  getProfile as readProfile,
  listItems,
} from '../db/repositories.js';

function positiveInt(value: unknown, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1) return fallback;
  return Math.min(Math.trunc(parsed), max);
}

export async function getPortfolio(req: Request, res: Response): Promise<void> {
  const blogLimit = positiveInt(req.query.blogLimit, 0, 24) || undefined;
  res.json({ data: await getPortfolioData(blogLimit) });
}

export async function getProfile(_req: Request, res: Response): Promise<void> {
  res.json({ data: await readProfile() });
}

export async function getSkills(_req: Request, res: Response): Promise<void> {
  const [skills, skillGroups] = await Promise.all([
    listItems('skills'),
    listItems('skill-groups'),
  ]);
  res.json({ data: { skills, skillGroups } });
}

export async function getProjects(req: Request, res: Response): Promise<void> {
  const { category } = req.query;
  const projects = await listItems('projects');
  const data =
    typeof category === 'string' && category !== 'all'
      ? projects.filter((project) => project.category === category)
      : projects;
  res.json({ data });
}

export async function getProject(req: Request, res: Response): Promise<void> {
  const project = await getItem('projects', String(req.params.id ?? ''));

  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }

  res.json({ data: project });
}

export async function getExperience(_req: Request, res: Response): Promise<void> {
  res.json({ data: await listItems('experience') });
}

export async function getEducation(_req: Request, res: Response): Promise<void> {
  res.json({ data: await listItems('education') });
}

export async function getCertifications(_req: Request, res: Response): Promise<void> {
  res.json({ data: await listItems('certifications') });
}

export async function getBlog(req: Request, res: Response): Promise<void> {
  const page = positiveInt(req.query.page, 1);
  const limit = positiveInt(req.query.limit, 9, 24);
  const posts = await listItems('blog');
  const total = posts.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * limit;

  res.json({
    data: posts.slice(start, start + limit),
    meta: {
      page: safePage,
      limit,
      total,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1,
    },
  });
}

export async function getBlogPost(req: Request, res: Response): Promise<void> {
  const post = await findBlogPost(String(req.params.id ?? ''));

  if (!post) {
    res.status(404).json({ error: 'Article not found' });
    return;
  }

  res.json({ data: post });
}

export async function getRepos(_req: Request, res: Response): Promise<void> {
  const [repos, stats] = await Promise.all([listItems('repos'), readGithub()]);
  res.json({ data: { repos, stats } });
}
