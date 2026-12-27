import type { Metadata } from 'next';
import { Background } from '@/components/layout/Background';
import { LoginForm } from '@/components/admin/LoginForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Login',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <>
      <Background />
      <main className="relative flex min-h-screen items-center justify-center px-4 py-10 supports-[height:100svh]:min-h-[100svh] sm:py-16">
        <LoginForm />
      </main>
    </>
  );
}
