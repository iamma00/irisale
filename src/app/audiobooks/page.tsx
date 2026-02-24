"use client";

import React from "react";
import Link from "next/link";
import { audiobooksData, audiobookGenres, languages } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { M3TextField } from "@/components/ui/M3Inputs";
import { M3Chip, M3ChipGroup } from "@/components/ui/M3TabsChips";
import { M3Divider } from "@/components/ui/M3Components";
import { getCategoryColor } from "@/lib/categoryColors";
import { Headphones, Sparkles, Search, X, ArrowRight } from "lucide-react";

type GemstoneVariant = "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";

export default function AudiobooksPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedGenre, setSelectedGenre] = React.useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = React.useState<string | null>(null);

  const filteredAudiobooks = audiobooksData.filter((audiobook) => {
    const matchesSearch =
      !searchQuery ||
      audiobook.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audiobook.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = !selectedGenre || audiobook.genre === selectedGenre;
    const matchesLanguage = !selectedLanguage || audiobook.language === selectedLanguage;
    return matchesSearch && matchesGenre && matchesLanguage;
  });

  return (
    <>
      {/* Header -- Amethyst gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#5b2b5f] via-[#7b3b8f] to-[#5b2b5f] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 left-[10%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div className="absolute bottom-12 right-[20%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              Listen
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              Audiobooks Library
            </h1>
            <p className="text-white/80 max-w-2xl">
              Listen to expertly narrated Islamic content across {audiobookGenres.length} genres
            </p>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant="amethyst" className="bg-white/20 text-white border-none">
                <Headphones className="size-3 mr-1" /> {audiobooksData.length} Audiobooks
              </Badge>
              <Badge variant="amethyst" className="bg-white/20 text-white border-none">
                {audiobookGenres.length} Genres
              </Badge>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          {/* Search & Filters */}
          <div className="space-y-6 mb-8">
            <M3TextField
              label="Search audiobooks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leadingIcon={<Search className="w-5 h-5" />}
              trailingIcon={searchQuery ? (
                <button onClick={() => setSearchQuery("")} className="hover:text-text transition-colors">
                  <X className="w-4 h-4" />
                </button>
              ) : undefined}
              variant="outlined"
              gemstone="amethyst"
            />

            {/* Genre Chips */}
            <div>
              <h3 className="text-sm font-medium text-text-secondary mb-3">Genre</h3>
              <M3ChipGroup>
                <M3Chip
                  label="All Genres"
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
                      onClick={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
                      gemstone={gem}
                    />
                  );
                })}
              </M3ChipGroup>
            </div>

            {/* Language Chips */}
            <div>
              <h3 className="text-sm font-medium text-text-secondary mb-3">Language</h3>
              <M3ChipGroup>
                <M3Chip
                  label="All"
                  variant="filter"
                  selected={!selectedLanguage}
                  onClick={() => setSelectedLanguage(null)}
                />
                {languages.map((lang) => (
                  <M3Chip
                    key={lang.code}
                    label={lang.label}
                    variant="filter"
                    selected={selectedLanguage === lang.code}
                    onClick={() => setSelectedLanguage(selectedLanguage === lang.code ? null : lang.code)}
                    gemstone="amethyst"
                  />
                ))}
              </M3ChipGroup>
            </div>

            {(selectedGenre || selectedLanguage || searchQuery) && (
              <Button
                variant="text"
                size="sm"
                onClick={() => {
                  setSelectedGenre(null);
                  setSelectedLanguage(null);
                  setSearchQuery("");
                }}
              >
                <X className="w-4 h-4 mr-1" /> Reset Filters
              </Button>
            )}
          </div>

          <M3Divider />

          {/* Results */}
          <div className="my-6">
            <p className="text-muted font-medium">
              Showing {filteredAudiobooks.length} of {audiobooksData.length} audiobooks
            </p>
          </div>

          {filteredAudiobooks.length > 0 ? (
            <Grid columns={4}>
              {filteredAudiobooks.map((audiobook) => {
                const gemstone = getCategoryColor(audiobook.genre) as GemstoneVariant;
                return (
                  <Card
                    key={audiobook.id}
                    gemstone={gemstone}
                    className="overflow-hidden h-full flex flex-col group cursor-pointer"
                  >
                    <div className="relative aspect-video bg-gradient-to-br from-amethyst-container/30 to-sapphire-container/30 overflow-hidden flex items-center justify-center flex-col gap-2">
                      <Headphones className="size-12 opacity-40" />
                      <span className="text-xs text-muted font-medium">{audiobook.duration} min</span>
                    </div>
                    <CardBody className="flex-1 flex flex-col">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="amethyst" size="sm">{audiobook.genre}</Badge>
                        {audiobook.featured && (
                          <Badge variant="jade" size="sm">Featured</Badge>
                        )}
                      </div>
                      <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                        {audiobook.title}
                      </h3>
                      <p className="text-sm opacity-75 mb-2">{audiobook.author}</p>
                      <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">{audiobook.description}</p>
                      <Link href={`/audiobooks/${audiobook.slug}`}>
                        <Button variant="amethyst" size="sm" className="w-full">
                          Listen <ArrowRight className="w-3 h-3 ml-2" />
                        </Button>
                      </Link>
                    </CardBody>
                  </Card>
                );
              })}
            </Grid>
          ) : (
            <div className="text-center py-12">
              <Headphones className="size-12 mx-auto text-muted opacity-40 mb-4" />
              <p className="text-muted mb-4">No audiobooks match your filters</p>
              <Button onClick={() => { setSelectedGenre(null); setSelectedLanguage(null); setSearchQuery(""); }}>
                Clear Filters
              </Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
