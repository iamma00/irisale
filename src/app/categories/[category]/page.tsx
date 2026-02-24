"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { audiobooksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Grid } from "@/components/ui/Grid";
import { getCategoryColor } from "@/lib/categoryColors";
import { ArrowLeft, Headphones, Sparkles, Play } from "lucide-react";

type GemstoneVariant =
  | "emerald"
  | "sapphire"
  | "amethyst"
  | "ruby"
  | "topaz"
  | "jade"
  | "opal";

const gemstoneGradientMap: Record<GemstoneVariant, string> = {
  emerald: "from-[#06684a] via-[#0d9b6f] to-[#1a5a52]",
  sapphire: "from-[#0c3d77] via-[#1e5ba8] to-[#0c3d77]",
  amethyst: "from-[#5b2b5f] via-[#7b3b8f] to-[#5b2b5f]",
  ruby: "from-[#8b1538] via-[#c4254e] to-[#8b1538]",
  topaz: "from-[#7a4f1f] via-[#b8762e] to-[#7a4f1f]",
  jade: "from-[#1a5a52] via-[#2b8a7e] to-[#1a5a52]",
  opal: "from-[#4a5757] via-[#6b7878] to-[#4a5757]",
};

export default function CategoryPage() {
  const params = useParams();
  const categoryParam = params.category as string;
  const genreName = decodeURIComponent(categoryParam);

  const genreAudiobooks = audiobooksData.filter((a) => a.genre === genreName);

  const gemstone = getCategoryColor(genreName) as GemstoneVariant;
  const gradientClass =
    gemstoneGradientMap[gemstone] || gemstoneGradientMap.amethyst;

  if (genreAudiobooks.length === 0) {
    return (
      <Section className="min-h-[60vh] flex items-center">
        <Container>
          <div className="text-center">
            <Headphones
              size={48}
              className="mx-auto text-muted mb-4 opacity-50"
            />
            <h2 className="font-serif text-2xl font-bold text-text mb-2">
              Genre not found
            </h2>
            <p className="text-text-secondary mb-6">
              The genre &ldquo;{genreName}&rdquo; does not exist or has no
              audiobooks.
            </p>
            <Link href="/categories">
              <Button>
                <ArrowLeft size={16} className="mr-2" />
                Back to Genres
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      {/* Genre Header — Gemstone gradient */}
      <section
        className={`relative overflow-hidden py-16 bg-gradient-to-br ${gradientClass} text-white`}
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-6 left-[12%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div
            className="absolute bottom-10 right-[18%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <Container>
          <div className="relative z-10">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft size={18} />
              Back to Genres
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="size-6 opacity-70" />
              <Badge
                variant="primary"
                className="bg-white/20 text-white border-none"
              >
                {gemstone.charAt(0).toUpperCase() + gemstone.slice(1)}{" "}
                Collection
              </Badge>
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg mb-4">
              {genreName}
            </h1>
            <p className="text-white/80 max-w-2xl">
              Explore all audiobooks in the {genreName} genre
            </p>
            <div className="mt-4">
              <Badge
                variant="primary"
                className="bg-white/20 text-white border-none"
              >
                {genreAudiobooks.length}{" "}
                {genreAudiobooks.length === 1 ? "Audiobook" : "Audiobooks"}
              </Badge>
            </div>
          </div>
        </Container>
      </section>

      {/* Audiobooks Grid */}
      <Section>
        <Container>
          <Grid cols={3}>
            {genreAudiobooks.map((audiobook) => (
              <Link key={audiobook.id} href={`/audiobooks/${audiobook.slug}`}>
                <Card
                  gemstone={gemstone}
                  className="overflow-hidden flex flex-col h-full group"
                >
                  {/* Cover placeholder */}
                  <div
                    className={`relative bg-gradient-to-br ${gradientClass} aspect-video overflow-hidden`}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Headphones className="text-white size-12 opacity-40" />
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge
                        variant="secondary"
                        size="sm"
                        className="bg-white/20 text-white border-none"
                      >
                        <Play size={10} className="mr-1" /> Audio
                      </Badge>
                    </div>
                  </div>

                  <CardBody className="flex-1 flex flex-col">
                    <Badge variant="secondary" size="sm" className="w-fit mb-2">
                      {audiobook.language}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                      {audiobook.title}
                    </h3>
                    <p className="text-sm opacity-70 mb-2 flex-1">
                      {audiobook.author}
                    </p>
                    {audiobook.duration && (
                      <p className="text-xs opacity-60 mb-4">
                        {audiobook.duration}
                      </p>
                    )}
                    <Button variant="outline" size="sm" className="w-full">
                      Listen Now
                    </Button>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </Grid>
        </Container>
      </Section>
    </>
  );
}
