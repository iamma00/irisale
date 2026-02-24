"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { audiobooksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { M3Divider } from "@/components/ui/M3Components";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { useFavorites } from "@/hooks/useFavorites";
import { useToast } from "@/providers/ToastProvider";
import {
  Headphones,
  ArrowLeft,
  Download,
  Heart,
  Sparkles,
  Clock,
  Tag,
  Star,
  BookOpen,
} from "lucide-react";

export default function AudiobookDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const audiobook = audiobooksData.find((a) => a.slug === slug);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toast } = useToast();

  if (!audiobook) {
    return (
      <Section className="min-h-[60vh] flex items-center">
        <Container>
          <div className="text-center">
            <Headphones
              size={48}
              className="mx-auto text-muted mb-4 opacity-50"
            />
            <h2 className="font-serif text-2xl font-bold text-text mb-2">
              Audiobook Not Found
            </h2>
            <p className="text-text-secondary mb-6">
              The requested audiobook could not be found.
            </p>
            <Link href="/audiobooks">
              <Button>
                <ArrowLeft size={16} className="mr-2" /> Back to Audiobooks
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  const favorited = isFavorite(audiobook.id);

  const handleToggleFavorite = () => {
    toggleFavorite({
      id: audiobook.id,
      type: "audiobook",
      title: audiobook.title,
      slug: audiobook.slug,
    });
    toast(
      favorited ? "Removed from favorites" : "Added to favorites",
      favorited ? "info" : "success",
    );
  };

  const handleDownload = () => {
    if (audiobook.audioUrl) {
      const a = document.createElement("a");
      a.href = audiobook.audioUrl;
      a.download = `${audiobook.title}.mp3`;
      a.click();
      toast("Download started", "success");
    } else {
      toast("No download available", "warning");
    }
  };

  const relatedAudiobooks = audiobooksData
    .filter((a) => a.genre === audiobook.genre && a.id !== audiobook.id)
    .slice(0, 3);

  return (
    <>
      {/* Audiobook Header — Amethyst gradient */}
      <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#5b2b5f] via-[#7b3b8f] to-[#5b2b5f] text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-6 left-[12%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div
            className="absolute bottom-10 right-[18%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <Container>
          <div className="relative z-10">
            <Breadcrumbs
              currentLabel={audiobook.title}
              className="mb-4 text-white/70 [&_a]:text-white/70 [&_a:hover]:text-white [&_svg]:text-white/50 [&_[aria-current]]:text-white"
            />
            <div className="flex items-center gap-3 mb-3">
              <Sparkles className="size-5 opacity-70" />
              <Badge
                variant="amethyst"
                className="bg-white/20 text-white border-none"
              >
                Audiobook
              </Badge>
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg mb-4">
              {audiobook.title}
            </h1>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <p className="text-lg text-white/80">by {audiobook.author}</p>
              <ShareButtons
                title={audiobook.title}
                className="[&_button]:bg-white/15 [&_button]:text-white [&_button:hover]:bg-white/25"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Audiobook Content */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cover & Player */}
            <div className="lg:col-span-1">
              <div className="aspect-video bg-gradient-to-br from-amethyst-container/30 to-sapphire-container/30 rounded-xl mb-6 flex items-center justify-center shadow-lg">
                <Headphones className="size-20 opacity-40" />
              </div>

              <div className="space-y-6">
                <AudioPlayer audioUrl={audiobook.audioUrl} />

                <Card cardVariant="filled">
                  <CardBody className="space-y-3">
                    <h3 className="font-semibold text-text">Details</h3>
                    <dl className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-muted" />
                        <dt className="text-sm text-muted">Language</dt>
                        <dd className="text-text capitalize ml-auto font-medium">
                          {audiobook.language_native || audiobook.language}
                        </dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted" />
                        <dt className="text-sm text-muted">Duration</dt>
                        <dd className="text-text ml-auto font-medium">
                          {audiobook.duration} minutes
                        </dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <Headphones className="w-4 h-4 text-muted" />
                        <dt className="text-sm text-muted">Genre</dt>
                        <dd className="text-text ml-auto font-medium">
                          {audiobook.genre}
                        </dd>
                      </div>
                      {audiobook.rating && (
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-muted" />
                          <dt className="text-sm text-muted">Rating</dt>
                          <dd className="text-text ml-auto font-medium">
                            {audiobook.rating} / 5.0
                          </dd>
                        </div>
                      )}
                    </dl>
                  </CardBody>
                </Card>

                <div className="space-y-3">
                  <Button
                    variant="amethyst"
                    size="lg"
                    className="w-full"
                    onClick={handleDownload}
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className={`w-full ${favorited ? "text-ruby" : ""}`}
                    onClick={handleToggleFavorite}
                  >
                    <Heart
                      className={`w-5 h-5 mr-2 ${favorited ? "fill-current" : ""}`}
                    />
                    {favorited ? "Remove from Favorites" : "Add to Favorites"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-text mb-4">
                    About This Audiobook
                  </h2>
                  <p className="text-text leading-relaxed">
                    {audiobook.description}
                  </p>
                </div>

                <M3Divider />

                <div>
                  <h2 className="font-serif text-2xl font-bold text-text mb-4">
                    Narrator
                  </h2>
                  <Card cardVariant="filled">
                    <CardBody className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-amethyst-container flex items-center justify-center">
                        <Headphones className="size-6 text-amethyst" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text">
                          {audiobook.author}
                        </h3>
                        <p className="text-muted text-sm">
                          Listen to more works by this narrator
                        </p>
                      </div>
                    </CardBody>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Audiobooks */}
      {relatedAudiobooks.length > 0 && (
        <Section className="bg-amethyst-tint">
          <Container>
            <h2 className="font-serif text-3xl font-bold text-text mb-12">
              Related Audiobooks
            </h2>
            <Grid columns={3}>
              {relatedAudiobooks.map((related) => (
                <Card
                  key={related.id}
                  gemstone="amethyst"
                  className="overflow-hidden h-full flex flex-col group"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-amethyst-container/30 to-sapphire-container/30 overflow-hidden flex items-center justify-center flex-col gap-2">
                    <Headphones className="size-12 opacity-40" />
                    <span className="text-xs text-muted font-medium">
                      {related.duration} min
                    </span>
                  </div>
                  <CardBody className="flex-1 flex flex-col">
                    <Badge variant="amethyst" size="sm" className="mb-2 w-fit">
                      {related.language_native || related.language}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                      {related.title}
                    </h3>
                    <p className="text-sm opacity-75 mb-2">{related.author}</p>
                    <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
                      {related.description}
                    </p>
                    <Link href={`/audiobooks/${related.slug}`}>
                      <Button variant="amethyst" size="sm" className="w-full">
                        Listen
                      </Button>
                    </Link>
                  </CardBody>
                </Card>
              ))}
            </Grid>
          </Container>
        </Section>
      )}
    </>
  );
}
