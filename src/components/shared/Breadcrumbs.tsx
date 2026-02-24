"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const ROUTE_LABELS: Record<string, string> = {
  books: "Seerat Books",
  audiobooks: "Audiobooks",
  search: "Search",
  contact: "Contact",
  about: "About",
  contribute: "Contribute",
  categories: "Categories",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  "design-system": "Design System",
};

interface BreadcrumbsProps {
  /** Optional override for last segment label (e.g., book title) */
  currentLabel?: string;
  className?: string;
}

export function Breadcrumbs({
  currentLabel,
  className = "",
}: BreadcrumbsProps) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const crumbs = segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const isLast = index === segments.length - 1;
    const label =
      isLast && currentLabel
        ? currentLabel
        : ROUTE_LABELS[segment] ||
          decodeURIComponent(segment).replace(/-/g, " ");

    return { href, label, isLast };
  });

  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-1.5 text-sm overflow-x-auto scrollbar-none ${className}`}
    >
      <Link
        href="/"
        className="flex items-center gap-1 text-muted hover:text-text transition-colors shrink-0"
      >
        <Home className="size-3.5" />
        <span className="sr-only sm:not-sr-only">Home</span>
      </Link>

      {crumbs.map(({ href, label, isLast }) => (
        <span key={href} className="flex items-center gap-1.5 min-w-0">
          <ChevronRight className="size-3.5 text-muted shrink-0" />
          {isLast ? (
            <span
              className="text-text font-medium truncate max-w-[200px]"
              aria-current="page"
            >
              {label}
            </span>
          ) : (
            <Link
              href={href}
              className="text-muted hover:text-text transition-colors truncate max-w-[160px] capitalize"
            >
              {label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
