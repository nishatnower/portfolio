'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import type { FieldConfig } from '@/components/admin/admin-form';

const FIELDS: FieldConfig[] = [
  { key: 'id', label: 'ID', required: true },
  { key: 'period', label: 'Period', help: 'e.g. 2023 — Present' },
  { key: 'role', label: 'Role', required: true },
  { key: 'company', label: 'Company', required: true },
  { key: 'companyAccent', label: 'Company accent', help: 'Tailwind text color class.' },
  { key: 'type', label: 'Type', help: 'Full-time, Internship, Contract...' },
  { key: 'mode', label: 'Mode', help: 'Remote, Hybrid, On-site...' },
  { key: 'icon', label: 'Icon class', help: 'Font Awesome, e.g. fas fa-laptop-code' },
  { key: 'gradient', label: 'Gradient classes' },
  { key: 'description', label: 'Description', type: 'textarea', span: 2 },
  { key: 'tags', label: 'Tags', type: 'tags', span: 2, help: 'Comma separated.' },
];

const EMPTY = {
  id: '',
  period: '',
  role: '',
  company: '',
  companyAccent: 'text-brand-400',
  icon: 'fas fa-briefcase',
  gradient: 'from-brand-500 to-cyan-500',
  type: 'Full-time',
  mode: 'Remote',
  description: '',
  tags: [] as string[],
};

export default function AdminExperiencePage() {
  return (
    <ResourceManager
      title="Experience"
      description="The professional timeline in the Journey section."
      resource="experience"
      idKey="id"
      itemLabel="experience entry"
      searchKeys={['role', 'company', 'period']}
      fields={FIELDS}
      emptyItem={EMPTY}
      columns={[
        { key: 'role', label: 'Role' },
        { key: 'company', label: 'Company' },
        { key: 'period', label: 'Period' },
        { key: 'type', label: 'Type' },
      ]}
    />
  );
}
