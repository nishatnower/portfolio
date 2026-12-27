import Link from 'next/link';

export default function BlogNotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="text-7xl font-bold gradient-text">404</div>
      <h1 className="mt-4 text-2xl font-bold">Article not found</h1>
      <p className="mt-2 max-w-md text-gray-400">
        The article you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/#blog"
        className="mt-6 inline-flex items-center gap-2 rounded-xl glass px-6 py-3 font-medium transition hover:bg-white/10"
      >
        <i className="fas fa-arrow-left text-xs" /> Back to blog
      </Link>
    </main>
  );
}
