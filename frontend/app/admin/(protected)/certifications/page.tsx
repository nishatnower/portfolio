'use client';

import { ResourceManager } from '@/components/admin/ResourceManager';
import { assetUrl } from '@/lib/assets';
import type { FieldConfig } from '@/components/admin/admin-form';

const FIELDS: FieldConfig[] = [
  { key: 'id', label: 'Slug / ID', required: true, help: 'Unique identifier.' },
  { key: 'title', label: 'Title', required: true },
  { key: 'issuer', label: 'Issuer', required: true },
  { key: 'date', label: 'Date', help: 'e.g. 2024 or March 2024' },
  {
    key: 'description',
    label: 'Description',
    type: 'textarea',
    span: 2,
    help: 'A short summary of what the credential validates.',
  },
  {
    key: 'imageUrl',
    label: 'Certificate image',
    type: 'image',
    span: 2,
    help: 'Upload a certificate or badge image. A gradient and icon are used as fallback.',
  },
  { key: 'credentialUrl', label: 'Credential URL', help: 'Public verification link.' },
  { key: 'credentialId', label: 'Credential ID' },
  { key: 'skills', label: 'Skills', type: 'tags', span: 2, help: 'Comma separated.' },
  { key: 'icon', label: 'Icon class', help: 'Font Awesome, e.g. fas fa-certificate' },
  { key: 'gradient', label: 'Gradient classes' },
];

const EMPTY = {
  id: '',
  title: '',
  issuer: '',
  date: '',
  description: '',
  imageUrl: '',
  credentialUrl: '',
  credentialId: '',
  skills: [] as string[],
  icon: 'fas fa-certificate',
  gradient: 'from-brand-600 to-cyan-500',
};

export default function AdminCertificationsPage() {
  return (
    <ResourceManager
      title="Certifications"
      description="Professional credentials shown between Education and Skills on the home page."
      resource="certifications"
      idKey="id"
      itemLabel="certification"
      searchKeys={['title', 'issuer', 'date', 'description']}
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
        { key: 'issuer', label: 'Issuer' },
        { key: 'date', label: 'Date' },
        { key: 'skills', label: 'Skills' },
      ]}
    />
  );
}
