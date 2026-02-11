"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { booksData, audiobooksData, categories, languages } from "@/mock-data";
import { useLanguage } from "@/providers/LanguageProvider";
import {
  Search,
  Filter,
  X,
  BookOpen,
  Headphones,
  Library,
} from "lucide-react";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [selectedType, setSelectedType] = useState<"all" | "books" | "audiobooks">(
    "all"
  );
  const [sortBy, setSortBy] = useState<"relevance" | "rating" | "title">(
    "relevance"
  );

  // Combined search across books and audiobooks
  const results = useMemo(() => {
    let combined = [
      ...booksData.map((book) => ({ ...book, type: "book" as const })),
      ...audiobooksData.map((audio) => ({ ...audio, type: "audiobook" as const })),
    ];

    // Filter by type
    if (selectedType !== "all") {
      combined = combined.filter((item) => item.type === selectedType);
    }

    // Filter by language
    if (selectedLanguage) {
      combined = combined.filter((item) => item.language === selectedLanguage);
    }

    // Filter by category
    if (selectedCategory) {
      combined = combined.filter((item) => item.category === selectedCategory);
    }

    // Search by query
    if (query) {
      const q = query.toLowerCase();
      combined = combined.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.author.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === "title") {
      combined.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "rating") {
      combined.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return combined;
  }, [query, selectedCategory, selectedLanguage, selectedType, sortBy]);

  return (
    <>
      {/* Search Header */}
      <Section className="border-b border-border dark:border-border-dark">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text dark:text-text-dark mb-6 flex items-center gap-3">
            <Library className="w-10 h-10 text-primary" />
            {t("library.openLibrary")}
          </h1>

          {/* Search Bar */}
          <form onSubmit={(e) => e.preventDefault()} className="mb-8">
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search.placeholder")}
                className="w-full px-5 py-3 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-lg text-text dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary dark:text-text-secondary-dark pointer-events-none" />
            </div>
          </form>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-text dark:text-text-dark mb-2">
                Content Type
              </label>
              <select
                value={selectedType}
                onChange={(e) =>
                  setSelectedType(e.target.value as typeof selectedType)
                }
                className="w-full px-3 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-text dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="all">All</option>
                <option value="books">Books</option>
                <option value="audiobooks">Audiobooks</option>
              </select>
            </div>

            {/* Language Filter */}
            <div>
              <label className="block text-sm font-medium text-text dark:text-text-dark mb-2">
                Language
              </label>
              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full px-3 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-text dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">All Languages</option>
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-text dark:text-text-dark mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-text dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-text dark:text-text-dark mb-2">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as typeof sortBy)
                }
                className="w-full px-3 py-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg text-text dark:text-text-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Highest Rated</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          {/* Active Filters Display */}
          {(query || selectedCategory || selectedLanguage || selectedType !== "all") && (
            <div className="mt-4 flex flex-wrap gap-2 items-center">
              <span className="text-sm text-text-secondary dark:text-text-secondary-dark">
                Active filters:
              </span>
              {query && (
                <Badge variant="primary" size="sm" className="flex items-center gap-1 cursor-pointer">
                  "{query}"
                  <button onClick={() => setQuery("")} className="ml-1">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedType !== "all" && (
                <Badge variant="secondary" size="sm" className="flex items-center gap-1 cursor-pointer">
                  {selectedType}
                  <button onClick={() => setSelectedType("all")} className="ml-1">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedLanguage && (
                <Badge variant="secondary" size="sm" className="flex items-center gap-1 cursor-pointer">
                  {languages.find((l) => l.code === selectedLanguage)?.label}
                  <button onClick={() => setSelectedLanguage("")} className="ml-1">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedCategory && (
                <Badge variant="secondary" size="sm" className="flex items-center gap-1 cursor-pointer">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory("")} className="ml-1">
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
            </div>
          )}
        </Container>
      </Section>

      {/* Results */}
      <Section>
        <Container>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text dark:text-text-dark">
              {results.length > 0
                ? `${results.length} result${results.length !== 1 ? "s" : ""} found`
                : t("search.noResults")}
            </h2>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group"
                >
                  <div className="relative aspect-video bg-muted-light dark:bg-muted-light/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-muted dark:text-muted-dark">
                      <span className="text-sm">{item.coverImage}</span>
                    </div>
                    <div className="absolute top-3 right-3">
                      {item.type === "book" ? (
                        <BookOpen className="w-5 h-5 text-jade dark:text-jade-light" />
                      ) : (
                        <Headphones className="w-5 h-5 text-sapphire dark:text-sapphire-light" />
                      )}
                    </div>
                  </div>
                  <CardBody className="flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="primary" size="sm">
                        {item.type === "book" ? "Book" : "Audiobook"}
                      </Badge>
                      {item.language_native && (
                        <Badge variant="secondary" size="sm">
                          {item.language_native}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-text dark:text-text-dark mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-2">
                      {item.author}
                    </p>
                    <p className="text-sm text-text dark:text-text-dark line-clamp-2 flex-1 mb-4">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      {item.rating && (
                        <span className="text-sm font-medium text-primary">
                          {item.rating}⭐
                        </span>
                      )}
                      <Link
                        href={
                          item.type === "book"
                            ? `/books/${item.slug}`
                            : `/audiobooks/${item.slug}`
                        }
                      >
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Library className="w-16 h-16 text-muted dark:text-muted-dark mx-auto mb-4 opacity-50" />
              <p className="text-text-secondary dark:text-text-secondary-dark text-lg mb-4">
                No books found matching your criteria
              </p>
              <Button
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("");
                  setSelectedLanguage("");
                  setSelectedType("all");
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
        (searchType === "books" && item.type === "book") ||
        (searchType === "audiobooks" && item.type === "audiobook");

      return matchesQuery && matchesType;
    })
    .slice(0, 12);

  return (
    <>
      {/* Search Header */}
      <Section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-6">
            Search Our Library
          </h1>

          {/* Search Bar */}
          <div className="max-w-2xl space-y-4">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Input
                  type="text"
                  placeholder="Search books, authors, topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted size-5" />
              </div>
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
              {["all", "books", "audiobooks"].map((type) => (
                <button
                  key={type}
                  onClick={() => setSearchType(type as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-base flex items-center gap-2 ${
                    searchType === type
                      ? "bg-primary text-white"
                      : "bg-muted-light dark:bg-muted-light/20 text-text-secondary hover:bg-muted-light/70 dark:hover:bg-muted-light/40"
                  }`}
                >
                  <Filter size={16} />
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Results */}
      <Section>
        <Container>
          {searchQuery ? (
            <>
              <p className="text-muted mb-8">
                Found {filteredResults.length} result
                {filteredResults.length !== 1 ? "s" : ""} for "{searchQuery}"
              </p>

              {filteredResults.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredResults.map((item) => (
                    <Card
                      key={`${item.type}-${item.id}`}
                      className="overflow-hidden hover:shadow-lg transition-all duration-base flex flex-col group"
                    >
                      <CardBody className="flex-1 flex flex-col">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="primary" size="sm">
                            {item.type === "book" ? (
                              <BookOpen size={14} className="inline mr-1" />
                            ) : (
                              <Music size={14} className="inline mr-1" />
                            )}
                            {item.type === "book" ? "Book" : "Audiobook"}
                          </Badge>
                          <Badge variant="secondary" size="sm">
                            {item.category}
                          </Badge>
                        </div>
                        <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted mb-2">{item.author}</p>
                        <p className="text-sm text-text-secondary line-clamp-2 flex-1 mb-4">
                          {item.description}
                        </p>
                        <Link
                          href={`/${item.type === "book" ? "books" : "audiobooks"}/${item.slug}`}
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full"
                          >
                            View Details
                          </Button>
                        </Link>
                      </CardBody>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search
                    size={48}
                    className="mx-auto text-muted mb-4 opacity-50"
                  />
                  <p className="text-text-secondary mb-6">
                    No results found for "{searchQuery}"
                  </p>
                  <Button onClick={() => setSearchQuery("")}>
                    Clear search
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <Search
                size={48}
                className="mx-auto text-muted mb-4 opacity-50"
              />
              <h2 className="font-serif text-2xl font-bold text-text mb-2">
                Start Searching
              </h2>
              <p className="text-text-secondary">
                Enter a search term to find books and audiobooks in our library
              </p>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
