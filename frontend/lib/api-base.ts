const configured = process.env.NEXT_PUBLIC_API_URL?.trim();

export const publicApiBase = configured
  ? configured.replace(/\/$/, '')
  : process.env.NODE_ENV === 'development'
    ? 'http://localhost:4000'
    : '';

export function apiPath(path: string): string {
  if (/^(?:https?:)?\/\//i.test(path)) return path;
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return `${publicApiBase}${suffix}`;
}
