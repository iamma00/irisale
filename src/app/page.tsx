"use client";

import React from "react";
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
  Star,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { getCategoryColor } from "@/lib/categoryColors";

type GemstoneVariant = "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";

// Book Card Component with gemstone coloring
function BookCard({ book }: { book: (typeof booksData)[0] }) {
  const gemstone = getCategoryColor(book.category) as GemstoneVariant;
  
  return (
    <Link href={`/books/${book.slug}`}>
      <Card gemstone={gemstone} className="overflow-hidden h-full flex flex-col group cursor-pointer">
        <div className="relative aspect-video overflow-hidden flex items-center justify-center bg-black/5 dark:bg-white/5">
          <BookOpen className="size-12 opacity-40" />
          {book.featured && (
            <div className="absolute top-2 right-2">
              <Star className="size-5 text-topaz fill-topaz" />
            </div>
          )}
        </div>
        <CardBody className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="primary" size="sm">
              {book.language_native || book.language}
            </Badge>
            {book.featured && (
              <Badge variant="jade" size="sm">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
            {book.title}
          </h3>
          <p className="text-sm opacity-75 mb-3">
            {book.author}
          </p>
          {book.rating && (
            <p className="text-sm font-bold mb-3 flex items-center gap-1">
              <Star className="size-4 fill-current" />
              {book.rating}/5.0
            </p>
          )}
          <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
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
      <Card gemstone="sapphire" className="overflow-hidden h-full flex flex-col group cursor-pointer">
        <div className="relative aspect-video overflow-hidden flex items-center justify-center bg-black/5 dark:bg-white/5">
          <Headphones className="size-12 opacity-40" />
        </div>
        <CardBody className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" size="sm">
              {audiobook.language_native || audiobook.language}
            </Badge>
            {audiobook.featured && (
              <Badge variant="jade" size="sm">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
            {audiobook.title}
          </h3>
          <p className="text-sm opacity-75 mb-3">
            {audiobook.author}
          </p>
          <p className="text-sm opacity-70 mb-2">
            🎧 {audiobook.duration} minutes
          </p>
          <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
            {audiobook.description}
          </p>
          <Button variant="sapphire" size="sm" className="w-full">
            Listen Now <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </CardBody>
      </Card>
    </Link>
  );
}

// Category gemstone card mappings
const categoryGemstoneMap: Record<string, GemstoneVariant> = {
  Seerat: "emerald",
  Quran: "sapphire",
  Hadith: "amethyst",
  Tafsir: "ruby",
  "Islamic Studies": "topaz",
  "Islamic Philosophy": "jade",
  "Islamic Magazines": "opal",
  Biography: "emerald",
  "Islamic History": "sapphire",
  "Islamic Scholars": "amethyst",
  Fiqh: "ruby",
  Aqeedah: "topaz",
  "Islamic Self-Help": "jade",
};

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
      {/* ========= HERO SECTION — Vibrant Gemstone Gradient ========= */}
      <section className="relative overflow-hidden hero-gradient-multi text-white py-20 lg:py-28">
        {/* Sparkle overlay */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-[10%] w-2 h-2 bg-white/30 rounded-full animate-float" style={{ animationDelay: "0s" }} />
          <div className="absolute top-20 right-[20%] w-1.5 h-1.5 bg-white/25 rounded-full animate-float" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-16 left-[30%] w-1 h-1 bg-white/20 rounded-full animate-float" style={{ animationDelay: "0.5s" }} />
          <div className="absolute top-32 right-[40%] w-2.5 h-2.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: "1.5s" }} />
          <div className="absolute bottom-24 right-[15%] w-1.5 h-1.5 bg-white/20 rounded-full animate-float" style={{ animationDelay: "2s" }} />
        </div>

        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left - Text Content */}
            <div className="space-y-6 max-w-2xl">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
                  <Sparkles className="size-4" />
                  Open Source Islamic Library
                </div>
                <h1 className="font-serif text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg">
                  Open Islamic Library
                </h1>
                <p className="text-xl text-white/85 leading-relaxed">
                  Free access to Islamic knowledge, Seerat, Quran, Hadith, and
                  scholarly works. Preserving Islamic heritage for everyone.
                </p>
              </div>

              {/* Stats — glass cards */}
              <div className="grid grid-cols-3 gap-4 py-6">
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-white">
                    {booksData.length + audiobooksData.length}+
                  </p>
                  <p className="text-sm text-white/70">
                    Resources
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-white">
                    {categories.length}
                  </p>
                  <p className="text-sm text-white/70">
                    Categories
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-white">
                    4
                  </p>
                  <p className="text-sm text-white/70">
                    Languages
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/search">
                  <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 hover:shadow-xl">
                    <Search className="w-5 h-5 mr-2" />
                    Browse Library
                  </Button>
                </Link>
                <Link href="/contribute">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white/15 text-white border-2 border-white/30 hover:bg-white/25 backdrop-blur-md"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Contribute Books
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right - Visual Element */}
            <div className="relative h-80 rounded-2xl overflow-hidden glass-card flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <Library className="w-48 h-48" />
              </div>
              <div className="relative text-center space-y-4 animate-float">
                <BookOpen className="w-20 h-20 text-white mx-auto drop-shadow-lg" />
                <p className="font-serif text-2xl font-bold text-white drop-shadow-md">
                  Islamic Knowledge Repository
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========= FEATURED SEERAT — Emerald themed ========= */}
      {seeratBooks.length > 0 && (
        <Section className="bg-emerald-tint">
          <Container>
            <div className="space-y-8">
              <div className="text-center space-y-3">
                <Badge variant="primary" size="lg">✦ Seerat Collection</Badge>
                <h2 className="font-serif text-4xl font-bold text-text">
                  Featured Seerat (Prophet&apos;s Biography)
                </h2>
                <p className="text-lg text-text-secondary max-w-2xl mx-auto">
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

      {/* ========= POPULAR BOOKS — Sapphire themed ========= */}
      <Section className="bg-sapphire-tint">
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <Badge variant="secondary" size="lg">📚 Popular</Badge>
              <h2 className="font-serif text-4xl font-bold text-text">
                Popular Books
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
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
                <Button variant="sapphire" size="lg">
                  View All Books <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* ========= AUDIOBOOKS — Amethyst themed ========= */}
      <Section className="bg-amethyst-tint">
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <Badge variant="amethyst" size="lg">🎧 Listen</Badge>
              <h2 className="font-serif text-4xl font-bold text-text">
                Audiobooks
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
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
                <Button variant="amethyst" size="lg">
                  Explore Audiobooks <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* ========= CATEGORIES GRID — Each card its own gemstone ========= */}
      <Section>
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <Badge variant="topaz" size="lg">🗂️ Browse</Badge>
              <h2 className="font-serif text-4xl font-bold text-text">
                Browse by Category
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                Explore Islamic knowledge organized by subject
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 stagger-children">
              {categories.map((category) => {
                const gemstone = categoryGemstoneMap[category] || "emerald";
                const bookCount = booksData.filter((b) => b.category === category).length +
                  audiobooksData.filter((a) => a.category === category).length;
                
                return (
                  <Link
                    key={category}
                    href={`/categories/${category.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <Card gemstone={gemstone} className="h-full cursor-pointer group">
                      <CardBody className="text-center py-8">
                        <p className="font-serif font-bold text-lg group-hover:opacity-80 transition-opacity">
                          {category}
                        </p>
                        <p className="text-sm opacity-70 mt-2">
                          {bookCount} resources
                        </p>
                      </CardBody>
                    </Card>
                  </Link>
                );
              })}
            </div>
          </div>
        </Container>
      </Section>

      {/* ========= CTA SECTION — Ruby gradient ========= */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-ruby-container via-amethyst-container to-topaz-container" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <Sparkles className="size-10 mx-auto text-ruby opacity-80" />
            <h2 className="font-serif text-4xl font-bold text-text">
              Help Build This Library
            </h2>
            <p className="text-lg text-text-secondary">
              Do you have Islamic books, magazines, or educational materials?
              Contribute to our growing collection and help preserve Islamic
              knowledge for future generations.
            </p>
            <Link href="/contribute">
              <Button variant="ruby" size="lg" className="mt-4">
                <Heart className="w-5 h-5 mr-2" />
                Start Contributing
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
