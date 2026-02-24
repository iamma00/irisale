"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  booksData,
  audiobooksData,
  audiobookGenres,
  languages,
} from "@/mock-data";
import { useLanguage } from "@/providers/LanguageProvider";
import { M3TextField, M3Select } from "@/components/ui/M3Inputs";
import { M3Chip, M3ChipGroup } from "@/components/ui/M3TabsChips";
import { M3SegmentedButton, M3Divider } from "@/components/ui/M3Components";
import { LinearProgress, CircularProgress } from "@/components/ui/M3Progress";
import { getCategoryColor } from "@/lib/categoryColors";
import {
  Search,
  X,
  BookOpen,
  Headphones,
  Library,
  Sparkles,
} from "lucide-react";

type GemstoneVariant =
  | "emerald"
  | "sapphire"
  | "amethyst"
  | "ruby"
  | "topaz"
  | "jade"
  | "opal";

function SearchContent() {
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const initialQuery = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [selectedType, setSelectedType] = useState<
    "all" | "book" | "audiobook"
  >("all");
  const [sortBy, setSortBy] = useState<"relevance" | "rating" | "title">(
    "relevance",
  );

  // Combined search across books and audiobooks
  const results = useMemo(() => {
    let combined = [
      ...booksData.map((book) => ({ ...book, type: "book" as const })),
      ...audiobooksData.map((audio) => ({
        ...audio,
        type: "audiobook" as const,
      })),
    ];

    // Filter by type
    if (selectedType !== "all") {
      combined = combined.filter((item) => item.type === selectedType);
    }

    // Filter by language
    if (selectedLanguage) {
      combined = combined.filter((item) => item.language === selectedLanguage);
    }

    // Filter by genre (for audiobooks) or category (for books)
    if (selectedCategory) {
      combined = combined.filter((item) => {
        if (item.type === "audiobook")
          return (
            (item as (typeof audiobooksData)[number] & { type: "audiobook" })
              .genre === selectedCategory
          );
        return item.category === selectedCategory;
      });
    }

    // Search by query
    if (query) {
      const q = query.toLowerCase();
      combined = combined.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.author.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          ("genre" in item
            ? (item as { genre: string }).genre.toLowerCase().includes(q)
            : item.category.toLowerCase().includes(q)),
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
      {/* Search Header — Gradient hero */}
      <section className="relative overflow-hidden py-16 hero-gradient-multi text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 left-[10%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div
            className="absolute bottom-12 right-[20%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              Search
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              {t("library.openLibrary")}
            </h1>
            <p className="text-white/80">
              Find books, audiobooks, and scholarly works
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          {/* Search Bar — M3 TextField */}
          <form onSubmit={(e) => e.preventDefault()} className="mb-8">
            <M3TextField
              label={t("search.placeholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leadingIcon={<Search className="w-5 h-5" />}
              trailingIcon={
                query ? (
                  <button
                    onClick={() => setQuery("")}
                    className="hover:text-text transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : undefined
              }
              variant="outlined"
              gemstone="sapphire"
            />
          </form>

          {/* Content Type — M3 Segmented Button */}
          <div className="mb-6">
            <M3SegmentedButton
              options={[
                {
                  id: "all",
                  label: "All",
                  icon: <Library className="w-4 h-4" />,
                },
                {
                  id: "book",
                  label: "Seerat Books",
                  icon: <BookOpen className="w-4 h-4" />,
                },
                {
                  id: "audiobook",
                  label: "Audiobooks",
                  icon: <Headphones className="w-4 h-4" />,
                },
              ]}
              selected={selectedType}
              onSelect={(val) => setSelectedType(val as typeof selectedType)}
            />
          </div>

          {/* Filters Row — M3 Selects */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <M3Select
              label="Language"
              options={[
                { value: "", label: "All Languages" },
                ...languages.map((lang) => ({
                  value: lang.code,
                  label: lang.label,
                })),
              ]}
              value={selectedLanguage}
              onChange={setSelectedLanguage}
              variant="outlined"
              gemstone="amethyst"
            />

            <M3Select
              label="Genre"
              options={[
                { value: "", label: "All Genres" },
                ...audiobookGenres.map((g) => ({ value: g, label: g })),
              ]}
              value={selectedCategory}
              onChange={setSelectedCategory}
              variant="outlined"
              gemstone="emerald"
            />

            <M3Select
              label="Sort By"
              options={[
                { value: "relevance", label: "Relevance" },
                { value: "rating", label: "Highest Rated" },
                { value: "title", label: "Title (A-Z)" },
              ]}
              value={sortBy}
              onChange={(val) => setSortBy(val as typeof sortBy)}
              variant="outlined"
              gemstone="topaz"
            />
          </div>

          {/* Active Filters — M3 Chips */}
          {(query ||
            selectedCategory ||
            selectedLanguage ||
            selectedType !== "all") && (
            <div className="mb-6">
              <M3ChipGroup>
                {query && (
                  <M3Chip
                    label={`"${query}"`}
                    variant="input"
                    selected
                    onClose={() => setQuery("")}
                    gemstone="sapphire"
                  />
                )}
                {selectedType !== "all" && (
                  <M3Chip
                    label={selectedType === "book" ? "Books" : "Audiobooks"}
                    variant="input"
                    selected
                    onClose={() => setSelectedType("all")}
                    gemstone="emerald"
                  />
                )}
                {selectedLanguage && (
                  <M3Chip
                    label={
                      languages.find((l) => l.code === selectedLanguage)
                        ?.label || selectedLanguage
                    }
                    variant="input"
                    selected
                    onClose={() => setSelectedLanguage("")}
                    gemstone="amethyst"
                  />
                )}
                {selectedCategory && (
                  <M3Chip
                    label={selectedCategory}
                    variant="input"
                    selected
                    onClose={() => setSelectedCategory("")}
                    gemstone="ruby"
                  />
                )}
              </M3ChipGroup>
            </div>
          )}
        </Container>
      </Section>

      <M3Divider />

      {/* Results */}
      <Section>
        <Container>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text">
              {results.length > 0
                ? `${results.length} result${results.length !== 1 ? "s" : ""} found`
                : t("search.noResults")}
            </h2>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((item) => {
                const categoryLabel =
                  item.type === "audiobook"
                    ? (
                        item as (typeof audiobooksData)[number] & {
                          type: "audiobook";
                        }
                      ).genre
                    : item.category;
                const gemstone = getCategoryColor(
                  categoryLabel,
                ) as GemstoneVariant;
                return (
                  <Card
                    key={item.id}
                    gemstone={gemstone}
                    className="overflow-hidden h-full flex flex-col group"
                  >
                    <div className="relative aspect-video bg-black/5 dark:bg-white/5 overflow-hidden flex items-center justify-center">
                      {item.type === "book" ? (
                        <BookOpen className="size-10 opacity-30" />
                      ) : (
                        <Headphones className="size-10 opacity-30" />
                      )}
                      <div className="absolute top-3 right-3">
                        <Badge
                          variant={item.type === "book" ? "jade" : "secondary"}
                          size="sm"
                        >
                          {item.type === "book" ? "Book" : "Audiobook"}
                        </Badge>
                      </div>
                    </div>
                    <CardBody className="flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        {item.language_native && (
                          <Badge variant="secondary" size="sm">
                            {item.language_native}
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                        {item.title}
                      </h3>
                      <p className="text-sm opacity-75 mb-2">{item.author}</p>
                      <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        {item.rating && (
                          <span className="text-sm font-medium text-primary">
                            ⭐ {item.rating}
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
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <Library className="w-16 h-16 text-muted mx-auto mb-4 opacity-50" />
              <p className="text-text-secondary text-lg mb-4">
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

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <Container className="py-20">
          <div className="text-center">
            <CircularProgress variant="primary" size="lg" />
            <p className="text-muted mt-4">Loading search...</p>
          </div>
        </Container>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
