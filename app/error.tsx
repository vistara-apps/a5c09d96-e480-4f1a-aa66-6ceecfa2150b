'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center glass-card p-8 max-w-md mx-4 rounded-xl">
        <h2 className="text-2xl font-bold text-text-primary mb-4">
          Oops! Something went wrong
        </h2>
        <p className="text-text-secondary mb-6">
          Don't worry, even awesome things sometimes need a second try.
        </p>
        <button
          onClick={reset}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
