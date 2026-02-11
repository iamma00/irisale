"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { booksData, audiobooksData, categories, languages } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { Input } from "@/components/ui/Input";
import { animations, prefersReducedMotion } from "@/animations";
import {
  BookOpen,
  Music,
  Search,
  Users,
  Globe,
  Library,
  Headphones,
  Sparkles,
  Shield,
  Zap,
  Heart,
} from "lucide-react";
import { StatsGrid } from "@/components/ui/StatsCard";
import { FeatureCard } from "@/components/ui/FeatureCard";

// Gemstone color rotation for categories
const gemstoneColors = [
  "amethyst",
  "ruby",
  "topaz",
  "jade",
  "opal",
  "primary",
  "secondary",
  "success",
] as const;

// Book Card Component
function BookCard({ book }: { book: (typeof booksData)[0] }) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group">
      <div className="relative aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden flex items-center justify-center">
        <BookOpen className="text-primary/50 size-12" />
      </div>
      <CardBody className="flex-1 flex flex-col">
        <Badge variant="primary" size="sm" className="mb-2 w-fit">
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
          <Button variant="outline" size="sm" className="w-full">
            Read More
          </Button>
        </Link>
      </CardBody>
    </Card>
  );
}

// Audiobook Card Component
function AudiobookCard({
  audiobook,
}: {
  audiobook: (typeof audiobooksData)[0];
}) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group">
      <div className="relative aspect-video bg-gradient-to-br from-secondary/10 to-primary/10 overflow-hidden flex items-center justify-center flex-col gap-2">
        <Music className="text-secondary/50 size-12" />
        <span className="text-xs text-muted">{audiobook.duration} min</span>
      </div>
      <CardBody className="flex-1 flex flex-col">
        <Badge variant="secondary" size="sm" className="mb-2 w-fit">
          {audiobook.language}
        </Badge>
        <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {audiobook.title}
        </h3>
        <p className="text-sm text-muted mb-2">{audiobook.author}</p>
        <p className="text-sm text-text line-clamp-2 flex-1 mb-4">
          {audiobook.description}
        </p>
        <Link href={`/audiobooks/${audiobook.slug}`}>
          <Button variant="outline" size="sm" className="w-full">
            Listen
          </Button>
        </Link>
      </CardBody>
    </Card>
  );
}

