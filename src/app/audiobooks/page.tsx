"use client";

import React from "react";
import Link from "next/link";
import { audiobooksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { Input } from "@/components/ui/Input";
import { Music } from "lucide-react";

export default function AudiobooksPage() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredAudiobooks = audiobooksData.filter(
    (audiobook) =>
      audiobook.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audiobook.author.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <>
      <Section className="border-b border-border">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            Audiobooks Library
          </h1>
          <p className="text-muted">
            Listen to expertly narrated Islamic content
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-8">
            <Input
              type="text"
              placeholder="Search audiobooks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-md"
            />
          </div>

          {filteredAudiobooks.length > 0 ? (
            <>
              <p className="text-muted mb-8">
                Showing {filteredAudiobooks.length} of {audiobooksData.length}{" "}
                audiobooks
              </p>
              <Grid columns={4}>
                {filteredAudiobooks.map((audiobook) => (
                  <Card
                    key={audiobook.id}
                    className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group"
                  >
                    <div className="relative aspect-video bg-gradient-to-br from-secondary/10 to-primary/10 overflow-hidden flex items-center justify-center flex-col gap-2">
                      <Music className="text-secondary/50 size-12" />
                      <span className="text-xs text-muted">
                        {audiobook.duration} min
                      </span>
                    </div>
                    <CardBody className="flex-1 flex flex-col">
                      <Badge
                        variant="secondary"
                        size="sm"
                        className="mb-2 w-fit"
                      >
                        {audiobook.language}
                      </Badge>
                      <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {audiobook.title}
                      </h3>
                      <p className="text-sm text-muted mb-2">
                        {audiobook.author}
                      </p>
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
                ))}
              </Grid>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted mb-4">No audiobooks match your search</p>
              <Button onClick={() => setSearchQuery("")}>Clear Search</Button>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
