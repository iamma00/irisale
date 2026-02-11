import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { audiobooksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { AudioPlayer } from "@/components/shared/AudioPlayer";
import { Music } from "lucide-react";
import type { Metadata } from "next";

interface AudiobookDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: AudiobookDetailPageProps): Promise<Metadata> {
  const audiobook = audiobooksData.find((a) => a.slug === params.slug);

  if (!audiobook) {
    return {
      title: "Audiobook Not Found",
      description: "The requested audiobook could not be found.",
    };
  }

  return {
    title: `${audiobook.title} | Irisale`,
    description: audiobook.description,
    openGraph: {
      title: audiobook.title,
      description: audiobook.description,
      url: `https://irisale.com/audiobooks/${audiobook.slug}`,
    },
  };
}

export function generateStaticParams() {
  return audiobooksData.map((audiobook) => ({
    slug: audiobook.slug,
  }));
}

export default function AudiobookDetailPage({
  params,
}: AudiobookDetailPageProps) {
  const audiobook = audiobooksData.find((a) => a.slug === params.slug);

  if (!audiobook) {
    notFound();
  }

  const relatedAudiobooks = audiobooksData
    .filter((a) => a.category === audiobook.category && a.id !== audiobook.id)
    .slice(0, 3);

  return (
    <>
      {/* Audiobook Header */}
      <Section className="border-b border-border">
        <Container>
          <Link
            href="/audiobooks"
            className="text-primary hover:underline mb-4 inline-block"
          >
            ← Back to Audiobooks
          </Link>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            {audiobook.title}
          </h1>
          <p className="text-lg text-muted">by {audiobook.author}</p>
        </Container>
      </Section>

      {/* Audiobook Content */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cover & Player */}
            <div className="lg:col-span-1">
              <div className="aspect-video bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg mb-6 flex items-center justify-center">
                <Music className="text-secondary/50 size-20" />
              </div>

              <div className="space-y-6">
                <AudioPlayer audioUrl={audiobook.audioUrl} />

                <div>
                  <h3 className="font-semibold text-text mb-3">Details</h3>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-sm text-muted">Language</dt>
                      <dd className="text-text capitalize">
                        {audiobook.language}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted">Duration</dt>
                      <dd className="text-text">
                        {audiobook.duration} minutes
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted">Category</dt>
                      <dd className="text-text">{audiobook.category}</dd>
                    </div>
                    {audiobook.rating && (
                      <div>
                        <dt className="text-sm text-muted">Rating</dt>
                        <dd className="text-text">{audiobook.rating} / 5.0</dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="space-y-3">
                  <Button variant="secondary" size="lg" className="w-full">
                    Download
                  </Button>
                  <Button variant="outline" size="lg" className="w-full">
                    Add to Favorites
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

                <div>
                  <h2 className="font-serif text-2xl font-bold text-text mb-4">
                    Narrator
                  </h2>
                  <Card>
                    <CardBody>
                      <h3 className="font-semibold text-text mb-2">
                        {audiobook.author}
                      </h3>
                      <p className="text-muted">
                        Listen to more works by this narrator
                      </p>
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
        <Section variant="alternate">
          <Container>
            <h2 className="font-serif text-3xl font-bold text-text mb-12">
              Related Audiobooks
            </h2>
            <Grid columns={3}>
              {relatedAudiobooks.map((related) => (
                <Card
                  key={related.id}
                  className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-secondary/10 to-primary/10 overflow-hidden flex items-center justify-center flex-col gap-2">
                    <Music className="text-secondary/50 size-12" />
                    <span className="text-xs text-muted">
                      {related.duration} min
                    </span>
                  </div>
                  <CardBody className="flex-1 flex flex-col">
                    <Badge variant="secondary" size="sm" className="mb-2 w-fit">
                      {related.language}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-sm text-muted mb-2">{related.author}</p>
                    <p className="text-sm text-text line-clamp-2 flex-1 mb-4">
                      {related.description}
                    </p>
                    <Link href={`/audiobooks/${related.slug}`}>
                      <Button variant="outline" size="sm" className="w-full">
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
