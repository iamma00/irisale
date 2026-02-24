"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  BookOpen,
  Headphones,
  ArrowRight,
  Command,
} from "lucide-react";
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
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard shortcut: Ctrl+K or Cmd+K to focus
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleGlobalKey);
    return () => document.removeEventListener("keydown", handleGlobalKey);
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const q = query.toLowerCase();
    const searchResults: SearchResult[] = [];

    booksData.forEach((book) => {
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

    audiobooksData.forEach((audio) => {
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

    setResults(searchResults.slice(0, 6));
    setActiveIndex(-1);
  }, [query]);

  const handleSelect = useCallback(
    (href: string) => {
      router.push(href);
      setIsOpen(false);
      setQuery("");
      inputRef.current?.blur();
    },
    [router],
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === "Enter") {
      if (activeIndex >= 0 && results[activeIndex]) {
        handleSelect(results[activeIndex].href);
      } else if (query.trim()) {
        router.push(`/search?q=${encodeURIComponent(query)}`);
        setIsOpen(false);
        setQuery("");
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  if (!mounted) return null;

  return (
    <div
      className="relative hidden md:flex flex-1 max-w-sm lg:max-w-md"
      ref={containerRef}
    >
      <div className="relative w-full group">
        <div
          className={`
            relative flex items-center w-full rounded-xl border
            transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]
            ${
              isFocused
                ? "bg-surface dark:bg-surface-dark border-primary/50 shadow-[0_0_0_3px_rgba(6,104,74,0.1)] dark:shadow-[0_0_0_3px_rgba(82,216,165,0.1)]"
                : "bg-surface-container/50 dark:bg-surface-container/50 border-transparent hover:bg-surface-container hover:border-border/50"
            }
          `}
        >
          <Search
            className={`absolute left-3 w-4 h-4 transition-colors duration-300 ${
              isFocused ? "text-primary" : "text-muted"
            }`}
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              setIsFocused(true);
              if (results.length > 0) setIsOpen(true);
            }}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Search books, authors..."
            className="w-full pl-10 pr-16 py-2.5 bg-transparent text-sm text-text placeholder:text-muted focus:outline-none"
            role="combobox"
            aria-expanded={isOpen && results.length > 0}
            aria-haspopup="listbox"
          />
          {/* Keyboard shortcut hint */}
          {!isFocused && !query && (
            <div className="absolute right-3 flex items-center gap-0.5 pointer-events-none">
              <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-surface-container-high/80 dark:bg-surface-container-highest/60 text-muted text-[10px] font-medium rounded-md border border-border/50">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </div>
          )}
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setResults([]);
                inputRef.current?.focus();
              }}
              className="absolute right-3 w-5 h-5 flex items-center justify-center rounded-full bg-surface-container-high hover:bg-surface-container-highest text-muted hover:text-text transition-colors text-xs"
            >
              ✕
            </button>
          )}
        </div>

        {/* Results dropdown */}
        {isOpen && results.length > 0 && (
          <div
            className="absolute top-full left-0 right-0 mt-2 bg-surface dark:bg-surface-dark/95 border border-border dark:border-border-dark rounded-2xl shadow-xl backdrop-blur-xl overflow-hidden z-50 animate-dropdown-enter"
            role="listbox"
          >
            <div className="px-3 pt-3 pb-1.5 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-widest text-muted font-semibold">
                {results.length} Result{results.length !== 1 ? "s" : ""}
              </p>
              <p className="text-[10px] text-muted">
                ↑↓ Navigate &middot; ↵ Select
              </p>
            </div>
            {results.map((result, idx) => (
              <button
                key={idx}
                type="button"
                role="option"
                aria-selected={activeIndex === idx}
                onClick={() => handleSelect(result.href)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 text-left
                  transition-all duration-150 ease-[cubic-bezier(0.2,0,0,1)]
                  ${
                    activeIndex === idx
                      ? "bg-primary/8 dark:bg-primary/12"
                      : "hover:bg-surface-container-high/60"
                  }
                `}
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg ${
                    result.type === "book"
                      ? "bg-emerald-tint text-primary"
                      : "bg-amethyst-tint text-amethyst"
                  }`}
                >
                  {result.type === "book" ? (
                    <BookOpen className="w-4 h-4" />
                  ) : (
                    <Headphones className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate text-text">
                    {result.title}
                  </p>
                  {result.subtitle && (
                    <p className="text-xs text-muted truncate">
                      {result.subtitle}
                    </p>
                  )}
                </div>
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${
                    result.type === "book"
                      ? "bg-emerald-tint text-primary"
                      : "bg-amethyst-tint text-amethyst"
                  }`}
                >
                  {result.type === "book" ? "Book" : "Audio"}
                </span>
                {activeIndex === idx && (
                  <ArrowRight className="w-3 h-3 text-muted" />
                )}
              </button>
            ))}
            <div className="px-3 py-2 border-t border-border/50">
              <button
                onClick={() => {
                  if (query.trim()) {
                    router.push(`/search?q=${encodeURIComponent(query)}`);
                    setIsOpen(false);
                    setQuery("");
                  }
                }}
                className="w-full flex items-center justify-center gap-2 py-1.5 text-xs font-medium text-primary hover:text-primary-light transition-colors rounded-lg hover:bg-primary/5"
              >
                <Search className="w-3 h-3" />
                Search all for &ldquo;{query}&rdquo;
              </button>
            </div>
          </div>
        )}

        {/* No results */}
        {isOpen && query.length >= 2 && results.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-surface dark:bg-surface-dark/95 border border-border dark:border-border-dark rounded-2xl shadow-xl overflow-hidden z-50 animate-dropdown-enter">
            <div className="px-4 py-6 text-center">
              <Search className="w-8 h-8 mx-auto text-muted/40 mb-2" />
              <p className="text-sm text-muted">
                No results for &ldquo;{query}&rdquo;
              </p>
              <button
                onClick={() => {
                  router.push(`/search?q=${encodeURIComponent(query)}`);
                  setIsOpen(false);
                  setQuery("");
                }}
                className="mt-2 text-xs font-medium text-primary hover:underline"
              >
                Try full search →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavbarSearch;
