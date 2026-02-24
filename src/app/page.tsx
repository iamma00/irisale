"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { booksData, audiobooksData, audiobookGenres } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { LinearProgress } from "@/components/ui/M3Progress";
import { M3Chip, M3ChipGroup } from "@/components/ui/M3TabsChips";
import { M3FAB, M3Divider } from "@/components/ui/M3Components";
import { M3Tabs } from "@/components/ui/M3TabsChips";
import {
  BookOpen,
  Headphones,
  Search,
  Library,
  Star,
  Heart,
  ArrowRight,
  ArrowUp,
  Sparkles,
  FileText,
} from "lucide-react";
import { getCategoryColor } from "@/lib/categoryColors";

type GemstoneVariant =
  | "emerald"
  | "sapphire"
  | "amethyst"
  | "ruby"
  | "topaz"
  | "jade"
  | "opal";

// Seerat Book Card
function SeeratBookCard({ book }: { book: (typeof booksData)[0] }) {
  return (
    <Link href={`/books/${book.slug}`}>
      <Card
        gemstone="emerald"
        className="overflow-hidden h-full flex flex-col group cursor-pointer card-lift"
      >
        <div className="relative aspect-[3/4] overflow-hidden flex items-center justify-center bg-gradient-to-br from-emerald-container/30 to-jade-container/30">
          <BookOpen className="size-14 opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500" />
          {book.featured && (
            <div className="absolute top-2 right-2">
              <Star className="size-5 text-topaz fill-topaz drop-shadow-sm" />
            </div>
          )}
          {book.pdfUrl && (
            <div className="absolute bottom-2 left-2">
              <Badge
                variant="primary"
                size="sm"
                className="bg-emerald/90 text-white border-none shadow-sm"
              >
                <FileText className="size-3 mr-1" /> PDF
              </Badge>
            </div>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
          <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {book.title}
          </h3>
          <p className="text-sm opacity-75 mb-2 transition-colors duration-300">
            {book.author}
          </p>
          {book.rating && (
            <p className="text-sm font-bold mb-2 flex items-center gap-1">
              <Star className="size-4 fill-current text-topaz" />
              {book.rating}/5.0
            </p>
          )}
          <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
            {book.description}
          </p>
          <Button variant="emerald" size="sm" className="w-full group/btn">
            Read More{" "}
            <ArrowRight className="w-3 h-3 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </Button>
        </CardBody>
      </Card>
    </Link>
  );
}

// Audiobook Card
function AudiobookCard({
  audiobook,
}: {
  audiobook: (typeof audiobooksData)[0];
}) {
  const gemstone = getCategoryColor(audiobook.genre) as GemstoneVariant;
  return (
    <Link href={`/audiobooks/${audiobook.slug}`}>
      <Card
        gemstone={gemstone}
        className="overflow-hidden h-full flex flex-col group cursor-pointer card-lift"
      >
        <div className="relative aspect-video overflow-hidden flex items-center justify-center bg-gradient-to-br from-amethyst-container/20 to-sapphire-container/20">
          <Headphones className="size-12 opacity-20 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500" />
          <span className="absolute bottom-2 right-2 text-xs opacity-60 font-medium bg-black/10 backdrop-blur-sm px-2 py-0.5 rounded-md">
            {audiobook.duration} min
          </span>
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <CardBody className="flex-1 flex flex-col">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="amethyst" size="sm">
              {audiobook.genre}
            </Badge>
            {audiobook.featured && (
              <Badge variant="jade" size="sm">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {audiobook.title}
          </h3>
          <p className="text-sm opacity-75 mb-2 transition-colors duration-300">
            {audiobook.author}
          </p>
          <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
            {audiobook.description}
          </p>
          <Button variant="sapphire" size="sm" className="w-full group/btn">
            Listen Now{" "}
            <ArrowRight className="w-3 h-3 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </Button>
        </CardBody>
      </Card>
    </Link>
  );
}

export default function HomePage() {
  const featuredBooks = booksData.filter((b) => b.featured).slice(0, 4);
  const featuredAudiobooks = audiobooksData
    .filter((a) => a.featured)
    .slice(0, 4);

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeTab, setActiveTab] = useState("seerat");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const contentTabs = [
    {
      id: "seerat",
      label: "Seerat Books",
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      id: "audiobooks",
      label: "Audiobooks",
      icon: <Headphones className="w-4 h-4" />,
    },
  ];

  const filteredAudiobooks = selectedGenre
    ? audiobooksData.filter((a) => a.genre === selectedGenre)
    : featuredAudiobooks;

  return (
    <>
      {!isLoaded && <LinearProgress variant="emerald" size="sm" />}

      {/* ========= HERO ========= */}
      <section className="relative overflow-hidden hero-gradient-multi text-white py-20 lg:py-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-[10%] w-2 h-2 bg-white/30 rounded-full animate-float" />
          <div
            className="absolute top-20 right-[20%] w-1.5 h-1.5 bg-white/25 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-16 left-[30%] w-1 h-1 bg-white/20 rounded-full animate-float"
            style={{ animationDelay: "0.5s" }}
          />
          <div
            className="absolute bottom-24 right-[15%] w-1.5 h-1.5 bg-white/20 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute top-1/3 left-[60%] w-1 h-1 bg-white/15 rounded-full animate-float"
            style={{ animationDelay: "1.5s" }}
          />
          <div
            className="absolute top-2/3 right-[40%] w-2 h-2 bg-white/10 rounded-full animate-float"
            style={{ animationDelay: "3s" }}
          />
        </div>

        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6 max-w-2xl animate-m3-shared-axis">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium border border-white/10 shadow-lg shadow-black/5">
                  <Sparkles className="size-4 animate-pulse" />
                  Seerat & Islamic Audio Library
                </div>
                <h1 className="font-serif text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg">
                  Irisale Library
                </h1>
                <p className="text-xl text-white/85 leading-relaxed">
                  Explore the life of Prophet Muhammad (PBUH) through our
                  curated Seerat book collection with built-in PDF reader, and
                  listen to Islamic audiobooks across multiple genres.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-6">
                {[
                  { value: booksData.length, label: "Seerat Books" },
                  { value: audiobooksData.length, label: "Audiobooks" },
                  { value: audiobookGenres.length, label: "Genres" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className="glass-card rounded-xl p-4 text-center press-effect cursor-default hover:bg-white/15 transition-all duration-300 group"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <p className="text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300 inline-block">
                      {stat.value}
                    </p>
                    <p className="text-sm text-white/70 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/books">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group/cta"
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    Seerat Books
                    <ArrowRight className="w-4 h-4 ml-1 group-hover/cta:translate-x-1 transition-transform duration-300" />
                  </Button>
                </Link>
                <Link href="/audiobooks">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white/15 text-white border-2 border-white/30 hover:bg-white/25 backdrop-blur-md hover:border-white/50 transition-all duration-300 group/cta"
                  >
                    <Headphones className="w-5 h-5 mr-2" />
                    Audiobooks
                  </Button>
                </Link>
              </div>
            </div>

            {/* Visual */}
            <div className="relative h-80 rounded-2xl overflow-hidden glass-card flex items-center justify-center animate-m3-container-transform group">
              <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-15 transition-opacity duration-700">
                <Library className="w-48 h-48" />
              </div>
              <div className="relative text-center space-y-4 animate-float">
                <BookOpen className="w-20 h-20 text-white mx-auto drop-shadow-lg group-hover:scale-110 transition-transform duration-700" />
                <p className="font-serif text-2xl font-bold text-white drop-shadow-md">
                  Prophet&apos;s Biography Collection
                </p>
                <p className="text-sm text-white/60">
                  Read & Listen — Anytime, Anywhere
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========= TWO PILLARS — Seerat + Audiobooks ========= */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 -mt-12 relative z-10">
            <Link href="/books">
              <Card
                gemstone="emerald"
                className="cursor-pointer group overflow-hidden card-lift"
              >
                <CardBody className="flex items-center gap-5 py-8 px-6">
                  <div className="p-4 rounded-2xl bg-emerald-container/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                    <BookOpen className="size-10 text-emerald" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-serif text-2xl font-bold mb-1 group-hover:text-primary transition-colors duration-300">
                      Seerat Books
                    </h2>
                    <p className="text-sm opacity-70">
                      {booksData.length} books on the Prophet&apos;s biography
                      with PDF reader
                    </p>
                  </div>
                  <ArrowRight className="size-6 opacity-40 group-hover:opacity-70 group-hover:translate-x-1 transition-all duration-300" />
                </CardBody>
              </Card>
            </Link>
            <Link href="/audiobooks">
              <Card
                gemstone="amethyst"
                className="cursor-pointer group overflow-hidden card-lift"
              >
                <CardBody className="flex items-center gap-5 py-8 px-6">
                  <div className="p-4 rounded-2xl bg-amethyst-container/30 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500">
                    <Headphones className="size-10 text-amethyst" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-serif text-2xl font-bold mb-1 group-hover:text-primary transition-colors duration-300">
                      Audiobooks
                    </h2>
                    <p className="text-sm opacity-70">
                      {audiobooksData.length} audiobooks across{" "}
                      {audiobookGenres.length} genres
                    </p>
                  </div>
                  <ArrowRight className="size-6 opacity-40 group-hover:opacity-70 group-hover:translate-x-1 transition-all duration-300" />
                </CardBody>
              </Card>
            </Link>
          </div>
        </Container>
      </Section>

      <M3Divider />

      {/* ========= TABBED FEATURED CONTENT ========= */}
      <Section className="bg-surface-container/50">
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <Badge variant="primary" size="lg">
                ✦ Featured
              </Badge>
              <h2 className="font-serif text-4xl font-bold text-text">
                Featured Content
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                Explore our hand-picked Seerat books and audiobooks
              </p>
            </div>

            <M3Tabs
              tabs={contentTabs}
              activeTab={activeTab}
              onTabChange={(id) => {
                setActiveTab(id);
                setSelectedGenre(null);
              }}
              variant="primary"
            />

            <div className="animate-m3-shared-axis">
              {activeTab === "seerat" ? (
                <>
                  <Grid columns={4}>
                    {featuredBooks.map((book) => (
                      <SeeratBookCard key={book.id} book={book} />
                    ))}
                  </Grid>
                  <div className="text-center mt-8">
                    <Link href="/books">
                      <Button variant="emerald" size="lg">
                        View All Seerat Books{" "}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  {/* Genre Chips for Audiobooks */}
                  <div className="mb-6">
                    <M3ChipGroup>
                      <M3Chip
                        label="Featured"
                        variant="filter"
                        selected={!selectedGenre}
                        onClick={() => setSelectedGenre(null)}
                      />
                      {audiobookGenres.map((genre) => {
                        const gem = getCategoryColor(genre) as GemstoneVariant;
                        return (
                          <M3Chip
                            key={genre}
                            label={genre}
                            variant="filter"
                            selected={selectedGenre === genre}
                            onClick={() =>
                              setSelectedGenre(
                                selectedGenre === genre ? null : genre,
                              )
                            }
                            gemstone={gem}
                          />
                        );
                      })}
                    </M3ChipGroup>
                  </div>
                  <Grid columns={4}>
                    {filteredAudiobooks.slice(0, 4).map((audiobook) => (
                      <AudiobookCard key={audiobook.id} audiobook={audiobook} />
                    ))}
                  </Grid>
                  <div className="text-center mt-8">
                    <Link href="/audiobooks">
                      <Button variant="amethyst" size="lg">
                        Explore All Audiobooks{" "}
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <M3Divider />

      {/* ========= AUDIOBOOK GENRES GRID ========= */}
      <Section>
        <Container>
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <Badge variant="amethyst" size="lg">
                🎧 Browse
              </Badge>
              <h2 className="font-serif text-4xl font-bold text-text">
                Audiobook Genres
              </h2>
              <p className="text-lg text-text-secondary max-w-2xl mx-auto">
                Explore Islamic audiobooks organized by genre
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 stagger-children">
              {audiobookGenres.map((genre) => {
                const gemstone = getCategoryColor(genre) as GemstoneVariant;
                const count = audiobooksData.filter(
                  (a) => a.genre === genre,
                ).length;
                return (
                  <Link
                    key={genre}
                    href={`/categories/${genre.replace(/\s+/g, "-").toLowerCase()}`}
                  >
                    <Card
                      gemstone={gemstone}
                      className="h-full cursor-pointer group card-lift"
                    >
                      <CardBody className="text-center py-8">
                        <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-current/5 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                          <Headphones className="size-6 opacity-50 group-hover:opacity-80 transition-opacity" />
                        </div>
                        <p className="font-serif font-bold text-lg group-hover:text-primary transition-colors duration-300">
                          {genre}
                        </p>
                        <p className="text-sm opacity-70 mt-2">
                          {count} audiobooks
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

      <M3Divider />

      {/* ========= CTA ========= */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-container via-jade-container to-sapphire-container" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-[15%] w-2 h-2 bg-primary/20 rounded-full animate-float" />
          <div
            className="absolute bottom-12 right-[20%] w-1.5 h-1.5 bg-secondary/20 rounded-full animate-float"
            style={{ animationDelay: "1.5s" }}
          />
        </div>
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mx-auto">
              <Sparkles className="size-8 text-emerald animate-pulse" />
            </div>
            <h2 className="font-serif text-4xl font-bold text-text">
              Help Preserve the Prophet&apos;s Legacy
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Contribute Seerat books, audiobook recordings, or help translate
              existing works into more languages. Together we can preserve
              Islamic heritage.
            </p>
            <Link href="/contribute">
              <Button
                variant="emerald"
                size="lg"
                className="mt-4 group/cta hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
              >
                <Heart className="w-5 h-5 mr-2 group-hover/cta:scale-110 transition-transform duration-300" />
                Start Contributing
                <ArrowRight className="w-4 h-4 ml-1 group-hover/cta:translate-x-1 transition-transform duration-300" />
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Scroll to Top FAB */}
      {showScrollTop && (
        <M3FAB
          icon={<ArrowUp className="w-6 h-6" />}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          position="bottom-right"
          variant="primary"
        />
      )}
    </>
  );
}
