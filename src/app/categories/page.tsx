"use client";

import React from "react";
import Link from "next/link";
import { audiobooksData, audiobookGenres } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Grid } from "@/components/ui/Section";
import { getCategoryColor } from "@/lib/categoryColors";
import { Headphones, Sparkles } from "lucide-react";

type GemstoneVariant =
  | "emerald"
  | "sapphire"
  | "amethyst"
  | "ruby"
  | "topaz"
  | "jade"
  | "opal";

const genreDescriptions: Record<string, string> = {
  Quran: "Recitations and teachings of the Holy Quran",
  Hadith: "Collections and explanations of authentic hadith",
  "Islamic History": "Historical events and periods in Islam",
  "Islamic Studies": "Comprehensive Islamic education and learning",
  Spirituality: "Spiritual development and inner growth in Islam",
  Tafsir: "Detailed interpretation of Quranic verses",
  Fiqh: "Islamic jurisprudence and law",
  Biography: "Life stories of Islamic scholars and the Prophet ﷺ",
};

const genres = audiobookGenres.map((genre) => ({
  name: genre,
  count: audiobooksData.filter((a) => a.genre === genre).length,
  description: genreDescriptions[genre] || "Explore this genre",
}));

// Map gemstones to badge variants
const gemstoneBadgeMap: Record<
  string,
  "primary" | "secondary" | "amethyst" | "ruby" | "topaz" | "jade" | "opal"
> = {
  emerald: "primary",
  sapphire: "secondary",
  amethyst: "amethyst",
  ruby: "ruby",
  topaz: "topaz",
  jade: "jade",
  opal: "opal",
};

export default function CategoriesPage() {
  return (
    <>
      {/* Header — Amethyst gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#5b2b5f] via-[#7b3b8f] to-[#5b2b5f] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-8 left-[15%] w-2 h-2 bg-white/20 rounded-full animate-float"
            style={{ animationDelay: "0s" }}
          />
          <div
            className="absolute top-16 right-[25%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              Genres
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              Audiobook Genres
            </h1>
            <p className="text-white/80 max-w-2xl">
              Browse our audiobook collection organized by genre — from Quran
              recitations to Islamic history.
            </p>
            <Badge
              variant="amethyst"
              className="bg-white/20 text-white border-none"
            >
              {audiobookGenres.length} Genres · {audiobooksData.length}{" "}
              Audiobooks
            </Badge>
          </div>
        </Container>
      </section>

      {/* Genres Grid - Each card with its gemstone color */}
      <Section>
        <Container>
          <Grid columns={2}>
            {genres.map((genre) => {
              const gemstone = getCategoryColor(genre.name) as GemstoneVariant;
              const badgeVariant = gemstoneBadgeMap[gemstone] || "primary";

              return (
                <Link
                  key={genre.name}
                  href={`/categories/${encodeURIComponent(genre.name)}`}
                >
                  <Card
                    gemstone={gemstone}
                    className="h-full cursor-pointer group overflow-hidden"
                  >
                    <CardBody className="flex flex-col h-full justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2.5 rounded-xl bg-black/10 dark:bg-white/10 group-hover:scale-110 transition-transform duration-300">
                            <Headphones className="size-6" />
                          </div>
                          <Badge variant={badgeVariant} size="sm">
                            {gemstone.charAt(0).toUpperCase() +
                              gemstone.slice(1)}
                          </Badge>
                        </div>
                        <h3 className="font-serif text-xl font-bold mb-2 group-hover:opacity-80 transition-opacity">
                          {genre.name}
                        </h3>
                        <p className="text-sm opacity-75 line-clamp-2 mb-4">
                          {genre.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold opacity-70">
                          {genre.count}{" "}
                          {genre.count === 1 ? "Audiobook" : "Audiobooks"}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-80 hover:opacity-100"
                        >
                          Browse →
                        </Button>
                      </div>
                    </CardBody>
                  </Card>
                </Link>
              );
            })}
          </Grid>
        </Container>
      </Section>
    </>
  );
}
