'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import type { FieldConfig } from '@/components/admin/admin-form';

const FIELDS: FieldConfig[] = [
  { key: 'id', label: 'ID', required: true },
  { key: 'period', label: 'Period' },
  { key: 'title', label: 'Title', required: true },
  { key: 'institution', label: 'Institution' },
  { key: 'icon', label: 'Icon class', help: 'Font Awesome, e.g. fas fa-university' },
  { key: 'accent', label: 'Accent class', help: 'Tailwind text color class.' },
  { key: 'gradient', label: 'Gradient classes' },
  { key: 'footerLabel', label: 'Footer label', help: 'e.g. CGPA or Status' },
  { key: 'footerValue', label: 'Footer value' },
  { key: 'footerIcon', label: 'Footer icon class' },
  { key: 'description', label: 'Description', type: 'textarea', span: 2 },
];

const EMPTY = {
  id: '',
  period: '',
  title: '',
  institution: '',
  icon: 'fas fa-graduation-cap',
  accent: 'text-brand-400',
  gradient: 'from-brand-500 to-cyan-500',
  description: '',
  footerLabel: 'Status',
  footerValue: 'Certified',
  footerIcon: 'fas fa-check-circle',
};

export default function AdminEducationPage() {
  return (
    <ResourceManager
      title="Education"
      description="Degrees shown in Academic Background. Entries with a footer icon are treated as certifications and hidden here; manage those in Certifications."
      resource="education"
      idKey="id"
      itemLabel="education entry"
      searchKeys={['title', 'institution', 'period']}
      fields={FIELDS}
      emptyItem={EMPTY}
      columns={[
        { key: 'title', label: 'Title' },
        { key: 'institution', label: 'Institution' },
        { key: 'period', label: 'Period' },
      ]}
    />
  );
}
