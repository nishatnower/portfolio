import { blocksToHtml, isRichTextEmpty } from '@/lib/blog-html';
import type { ContentBlock } from '@/lib/types';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'checkbox'
  | 'select'
  | 'tags'
  | 'stringList'
  | 'json'
  | 'avatar'
  | 'image'
  | 'techList'
  | 'richText';

export interface FieldConfig {
  key: string;
  label: string;
  type?: FieldType;
  options?: { label: string; value: string }[];
  placeholder?: string;
  help?: string;
  required?: boolean;
  span?: 1 | 2;
  emptyJson?: string;
  fallbackKey?: string;
  hidden?: boolean;
}

export interface DraftState {
  values: Record<string, unknown>;
  json: Record<string, string>;
}

export function itemToDraft(
  item: Record<string, unknown>,
  fields: FieldConfig[],
): DraftState {
  const values: Record<string, unknown> = {};
  const json: Record<string, string> = {};

  for (const field of fields) {
    const raw = item[field.key];

    switch (field.type) {
      case 'json': {
        const fallback = field.emptyJson ?? '[]';
        json[field.key] = raw == null ? fallback : JSON.stringify(raw, null, 2);
        break;
      }
      case 'tags':
        values[field.key] = Array.isArray(raw) ? raw.join(', ') : raw ? String(raw) : '';
        break;
      case 'stringList':
        values[field.key] = Array.isArray(raw) ? raw.join('\n') : '';
        break;
      case 'techList':
        values[field.key] = Array.isArray(raw)
          ? raw
              .filter(
                (item): item is Record<string, unknown> =>
                  Boolean(item) && typeof item === 'object',
              )
              .map((item) => ({
                name: String(item.name ?? ''),
                icon: String(item.icon ?? ''),
                color: String(item.color ?? 'text-cyan-400'),
              }))
          : [];
        break;
      case 'richText': {
        const html = typeof raw === 'string' ? raw : '';
        const fallback = field.fallbackKey ? item[field.fallbackKey] : null;
        values[field.key] = html.trim()
          ? html
          : blocksToHtml(Array.isArray(fallback) ? (fallback as ContentBlock[]) : []);
        break;
      }
      case 'checkbox':
        values[field.key] = Boolean(raw);
        break;
      case 'number':
        values[field.key] = raw == null || raw === '' ? '' : Number(raw);
        break;
      default:
        values[field.key] = raw == null ? '' : String(raw);
    }
  }

  return { values, json };
}

export interface DraftResult {
  data: Record<string, unknown>;
  errors: Record<string, string>;
}

export function draftToItem(draft: DraftState, fields: FieldConfig[]): DraftResult {
  const data = { ...draft.values };
  const errors: Record<string, string> = {};

  for (const field of fields) {
    if (field.type === 'json') {
      const raw = draft.json[field.key] ?? '';
      if (raw.trim() === '') {
        try {
          data[field.key] = JSON.parse(field.emptyJson ?? '[]');
        } catch {
          data[field.key] = [];
        }
        continue;
      }
      try {
        data[field.key] = JSON.parse(raw);
      } catch {
        errors[field.key] = 'Invalid JSON';
      }
      continue;
    }

    if (field.type === 'tags') {
      const value = String(draft.values[field.key] ?? '');
      data[field.key] = value
        .split(',')
        .map((entry) => entry.trim())
        .filter(Boolean);
      continue;
    }

    if (field.type === 'stringList') {
      const value = String(draft.values[field.key] ?? '');
      data[field.key] = value
        .split('\n')
        .map((entry) => entry.trim())
        .filter(Boolean);
      continue;
    }

    if (field.type === 'richText') {
      const html = String(draft.values[field.key] ?? '');
      data[field.key] = html;
      if (field.required && isRichTextEmpty(html)) {
        errors[field.key] = 'Write some article content';
      }
      continue;
    }

    if (field.type === 'techList') {
      const raw = draft.values[field.key];
      const items = Array.isArray(raw) ? raw : [];
      const cleaned = items
        .filter(
          (item): item is Record<string, unknown> =>
            Boolean(item) && typeof item === 'object',
        )
        .map((item) => ({
          name: String(item.name ?? '').trim(),
          icon: String(item.icon ?? '').trim(),
          color: String(item.color ?? '').trim(),
        }));

      data[field.key] = cleaned;

      if (cleaned.length === 0) {
        errors[field.key] = 'Add at least one technology';
      } else if (cleaned.length > 6) {
        errors[field.key] = 'Keep the hero stack to 6 technologies or fewer';
      } else if (cleaned.some((item) => !item.name || !item.icon || !item.color)) {
        errors[field.key] = 'Fill in every technology name, icon and color';
      }
      continue;
    }

    if (field.type === 'number') {
      const value = draft.values[field.key];
      const numeric = Number(value);
      if (value === '' || Number.isNaN(numeric)) {
        data[field.key] = 0;
        if (field.required) errors[field.key] = 'Required';
      } else {
        data[field.key] = numeric;
      }
      continue;
    }

    if (field.type === 'checkbox') {
      data[field.key] = Boolean(draft.values[field.key]);
      continue;
    }

    const value = String(draft.values[field.key] ?? '');
    data[field.key] = value;
    if (field.required && value.trim() === '') {
      errors[field.key] = 'Required';
    }
  }

  return { data, errors };
}

export function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
}
