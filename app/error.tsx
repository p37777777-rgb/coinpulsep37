'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[ErrorBoundary]', error);
  }, [error]);

  return (
    <main className="main-container">
      <section className="home-grid">
        <div className="w-full xl:col-span-2 px-2 py-6 bg-dark-500 rounded-xl flex flex-col items-center justify-center gap-4">
          <p className="text-red-500 text-lg font-semibold">
            Something went wrong
          </p>
          <p className="text-purple-100 text-sm">
            {error.message || 'An unexpected error occurred'}
          </p>
          <button
            onClick={reset}
            className="px-4 py-2 bg-purple-600 text-purple-100 rounded-lg hover:bg-purple-600/80 transition-colors cursor-pointer"
          >
            Try again
          </button>
        </div>
      </section>
    </main>
  );
}