import { apiPath } from './api-base';

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}

export interface AdminMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface DailyMessageCount {
  date: string;
  count: number;
}

export interface AdminStats {
  projects: number;
  skills: number;
  skillGroups: number;
  experience: number;
  education: number;
  certifications: number;
  blog: number;
  repos: number;
  featuredProjects: number;
  skillsByCategory: Record<string, number>;
  messages: number;
  unreadMessages: number;
  messagesByDay: DailyMessageCount[];
  recentMessages: AdminMessage[];
}

export interface ValidationIssue {
  field: string;
  message: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly issues?: ValidationIssue[],
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

interface Payload<T> {
  data?: T;
  error?: string;
  message?: string;
  issues?: ValidationIssue[];
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(apiPath(path), {
    ...init,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await res.json().catch(() => null)) as Payload<T> | null;

  if (!res.ok) {
    const detail =
      payload?.issues?.[0]?.message ?? payload?.error ?? `Request failed (${res.status})`;
    throw new ApiError(detail, res.status, payload?.issues);
  }

  return (payload?.data ?? (payload as T)) as T;
}

export const adminApi = {
  login(email: string, password: string): Promise<AdminUser> {
    return request<AdminUser>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  logout(): Promise<{ ok: boolean }> {
    return request<{ ok: boolean }>('/api/admin/logout', { method: 'POST' });
  },

  me(): Promise<AdminUser> {
    return request<AdminUser>('/api/admin/me');
  },

  updateAccount(input: {
    name: string;
    email: string;
    currentPassword: string;
  }): Promise<AdminUser> {
    return request<AdminUser>('/api/admin/account', {
      method: 'PUT',
      body: JSON.stringify(input),
    });
  },

  changePassword(input: {
    currentPassword: string;
    newPassword: string;
  }): Promise<{ ok: boolean }> {
    return request<{ ok: boolean }>('/api/admin/account/password', {
      method: 'PUT',
      body: JSON.stringify(input),
    });
  },

  stats(): Promise<AdminStats> {
    return request<AdminStats>('/api/admin/stats');
  },

  list<T>(resource: string): Promise<T[]> {
    return request<T[]>(`/api/admin/${resource}`);
  },

  create<T>(resource: string, data: unknown): Promise<T> {
    return request<T>(`/api/admin/${resource}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update<T>(resource: string, id: string, data: unknown): Promise<T> {
    return request<T>(`/api/admin/${resource}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  remove(resource: string, id: string): Promise<{ id: string }> {
    return request<{ id: string }>(`/api/admin/${resource}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  getSingleton<T>(resource: string): Promise<T> {
    return request<T>(`/api/admin/${resource}`);
  },

  updateSingleton<T>(resource: string, data: unknown): Promise<T> {
    return request<T>(`/api/admin/${resource}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async uploadImage(file: File): Promise<string> {
    const res = await fetch(apiPath('/api/admin/uploads'), {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': file.type || 'application/octet-stream',
      },
      body: file,
    });

    const payload = (await res.json().catch(() => null)) as Payload<{ url?: string }> | null;
    if (!res.ok) {
      throw new ApiError(
        payload?.issues?.[0]?.message ??
          payload?.error ??
          `Upload failed (${res.status})`,
        res.status,
        payload?.issues,
      );
    }

    const url = payload?.data?.url;
    if (!url) throw new ApiError('Upload failed: the server did not return a URL', 500);
    return url;
  },

  messages(): Promise<AdminMessage[]> {
    return request<AdminMessage[]>('/api/admin/messages');
  },

  messageRead(id: string, read: boolean): Promise<{ id: string; read: boolean }> {
    return request<{ id: string; read: boolean }>(
      `/api/admin/messages/${encodeURIComponent(id)}/read`,
      { method: 'PATCH', body: JSON.stringify({ read }) },
    );
  },

  messageRemove(id: string): Promise<{ id: string }> {
    return request<{ id: string }>(`/api/admin/messages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },
};
