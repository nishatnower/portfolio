import { blog as fallbackBlog, portfolio as fallbackData, profile as fallbackProfile } from './data';
import type { BlogPost, PaginationMeta, PortfolioData, Profile, Project } from './types';

const API_URL = (() => {
  const bound = process.env.BACKEND_URL?.trim();
  if (bound) return bound.replace(/\/$/, '');
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) return configured.replace(/\/$/, '');
  return 'http://localhost:4000';
})();

async function fetchJson<T>(path: string, timeoutMs = 3000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_URL}${path}`, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });

    if (!res.ok) return null;

    const json = (await res.json()) as { data?: T };
    return json.data ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Loads the public profile used for branding, navigation and page metadata.
 */
export async function getProfile(): Promise<Profile> {
  const data = await fetchJson<Profile>('/api/profile');
  return data ?? fallbackProfile;
}

/**
 * Loads the portfolio payload from the backend API. The home page only needs
 * a blog preview; the archive page handles the full paginated list.
 * Falls back to bundled content so the site always renders.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  const data = await fetchJson<PortfolioData>('/api/portfolio?blogLimit=6');
  return data ?? { ...fallbackData, blog: fallbackData.blog.slice(0, 6) };
}

/**
 * Loads a bounded set of recent blog posts for related-article lists.
 */
export async function getBlogPosts(limit = 24): Promise<BlogPost[]> {
  const data = await fetchJson<BlogPost[]>(`/api/blog?limit=${limit}`);
  return data ?? fallbackBlog;
}

export interface BlogPage {
  posts: BlogPost[];
  meta: PaginationMeta;
}

/**
 * Loads one page of the blog archive. Falls back to client-side slicing of
 * bundled content when the API is unreachable.
 */
export async function getBlogPage(page = 1, limit = 9): Promise<BlogPage> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch(`${API_URL}/api/blog?page=${page}&limit=${limit}`, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });

    if (res.ok) {
      const json = (await res.json()) as {
        data?: BlogPost[];
        meta?: PaginationMeta;
      };
      if (json.data && json.meta) {
        return { posts: json.data, meta: json.meta };
      }
    }
  } catch {
    // Fall through to bundled content.
  } finally {
    clearTimeout(timer);
  }

  const safeLimit = Math.max(1, Math.trunc(limit));
  const total = fallbackBlog.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.min(Math.max(1, Math.trunc(page)), totalPages);
  const start = (safePage - 1) * safeLimit;

  return {
    posts: fallbackBlog.slice(start, start + safeLimit),
    meta: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1,
    },
  };
}

/**
 * Loads projects for related-work lists and navigation.
 */
export async function getProjects(): Promise<Project[]> {
  const data = await fetchJson<Project[]>('/api/projects');
  return data ?? fallbackData.projects;
}

/**
 * Loads a single project by id, falling back to bundled content.
 */
export async function getProject(id: string): Promise<Project | null> {
  const data = await fetchJson<Project>(`/api/projects/${encodeURIComponent(id)}`);
  if (data) return data;
  return fallbackData.projects.find((project) => project.id === id) ?? null;
}

/**
 * Loads a single blog post by id/slug, falling back to bundled content.
 */
export async function getBlogPost(id: string): Promise<BlogPost | null> {
  const data = await fetchJson<BlogPost>(`/api/blog/${encodeURIComponent(id)}`);
  if (data) return data;
  return fallbackBlog.find((post) => post.id === id) ?? null;
}

export const apiBaseUrl = API_URL;
