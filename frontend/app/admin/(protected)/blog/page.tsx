'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import { assetUrl } from '@/lib/assets';
import type { FieldConfig } from '@/components/admin/admin-form';

const FIELDS: FieldConfig[] = [
  { key: 'id', label: 'Slug / ID', required: true, help: 'Used in /blog/<id>.' },
  { key: 'title', label: 'Title', required: true },
  { key: 'category', label: 'Category' },
  { key: 'date', label: 'Date', help: 'Free text, e.g. Dec 5, 2026' },
  { key: 'readTime', label: 'Read time', help: 'e.g. 8 min read' },
  { key: 'author', label: 'Author' },
  { key: 'categoryIcon', label: 'Category icon class' },
  { key: 'categoryAccent', label: 'Category accent class' },
  { key: 'icon', label: 'Cover icon class' },
  { key: 'gradient', label: 'Gradient classes' },
  { key: 'url', label: 'URL', help: 'Optional. Cards always link to /blog/<id>.' },
  { key: 'excerpt', label: 'Excerpt', type: 'textarea', span: 2 },
  {
    key: 'imageUrl',
    label: 'Cover image / thumbnail',
    type: 'image',
    span: 2,
    help: 'Shown on the blog card and article page. A 16:9 image works best.',
  },
  { key: 'tags', label: 'Tags', type: 'tags', span: 2, help: 'Comma separated.' },
  {
    key: 'contentHtml',
    label: 'Article content',
    type: 'richText',
    span: 2,
    required: true,
    fallbackKey: 'content',
    help: 'Write and format the article with the rich text editor. Add headings, lists, code, quotes and inline images.',
  },
  {
    key: 'content',
    label: 'Legacy blocks',
    type: 'json',
    emptyJson: '[]',
    hidden: true,
  },
];

const EMPTY = {
  id: '',
  title: '',
  excerpt: '',
  category: 'Engineering',
  categoryIcon: 'fas fa-folder',
  categoryAccent: 'text-brand-400',
  date: '',
  readTime: '5 min read',
  gradient: 'from-brand-600 to-cyan-500',
  icon: 'fas fa-brain',
  author: 'Alex Morgan',
  url: '/blog/',
  imageUrl: '',
  tags: [] as string[],
  content: [] as unknown[],
  contentHtml: '',
};

export default function AdminBlogPage() {
  return (
    <ResourceManager
      title="Blog"
      description="Articles shown on the home page and rendered at /blog/<id>."
      resource="blog"
      idKey="id"
      itemLabel="article"
      searchKeys={['title', 'category', 'excerpt']}
      fields={FIELDS}
      emptyItem={EMPTY}
      columns={[
        {
          key: 'imageUrl',
          label: 'Cover',
          render: (item) => {
            const image = String(item.imageUrl ?? '');
            return image ? (
              <span
                className="block h-10 w-16 rounded-lg border border-white/10 bg-cover bg-center"
                style={{ backgroundImage: `url(${assetUrl(image)})` }}
                aria-hidden="true"
              />
            ) : (
              <span className="text-gray-500">—</span>
            );
          },
        },
        { key: 'title', label: 'Title' },
        { key: 'category', label: 'Category' },
        { key: 'date', label: 'Date' },
        {
          key: 'contentHtml',
          label: 'Content',
          render: (item) => {
            const html = String(item.contentHtml ?? '');
            if (html.trim()) return 'Rich text';
            return Array.isArray(item.content) && item.content.length > 0
              ? `${item.content.length} legacy blocks`
              : '—';
          },
        },
      ]}
    />
  );
}
