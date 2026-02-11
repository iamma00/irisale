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
      <Section className="border-b border-border">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            Books Library
          </h1>
          <p className="text-muted">
            Explore our comprehensive collection of Islamic books
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 space-y-6">
                {/* Search */}
                <div>
                  <h3 className="font-semibold text-text mb-3">Search</h3>
                  <Input
                    type="text"
                    placeholder="Book or author..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Category Filter */}
                <div>
                  <h3 className="font-semibold text-text mb-3">Category</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === null
                          ? "bg-primary text-white"
                          : "hover:bg-muted-light dark:hover:bg-muted-light/20"
                      }`}
                    >
                      All Categories
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === cat
                            ? "bg-primary text-white"
                            : "hover:bg-muted-light dark:hover:bg-muted-light/20"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Language Filter */}
                <div>
                  <h3 className="font-semibold text-text mb-3">Language</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedLanguage(null)}
                      className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedLanguage === null
                          ? "bg-primary text-white"
                          : "hover:bg-muted-light dark:hover:bg-muted-light/20"
                      }`}
                    >
                      All Languages
                    </button>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLanguage(lang.code)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedLanguage === lang.code
                            ? "bg-primary text-white"
                            : "hover:bg-muted-light dark:hover:bg-muted-light/20"
                        }`}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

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
                <p className="text-muted">
                  Showing {filteredBooks.length} of {booksData.length} books
                </p>
              </div>

              {filteredBooks.length > 0 ? (
                <Grid columns={3}>
                  {filteredBooks.map((book) => (
                    <Card
                      key={book.id}
                      className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group"
                    >
                      <div className="relative aspect-video bg-muted-light dark:bg-muted-light/20 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center text-muted">
                          <span className="text-sm">{book.coverImage}</span>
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
                        <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {book.title}
                        </h3>
                        <p className="text-sm text-muted mb-2">{book.author}</p>
                        <p className="text-sm text-text line-clamp-2 flex-1 mb-4">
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
                  ))}
                </Grid>
              ) : (
                <div className="text-center py-12">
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