export default function Home() {
  useEffect(() => {
    if (!prefersReducedMotion()) {
      // Hero animation
      animations.fadeIn(".hero-title", 0.8);
      animations.slideUp(".hero-subtitle", 0.8);

      // Featured books stagger
      setTimeout(() => {
        animations.staggerGrid(".books-grid", ".book-card", 0.6, 0.1);
      }, 300);

      // Scroll reveals for sections
      animations.scrollReveal(".featured-audiobooks", 0.8);
      animations.scrollReveal(".categories-section", 0.8);
    }
  }, []);

  const featuredBooks = booksData.filter((b) => b.featured).slice(0, 6);
  const featuredAudiobooks = audiobooksData
    .filter((a) => a.featured)
    .slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <Section className="bg-gradient-to-b from-primary/10 to-transparent py-16 sm:py-24 lg:py-32">
        <Container>
          <div className="text-center space-y-6">
            <h1 className="hero-title font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-text">
              Welcome to Irisale 2.0
            </h1>
            <p className="hero-subtitle text-lg sm:text-xl text-muted max-w-2xl mx-auto">
              Explore Islamic knowledge, research, and wisdom through our
              comprehensive digital library of books and audiobooks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/books">
                <Button size="lg">Browse Books</Button>
              </Link>
              <Link href="/audiobooks">
                <Button variant="secondary" size="lg">
                  Listen to Audiobooks
                </Button>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="max-w-xl mx-auto pt-8">
              <Input
                type="text"
                placeholder="Search books, authors, topics..."
                className="text-base"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Stats Section */}
      <Section>
        <Container>
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-4">
              Growing Islamic Library
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Join thousands of learners accessing authentic Islamic knowledge
            </p>
          </div>
          <StatsGrid
            stats={[
              {
                value: booksData.length,
                label: "Books Available",
                icon: <BookOpen size={32} />,
                color: "jade",
              },
              {
                value: audiobooksData.length,
                label: "Audiobooks",
                icon: <Headphones size={32} />,
                color: "ruby",
              },
              {
                value: categories.length,
                label: "Categories",
                icon: <Library size={32} />,
                color: "topaz",
              },
              {
                value: languages.length,
                label: "Languages",
                icon: <Globe size={32} />,
                color: "amethyst",
              },
            ]}
          />
        </Container>
      </Section>

      {/* Featured Books */}
      <Section>
        <Container>
          <div className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-4">
              Featured Books
            </h2>
            <p className="text-muted">
              Discover our most popular and recommended Islamic texts
            </p>
          </div>
          <div className="books-grid">
            <Grid columns={3}>
              {featuredBooks.map((book) => (
                <div key={book.id} className="book-card">
                  <BookCard book={book} />
                </div>
              ))}
            </Grid>
          </div>
          <div className="text-center pt-12">
            <Link href="/books">
              <Button variant="ghost">View All Books →</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Featured Audiobooks */}
      <Section variant="alternate" className="featured-audiobooks">
        <Container>
          <div className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-4">
              Featured Audiobooks
            </h2>
            <p className="text-muted">
              Listen to expertly narrated Islamic lectures and Quranic
              recitations
            </p>
          </div>
          <Grid columns={4}>
            {featuredAudiobooks.map((audiobook) => (
              <div key={audiobook.id}>
                <AudiobookCard audiobook={audiobook} />
              </div>
            ))}
          </Grid>
          <div className="text-center pt-12">
            <Link href="/audiobooks">
              <Button variant="ghost">Explore All Audiobooks →</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* Features Section */}
      <Section variant="alternate">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-4">
              Why Choose Irisale?
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Experience the best in Islamic digital learning
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              title="Curated Content"
              description="Carefully selected books and audiobooks from authentic Islamic sources"
              icon={Sparkles}
              color="jade"
            />
            <FeatureCard
              title="Verified Sources"
              description="All content reviewed by Islamic scholars for authenticity"
              icon={Shield}
              color="ruby"
            />
            <FeatureCard
              title="Fast Access"
              description="Instant access to thousands of resources at your fingertips"
              icon={Zap}
              color="topaz"
            />
            <FeatureCard
              title="Free Forever"
              description="Access all content completely free with no hidden charges"
              icon={Heart}
              color="amethyst"
            />
          </div>
        </Container>
      </Section>

      {/* Browse by Language */}
      <Section className="categories-section">
        <Container>
          <div className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-4">
              Browse by Language
            </h2>
            <p className="text-muted">
              Access content in your preferred language
            </p>
          </div>
          <Grid columns={3}>
            {languages.map((lang, index) => {
              const bookCount = booksData.filter(
                (b) => b.language === lang.code,
              ).length;
              const gemColors = ["jade", "ruby", "topaz"] as const;
              const accentColor = gemColors[index % 3];
              return (
                <Link key={lang.code} href={`/books?language=${lang.code}`}>
                  <Card className="cursor-pointer hover:shadow-lg transition-all duration-base text-center p-12 group relative overflow-hidden">
                    <div
                      className={`absolute inset-0 bg-${accentColor}/5 group-hover:bg-${accentColor}/10 transition-colors`}
                    />
                    <div className="relative">
                      <h3 className="font-serif text-2xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
                        {lang.label}
                      </h3>
                      <Badge variant={accentColor}>{bookCount} books</Badge>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </Grid>
        </Container>
      </Section>

      {/* Browse by Category */}
      <Section variant="alternate">
        <Container>
          <div className="mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text mb-4">
              Browse by Category
            </h2>
            <p className="text-muted">
              Explore our collection by subject matter
            </p>
          </div>
          <Grid columns={4}>
            {categories.slice(0, 8).map((category, index) => (
              <Link
                key={category}
                href={`/categories/${category.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <Card className="cursor-pointer hover:shadow-lg transition-all duration-base p-6 text-center group">
                  <div className="mb-3 flex justify-center">
                    <Badge
                      variant={gemstoneColors[index % gemstoneColors.length]}
                      size="sm"
                    >
                      {booksData.filter((b) => b.category === category).length}{" "}
                      books
                    </Badge>
                  </div>
                  <h3 className="font-medium text-text group-hover:text-primary transition-colors">
                    {category}
                  </h3>
                </Card>
              </Link>
            ))}
          </Grid>
          <div className="text-center pt-12">
            <Link href="/categories">
              <Button variant="ghost">View All Categories →</Button>
            </Link>
          </div>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section variant="alternate">
        <Container>
          <div className="text-center space-y-6 py-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text">
              Start Your Islamic Learning Journey Today
            </h2>
            <p className="text-muted text-lg max-w-2xl mx-auto">
              Access thousands of books and audiobooks to deepen your knowledge
              of Islam
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/books">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
