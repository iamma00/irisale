import Link from "next/link";
import { BookOpen, Home, Search, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg mx-auto">
        {/* Animated 404 number */}
        <div className="relative mb-8">
          <h1 className="text-[10rem] font-serif font-bold leading-none bg-gradient-to-br from-emerald via-sapphire to-amethyst bg-clip-text text-transparent select-none opacity-20">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-6 rounded-full bg-surface-container shadow-lg">
              <BookOpen className="size-16 text-primary" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Message */}
        <h2 className="font-serif text-3xl font-bold text-text mb-3">
          Page Not Found
        </h2>
        <p className="text-muted text-lg mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us guide you back to the library.
        </p>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg"
          >
            <Home className="size-5" />
            Go Home
          </Link>
          <Link
            href="/books"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container text-text font-medium hover:bg-surface-container-high transition-colors"
          >
            <BookOpen className="size-5" />
            Browse Books
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container text-text font-medium hover:bg-surface-container-high transition-colors"
          >
            <Search className="size-5" />
            Search
          </Link>
        </div>

        {/* Helpful suggestion */}
        <div className="mt-12 p-4 rounded-xl bg-emerald-tint border border-border">
          <p className="text-sm text-muted">
            Looking for something specific?{" "}
            <Link
              href="/search"
              className="text-primary font-medium hover:underline inline-flex items-center gap-1"
            >
              Try our search <ArrowRight className="size-3" />
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
