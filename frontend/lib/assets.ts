import { publicApiBase } from './api-base';

/**
 * Resolves a stored asset path (for example an uploaded avatar at
 * `/uploads/abc.png`) into a URL the browser can load. Absolute URLs and
 * data/blob URLs are returned unchanged.
 *
 * When no public API base is configured (Vercel services mode), relative
 * upload paths stay relative so they resolve through the deployment's
 * `/uploads` rewrite.
 */
export function assetUrl(value?: string | null): string {
  if (!value) return '';
  if (/^(?:https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value;
  }

  const path = value.startsWith('/') ? value : `/${value}`;
  if (!publicApiBase) return path;
  return `${publicApiBase}${path}`;
}
