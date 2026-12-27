'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import type { FieldConfig } from '@/components/admin/admin-form';

const SKILL_FIELDS: FieldConfig[] = [
  { key: 'name', label: 'Name', required: true },
  {
    key: 'category',
    label: 'Category',
    type: 'select',
    options: [
      { label: 'Frontend', value: 'frontend' },
      { label: 'Backend', value: 'backend' },
      { label: 'Database', value: 'database' },
      { label: 'DevOps', value: 'devops' },
      { label: 'Tools', value: 'tools' },
    ],
  },
  { key: 'level', label: 'Proficiency', type: 'number', help: '0–100' },
  { key: 'icon', label: 'Icon class', help: 'Devicon or Font Awesome class.' },
  { key: 'color', label: 'Icon color class', help: 'e.g. text-cyan-400' },
];

const SKILL_EMPTY = {
  name: '',
  icon: 'devicon-react-original',
  color: 'text-cyan-400',
  level: 80,
  category: 'frontend',
};

const GROUP_FIELDS: FieldConfig[] = [
  { key: 'id', label: 'ID', required: true },
  { key: 'title', label: 'Title', required: true },
  { key: 'icon', label: 'Icon class', help: 'Font Awesome, e.g. fas fa-code' },
  { key: 'accent', label: 'Accent class', help: 'e.g. text-brand-400' },
  {
    key: 'items',
    label: 'Items',
    type: 'json',
    span: 2,
    help: 'Array of { "name": string, "level": number }',
  },
];

const GROUP_EMPTY = {
  id: '',
  title: '',
  icon: 'fas fa-code',
  accent: 'text-brand-400',
  items: [] as { name: string; level: number }[],
};

export default function AdminSkillsPage() {
  return (
    <div className="space-y-12">
      <ResourceManager
        title="Skills"
        description="Tech stack cards with category filters."
        resource="skills"
        idKey="name"
        itemLabel="skill"
        searchKeys={['name', 'category']}
        fields={SKILL_FIELDS}
        emptyItem={SKILL_EMPTY}
        columns={[
          { key: 'name', label: 'Name' },
          { key: 'category', label: 'Category' },
          { key: 'level', label: 'Level' },
        ]}
      />

      <ResourceManager
        title="Skill groups"
        description="The proficiency bars shown below the skill cards."
        resource="skill-groups"
        idKey="id"
        itemLabel="skill group"
        searchKeys={['title']}
        fields={GROUP_FIELDS}
        emptyItem={GROUP_EMPTY}
        columns={[
          { key: 'title', label: 'Title' },
          {
            key: 'items',
            label: 'Items',
            render: (item) =>
              Array.isArray(item.items) ? `${item.items.length} entries` : '—',
          },
        ]}
      />
    </div>
  );
}
