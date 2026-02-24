"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg mx-auto">
        {/* Icon */}
        <div className="mb-6 inline-flex p-5 rounded-full bg-ruby-container">
          <AlertTriangle className="size-12 text-ruby" strokeWidth={1.5} />
        </div>

        <h2 className="font-serif text-3xl font-bold text-text mb-3">
          Something Went Wrong
        </h2>
        <p className="text-muted text-lg mb-2">
          An unexpected error occurred while loading this page.
        </p>
        {error.digest && (
          <p className="text-xs text-muted font-mono mb-6">
            Error ID: {error.digest}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg"
          >
            <RotateCcw className="size-5" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container text-text font-medium hover:bg-surface-container-high transition-colors"
          >
            <Home className="size-5" />
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
