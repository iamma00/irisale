"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { booksData, audiobooksData, categories } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import {
  BookOpen,
  Headphones,
  Search,
  Library,
  Globe,
  Star,
  Heart,
  Download,
  ArrowRight,
} from "lucide-react";

// Remove unused useLanguage import
// The homepage doesn't need translations since all text is static

// Book Card Component
function BookCard({ book }: { book: (typeof booksData)[0] }) {
  return (
    <Link href={`/books/${book.slug}`}>
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group cursor-pointer">
        <div className="relative aspect-video bg-muted-light dark:bg-muted-light/20 overflow-hidden flex items-center justify-center">
          <BookOpen className="text-primary/50 size-12" />
        </div>
        <CardBody className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="primary" size="sm">
              {book.language_native || book.language}
            </Badge>
            {book.featured && (
              <Badge variant="success" size="sm">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold text-text dark:text-text-dark mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-3">
            {book.author}
          </p>
          {book.pages && (
            <p className="text-xs text-text-secondary dark:text-text-secondary-dark mb-2">
              📄 {book.pages} pages
            </p>
          )}
          {book.rating && (
            <p className="text-sm font-medium text-primary mb-3">
              {book.rating}★ ({book.rating}/5.0)
            </p>
          )}
          <p className="text-sm text-text dark:text-text-dark line-clamp-2 flex-1 mb-4">
            {book.description}
          </p>
          <Button variant="outline" size="sm" className="w-full">
            Learn More <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </CardBody>
      </Card>
    </Link>
  );
}

// Audiobook Card Component
function AudiobookCard({
  audiobook,
}: {
  audiobook: (typeof audiobooksData)[0];
}) {
  return (
    <Link href={`/audiobooks/${audiobook.slug}`}>
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group cursor-pointer">
        <div className="relative aspect-video bg-muted-light dark:bg-muted-light/20 overflow-hidden flex items-center justify-center">
          <Headphones className="text-sapphire dark:text-sapphire-light size-12" />
        </div>
        <CardBody className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" size="sm">
              {audiobook.language_native || audiobook.language}
            </Badge>
            {audiobook.featured && (
              <Badge variant="success" size="sm">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold text-text dark:text-text-dark mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {audiobook.title}
          </h3>
          <p className="text-sm text-text-secondary dark:text-text-secondary-dark mb-3">
            {audiobook.author}
          </p>
          <p className="text-xs text-text-secondary dark:text-text-secondary-dark mb-2">
            🎧 {audiobook.duration} minutes
          </p>
          {audiobook.rating && (
            <p className="text-sm font-medium text-primary mb-3">
              {audiobook.rating}★ ({audiobook.rating}/5.0)
            </p>
          )}
          <p className="text-sm text-text dark:text-text-dark line-clamp-2 flex-1 mb-4">
            {audiobook.description}
          </p>
          <Button variant="outline" size="sm" className="w-full">
            Listen Now <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </CardBody>
      </Card>
    </Link>
  );
}

export default function HomePage() {
  const featuredBooks = booksData.filter((b) => b.featured).slice(0, 4);
  const seeratBooks = booksData
    .filter((b) => b.category === "Seerat")
    .slice(0, 3);
  const featureAudiobooks = audiobooksData
    .filter((a) => a.featured)
    .slice(0, 4);

  return (
    <>
      {/* Hero Section - Library Focus */}
      <Section className="border-b border-border dark:border-border-dark py-16 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <div className="space-y-6 max-w-2xl">
              <div className="space-y-4">
                <h1 className="font-serif text-5xl lg:text-6xl font-bold text-text dark:text-text-dark leading-tight">
                  Open Islamic Library
                </h1>
                <p className="text-xl text-text-secondary dark:text-text-secondary-dark">
                  Free access to Islamic knowledge, Seerat, Quran, Hadith, and
                  scholarly works. Preserving Islamic heritage for everyone.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-8 border-y border-border dark:border-border-dark">
                <div>
                  <p className="text-3xl font-bold text-primary">
                    {booksData.length + audiobooksData.length}+
                  </p>
                  <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                    Resources
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-jade dark:text-jade-light">
                    {categories.length}
                  </p>
                  <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                    Categories
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-sapphire dark:text-sapphire-light">
                    4
                  </p>
                  <p className="text-sm text-text-secondary dark:text-text-secondary-dark">
                    Languages
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/search">
                  <Button size="lg" className="w-full sm:w-auto">
                    <Search className="w-5 h-5 mr-2" />
                    Browse Library
                  </Button>
                </Link>
                <Link href="/contribute">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Contribute Books
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative h-80 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <Library className="w-40 h-40" />
              </div>
              <div className="relative text-center">
                <BookOpen className="w-24 h-24 text-primary mb-4 mx-auto" />
                <p className="font-serif text-2xl font-bold text-text dark:text-text-dark">
                  Islamic Knowledge Repository
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Featured Seerat Section */}
      {seeratBooks.length > 0 && (
        <Section variant="alternate">
          <Container>
            <div className="space-y-8">
              <div className="text-center space-y-3">
                <h2 className="font-serif text-4xl font-bold text-text dark:text-text-dark">
                  Featured Seerat (Prophet's Biography)
                </h2>
                <p className="text-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto">
                  Explore comprehensive works on the life and teachings of
                  Prophet Muhammad (PBUH)
                </p>
              </div>
              <Grid columns={3}>
                {seeratBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </Grid>
            </div>
          </Container>
        </Section>
      )}

      {/* Featured Books Section */}
      <Section>
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h2 className="font-serif text-4xl font-bold text-text dark:text-text-dark">
                Popular Books
              </h2>
              <p className="text-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto">
                Highly rated resources from our collection
              </p>
            </div>
            <Grid columns={4}>
              {featuredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </Grid>
            <div className="text-center">
              <Link href="/books">
                <Button variant="secondary" size="lg">
                  View All Books <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Featured Audiobooks */}
      <Section variant="alternate">
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h2 className="font-serif text-4xl font-bold text-text dark:text-text-dark">
                Audiobooks
              </h2>
              <p className="text-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto">
                Listen to Islamic lectures and recitations
              </p>
            </div>
            <Grid columns={4}>
              {featureAudiobooks.map((audiobook) => (
                <AudiobookCard key={audiobook.id} audiobook={audiobook} />
              ))}
            </Grid>
            <div className="text-center">
              <Link href="/audiobooks">
                <Button variant="secondary" size="lg">
                  Explore Audiobooks <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Categories Grid */}
      <Section>
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h2 className="font-serif text-4xl font-bold text-text dark:text-text-dark">
                Browse by Category
              </h2>
              <p className="text-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto">
                Explore Islamic knowledge organized by subject
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/categories/${category.replace(/\s+/g, "-").toLowerCase()}`}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-base group cursor-pointer">
                    <CardBody className="text-center py-8">
                      <p className="font-semibold text-text dark:text-text-dark group-hover:text-primary transition-colors">
                        {category}
                      </p>
                      <p className="text-sm text-text-secondary dark:text-text-secondary-dark mt-2">
                        {booksData.filter((b) => b.category === category)
                          .length +
                          audiobooksData.filter((a) => a.category === category)
                            .length}{" "}
                        resources
                      </p>
                    </CardBody>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section variant="alternate" className="py-16">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-4xl font-bold text-text dark:text-text-dark">
              Help Build This Library
            </h2>
            <p className="text-lg text-text-secondary dark:text-text-secondary-dark">
              Do you have Islamic books, magazines, or educational materials?
              Contribute to our growing collection and help preserve Islamic
              knowledge for future generations.
            </p>
            <Link href="/contribute">
              <Button size="lg">
                <Heart className="w-5 h-5 mr-2" />
                Start Contributing
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
