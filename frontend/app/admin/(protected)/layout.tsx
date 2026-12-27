import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { AdminGuard } from '@/components/admin/AdminGuard';
import { getProfile } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin',
  description: 'Portfolio admin console.',
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const profile = await getProfile();
  return <AdminGuard portfolioName={profile.name}>{children}</AdminGuard>;
}
