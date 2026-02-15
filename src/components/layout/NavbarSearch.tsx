"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, BookOpen } from "lucide-react";
import { booksData, audiobooksData } from "@/mock-data";

interface SearchResult {
  type: "book" | "audiobook";
  title: string;
  subtitle?: string;
  href: string;
}

const NavbarSearch = () => {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const searchResults: SearchResult[] = [];

    booksData.slice(0, 3).forEach((book) => {
      if (
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q)
      ) {
        searchResults.push({
          type: "book",
          title: book.title,
          subtitle: book.author,
          href: `/books/${book.slug}`,
        });
      }
    });

    audiobooksData.slice(0, 3).forEach((audio) => {
      if (
        audio.title.toLowerCase().includes(q) ||
        audio.author.toLowerCase().includes(q)
      ) {
        searchResults.push({
          type: "audiobook",
          title: audio.title,
          subtitle: audio.author,
          href: `/audiobooks/${audio.slug}`,
        });
      }
    });

    setResults(searchResults.slice(0, 5));
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setIsOpen(false);
      setQuery("");
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="relative hidden md:flex flex-1 max-w-sm lg:max-w-md">
      <form onSubmit={handleSearch} className="w-full">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder="Search books, authors..."
            className="w-full px-4 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-secondary-dark hover:text-primary transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          {isOpen && results.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg shadow-lg z-50">
              {results.map((result, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    router.push(result.href);
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors border-b border-border dark:border-border-dark last:border-0 flex items-center gap-3"
                >
                  <BookOpen className="w-4 h-4 text-primary" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {result.title}
                    </p>
                    {result.subtitle && (
                      <p className="text-xs text-text-secondary dark:text-text-secondary-dark truncate">
                        {result.subtitle}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </form>

      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
};

export default NavbarSearch;
