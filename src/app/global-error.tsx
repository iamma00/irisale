"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0c0c0e] text-[#f0f0f2] flex items-center justify-center min-h-screen px-4">
        <div className="text-center max-w-lg mx-auto">
          <div className="mb-6 inline-flex p-5 rounded-full bg-[#451525]">
            <AlertTriangle
              className="size-12 text-[#ff6b8a]"
              strokeWidth={1.5}
            />
          </div>
          <h2 className="text-3xl font-bold mb-3">Critical Error</h2>
          <p className="text-[#a1a1aa] text-lg mb-2">
            The application encountered a critical error.
          </p>
          {error.digest && (
            <p className="text-xs text-[#a1a1aa] font-mono mb-6">
              Error ID: {error.digest}
            </p>
          )}
          <button
            onClick={reset}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#52d8a5] text-[#0c0c0e] font-medium hover:bg-[#7ee8b8] transition-colors"
          >
            <RotateCcw className="size-5" />
            Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
