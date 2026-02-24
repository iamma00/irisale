"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { booksData, languages } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { M3TextField } from "@/components/ui/M3Inputs";
import { M3Chip, M3ChipGroup } from "@/components/ui/M3TabsChips";
import { M3Divider } from "@/components/ui/M3Components";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import {
  BookOpen,
  Sparkles,
  Search,
  X,
  Star,
  FileText,
  ArrowRight,
} from "lucide-react";

export default function BooksPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(
    searchParams.get("lang") || null,
  );
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");

  const updateURL = useCallback(
    (params: Record<string, string | null>) => {
      const sp = new URLSearchParams(searchParams.toString());
      Object.entries(params).forEach(([key, value]) => {
        if (value) sp.set(key, value);
        else sp.delete(key);
      });
      const qs = sp.toString();
      router.replace(qs ? `?${qs}` : "/books", { scroll: false });
    },
    [searchParams, router],
  );

  const handleLanguageChange = (lang: string | null) => {
    setSelectedLanguage(lang);
    updateURL({ lang });
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    updateURL({ q: q || null });
  };

  const clearAll = () => {
    setSelectedLanguage(null);
    setSearchQuery("");
    router.replace("/books", { scroll: false });
  };

  const filteredBooks = booksData.filter((book) => {
    const matchesLanguage =
      !selectedLanguage || book.language === selectedLanguage;
    const matchesSearch =
      !searchQuery ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLanguage && matchesSearch;
  });

  return (
    <>
      {/* Header -- Emerald gradient (Seerat color) */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#06684a] via-[#0d9b6f] to-[#1a5a52] text-white">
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
              Seerat Collection
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              Seerat Books Library
            </h1>
            <p className="text-white/80 max-w-2xl">
              Explore our comprehensive collection of books on the life,
              character, and teachings of Prophet Muhammad (PBUH). Read online
              with our built-in PDF reader.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <Badge
                variant="primary"
                className="bg-white/20 text-white border-none"
              >
                <FileText className="size-3 mr-1" /> {booksData.length} Books
              </Badge>
              <Badge
                variant="primary"
                className="bg-white/20 text-white border-none"
              >
                <BookOpen className="size-3 mr-1" /> PDF Reader
              </Badge>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          {/* Search & Language Filter */}
          <div className="space-y-6 mb-8">
            <Breadcrumbs className="mb-2" />

            <M3TextField
              label="Search Seerat books or authors..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              leadingIcon={<Search className="w-5 h-5" />}
              trailingIcon={
                searchQuery ? (
                  <button
                    onClick={() => handleSearchChange("")}
                    className="hover:text-text transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : undefined
              }
              variant="outlined"
              gemstone="emerald"
            />

            {/* Language Filter */}
            <div>
              <h3 className="text-sm font-medium text-text-secondary mb-3">
                Language
              </h3>
              <M3ChipGroup>
                <M3Chip
                  label="All Languages"
                  variant="filter"
                  selected={!selectedLanguage}
                  onClick={() => handleLanguageChange(null)}
                />
                {languages.map((lang) => (
                  <M3Chip
                    key={lang.code}
                    label={lang.label}
                    variant="filter"
                    selected={selectedLanguage === lang.code}
                    onClick={() =>
                      handleLanguageChange(
                        selectedLanguage === lang.code ? null : lang.code,
                      )
                    }
                    gemstone="emerald"
                  />
                ))}
              </M3ChipGroup>
            </div>

            {(selectedLanguage || searchQuery) && (
              <Button variant="text" size="sm" onClick={clearAll}>
                <X className="w-4 h-4 mr-1" /> Reset Filters
              </Button>
            )}
          </div>

          <M3Divider />

          {/* Results Count */}
          <div className="my-6 flex justify-between items-center">
            <p className="text-muted font-medium">
              Showing {filteredBooks.length} of {booksData.length} Seerat books
            </p>
          </div>

          {filteredBooks.length > 0 ? (
            <Grid columns={3}>
              {filteredBooks.map((book) => (
                <Card
                  key={book.id}
                  gemstone="emerald"
                  className="overflow-hidden h-full flex flex-col group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-emerald-container/30 to-jade-container/30 flex items-center justify-center">
                    <BookOpen className="size-14 opacity-25" />
                    {book.featured && (
                      <div className="absolute top-2 right-2">
                        <Star className="size-5 text-topaz fill-topaz" />
                      </div>
                    )}
                    {book.pdfUrl && (
                      <div className="absolute bottom-2 left-2">
                        <Badge
                          variant="primary"
                          size="sm"
                          className="bg-emerald/90 text-white border-none"
                        >
                          <FileText className="size-3 mr-1" /> PDF
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardBody className="flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="primary" size="sm">
                        {book.language_native || book.language}
                      </Badge>
                      {book.rating && (
                        <span className="text-xs font-bold flex items-center gap-0.5 opacity-70">
                          <Star className="size-3 fill-current" /> {book.rating}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                      {book.title}
                    </h3>
                    <p className="text-sm opacity-70 mb-2">{book.author}</p>
                    <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
                      {book.description}
                    </p>
                    <Link href={`/books/${book.slug}`}>
                      <Button variant="emerald" size="sm" className="w-full">
                        Read Book <ArrowRight className="w-3 h-3 ml-2" />
                      </Button>
                    </Link>
                  </CardBody>
                </Card>
              ))}
            </Grid>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="size-12 mx-auto text-muted opacity-40 mb-4" />
              <p className="text-muted mb-4">
                No Seerat books match your search
              </p>
              <Button onClick={clearAll}>Clear Filters</Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
