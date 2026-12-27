import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="text-7xl font-bold gradient-text">404</div>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 max-w-md text-gray-400">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-cyan-500 px-6 py-3 font-medium text-white transition hover:opacity-90"
        >
          <i className="fas fa-house text-xs" /> Back home
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium transition hover:bg-white/10"
        >
          <i className="fas fa-newspaper text-xs" /> Read articles
        </Link>
      </div>
    </main>
  );
}
