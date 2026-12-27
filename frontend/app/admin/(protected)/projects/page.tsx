'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import { assetUrl } from '@/lib/assets';
import type { FieldConfig } from '@/components/admin/admin-form';

const FIELDS: FieldConfig[] = [
  { key: 'id', label: 'Slug / ID', required: true, help: 'Unique identifier.' },
  { key: 'title', label: 'Title', required: true },
  {
    key: 'category',
    label: 'Category',
    type: 'select',
    options: [
      { label: 'Web app', value: 'web' },
      { label: 'Mobile', value: 'mobile' },
      { label: 'AI / ML', value: 'ai' },
      { label: 'SaaS', value: 'saas' },
    ],
  },
  { key: 'description', label: 'Description', type: 'textarea', span: 2 },
  { key: 'tags', label: 'Tech tags', type: 'tags', span: 2, help: 'Comma separated.' },
  {
    key: 'imageUrl',
    label: 'Project image',
    type: 'image',
    span: 2,
    help: 'Shown on the project card. A 16:9 image works best; the gradient and icon remain as fallback.',
  },
  {
    key: 'gradient',
    label: 'Gradient classes',
    help: 'Tailwind classes, e.g. from-brand-600 to-cyan-500',
  },
  { key: 'icon', label: 'Icon class', help: 'Font Awesome, e.g. fa-brain' },
  { key: 'featured', label: 'Featured project', type: 'checkbox' },
  { key: 'github', label: 'GitHub URL' },
  { key: 'demo', label: 'Live demo URL' },
];

const EMPTY = {
  id: '',
  title: '',
  description: '',
  category: 'web',
  tags: [] as string[],
  gradient: 'from-brand-600 to-cyan-500',
  icon: 'fa-code',
  imageUrl: '',
  featured: false,
  github: '#',
  demo: '#',
};

export default function AdminProjectsPage() {
  return (
    <ResourceManager
      title="Projects"
      description="The Featured Work grid on the home page."
      resource="projects"
      idKey="id"
      itemLabel="project"
      searchKeys={['title', 'category', 'description']}
      fields={FIELDS}
      emptyItem={EMPTY}
      columns={[
        {
          key: 'imageUrl',
          label: 'Image',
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
        { key: 'tags', label: 'Tags' },
        { key: 'featured', label: 'Featured' },
      ]}
    />
  );
}
