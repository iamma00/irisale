"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, BookOpen, Users, Tags } from "lucide-react";
import { booksData, audiobooksData, languages } from "@/mock-data";
import { useLanguage } from "@/providers/LanguageProvider";

interface SearchResult {
  type: "book" | "audiobook" | "author" | "category";
  title: string;
  subtitle?: string;
  href: string;
  icon: React.ReactNode;
}

const NavbarSearch = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const searchResults: SearchResult[] = [];

    // Search books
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
          icon: <BookOpen className="w-4 h-4" />,
        });
      }
    });

    // Search audiobooks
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
          icon: <BookOpen className="w-4 h-4" />,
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

  return (
    <div className="relative flex-1 max-w-md lg:flex hidden">
      <form onSubmit={handleSearch} className="w-full">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsOpen(true)}
            placeholder={t("search.placeholder")}
            className="w-full px-4 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary dark:text-text-secondary-dark hover:text-primary transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Search Suggestions */}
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
                  <div className="text-primary">{result.icon}</div>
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
              <button
                type="submit"
                className="w-full px-4 py-2 text-left hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors text-sm font-medium text-primary border-t border-border dark:border-border-dark"
              >
                {t("search.advanced")}
              </button>
            </div>
          )}
        </div>
      </form>

      {/* Close on blur */}
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
};

export default NavbarSearch;
