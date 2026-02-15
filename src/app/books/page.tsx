"use client";

import React, { useState } from "react";
import Link from "next/link";
import { booksData, categories, languages } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { Input } from "@/components/ui/Input";
import { getCategoryColor } from "@/lib/categoryColors";
import { BookOpen, Sparkles } from "lucide-react";

type GemstoneVariant = "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";

export default function BooksPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBooks = booksData.filter((book) => {
    const matchesCategory =
      !selectedCategory || book.category === selectedCategory;
    const matchesLanguage =
      !selectedLanguage || book.language === selectedLanguage;
    const matchesSearch =
      !searchQuery ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesLanguage && matchesSearch;
  });

  return (
    <>
      {/* Header — Sapphire gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#0c3d77] via-[#1e5ba8] to-[#0c3d77] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 left-[10%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div className="absolute bottom-12 right-[20%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              Library
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              Books Library
            </h1>
            <p className="text-white/80">
              Explore our comprehensive collection of Islamic books
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 space-y-6">
                {/* Search */}
                <Card className="overflow-hidden">
                  <CardBody className="space-y-4">
                    <h3 className="font-semibold text-text">Search</h3>
                    <Input
                      type="text"
                      placeholder="Book or author..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </CardBody>
                </Card>

                {/* Category Filter */}
                <Card className="overflow-hidden">
                  <CardBody className="space-y-3">
                    <h3 className="font-semibold text-text">Category</h3>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => setSelectedCategory(null)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                          selectedCategory === null
                            ? "bg-primary text-white shadow-md"
                            : "hover:bg-surface-container-high text-text"
                        }`}
                      >
                        All Categories
                      </button>
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                            selectedCategory === cat
                              ? "bg-primary text-white shadow-md"
                              : "hover:bg-surface-container-high text-text"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </CardBody>
                </Card>

                {/* Language Filter */}
                <Card className="overflow-hidden">
                  <CardBody className="space-y-3">
                    <h3 className="font-semibold text-text">Language</h3>
                    <div className="space-y-1.5">
                      <button
                        onClick={() => setSelectedLanguage(null)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 text-sm font-medium ${
                          selectedLanguage === null
                            ? "bg-secondary text-white shadow-md"
                            : "hover:bg-surface-container-high text-text"
                        }`}
                      >
                        All Languages
                      </button>
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => setSelectedLanguage(lang.code)}
                          className={`block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 text-sm ${
                            selectedLanguage === lang.code
                              ? "bg-secondary text-white shadow-md"
                              : "hover:bg-surface-container-high text-text"
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </CardBody>
                </Card>

                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedLanguage(null);
                    setSearchQuery("");
                  }}
                >
                  Reset Filters
                </Button>
              </div>
            </div>

            {/* Books Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6 flex justify-between items-center">
                <p className="text-muted font-medium">
                  Showing {filteredBooks.length} of {booksData.length} books
                </p>
              </div>

              {filteredBooks.length > 0 ? (
                <Grid columns={3}>
                  {filteredBooks.map((book) => {
                    const gemstone = getCategoryColor(book.category) as GemstoneVariant;
                    return (
                      <Card
                        key={book.id}
                        gemstone={gemstone}
                        className="overflow-hidden h-full flex flex-col group"
                      >
                        <div className="relative aspect-video overflow-hidden bg-black/5 dark:bg-white/5">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <BookOpen className="size-10 opacity-30" />
                          </div>
                        </div>
                        <CardBody className="flex-1 flex flex-col">
                          <Badge
                            variant="primary"
                            size="sm"
                            className="mb-2 w-fit"
                          >
                            {book.language}
                          </Badge>
                          <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                            {book.title}
                          </h3>
                          <p className="text-sm opacity-70 mb-2">{book.author}</p>
                          <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
                            {book.description}
                          </p>
                          <Link href={`/books/${book.slug}`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full"
                            >
                              Read More
                            </Button>
                          </Link>
                        </CardBody>
                      </Card>
                    );
                  })}
                </Grid>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="size-12 mx-auto text-muted opacity-40 mb-4" />
                  <p className="text-muted mb-4">No books match your filters</p>
                  <Button
                    onClick={() => {
                      setSelectedCategory(null);
                      setSelectedLanguage(null);
                      setSearchQuery("");
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
