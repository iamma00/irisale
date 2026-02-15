import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { booksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { getCategoryColor } from "@/lib/categoryColors";
import { BookOpen, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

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

interface BookDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const book = booksData.find((b) => b.slug === params.slug);

  if (!book) {
    return {
      title: "Book Not Found",
      description: "The requested book could not be found.",
    };
  }

  return {
    title: `${book.title} | Irisale`,
    description: book.description,
    openGraph: {
      title: book.title,
      description: book.description,
      url: `https://irisale.com/books/${book.slug}`,
    },
  };
}

export function generateStaticParams() {
  return booksData.map((book) => ({
    slug: book.slug,
  }));
}

export default function BookDetailPage({ params }: BookDetailPageProps) {
  const book = booksData.find((b) => b.slug === params.slug);

  if (!book) {
    notFound();
  }

  const relatedBooks = booksData
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 3);

  const gemstone = getCategoryColor(book.category) as GemstoneVariant;
  const gradientClass =
    gemstoneGradientMap[gemstone] || gemstoneGradientMap.emerald;

  return (
    <>
      {/* Book Header — Gemstone gradient */}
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
              href="/books"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft size={18} />
              Back to Books
            </Link>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg mb-4">
              {book.title}
            </h1>
            <p className="text-lg text-white/80">by {book.author}</p>
          </div>
        </Container>
      </section>

      {/* Book Content */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cover & Info */}
            <div className="lg:col-span-1">
              <div
                className={`aspect-video bg-gradient-to-br ${gradientClass} rounded-xl mb-6 flex items-center justify-center shadow-lg`}
              >
                <BookOpen className="text-white size-16 opacity-40" />
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-text mb-3">
                    Book Information
                  </h3>
                  <dl className="space-y-3">
                    {book.language_native && (
                      <div>
                        <dt className="text-sm text-text-secondary">
                          Language
                        </dt>
                        <dd className="text-text font-medium">
                          {book.language_native}
                        </dd>
                      </div>
                    )}
                    {book.publisher && (
                      <div>
                        <dt className="text-sm text-text-secondary">
                          Publisher
                        </dt>
                        <dd className="text-text">{book.publisher}</dd>
                      </div>
                    )}
                    {book.publishedDate && (
                      <div>
                        <dt className="text-sm text-text-secondary">
                          Published
                        </dt>
                        <dd className="text-text">{book.publishedDate}</dd>
                      </div>
                    )}
                    {book.pages && (
                      <div>
                        <dt className="text-sm text-text-secondary">Pages</dt>
                        <dd className="text-text">{book.pages}</dd>
                      </div>
                    )}
                    {book.isbn && (
                      <div>
                        <dt className="text-sm text-text-secondary">ISBN</dt>
                        <dd className="text-text font-mono text-sm">
                          {book.isbn}
                        </dd>
                      </div>
                    )}
                    {book.edition && (
                      <div>
                        <dt className="text-sm text-text-secondary">Edition</dt>
                        <dd className="text-text">{book.edition}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="text-sm text-text-secondary">Category</dt>
                      <dd className="text-text">{book.category}</dd>
                    </div>
                    {book.rating && (
                      <div>
                        <dt className="text-sm text-text-secondary">Rating</dt>
                        <dd className="text-text font-medium">
                          {book.rating} / 5.0 ⭐
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                {/* Subjects / Metadata Tags */}
                {book.subjects && book.subjects.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-text mb-3">Subjects</h3>
                    <div className="flex flex-wrap gap-2">
                      {book.subjects.map((subject, idx) => (
                        <Badge key={idx} variant="secondary" size="sm">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Available Formats */}
                {book.formats && book.formats.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-text mb-3">Formats</h3>
                    <div className="flex flex-wrap gap-2">
                      {book.formats.map((format, idx) => (
                        <div
                          key={idx}
                          className="px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary rounded-full text-sm font-medium"
                        >
                          {format.toUpperCase()}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  <Button size="lg" className="w-full">
                    Read Online
                  </Button>
                  <Button variant="secondary" size="lg" className="w-full">
                    Borrow (14 days)
                  </Button>
                  <Button variant="outline" size="lg" className="w-full">
                    Download
                  </Button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-text mb-4">
                    About This Book
                  </h2>
                  <p className="text-text leading-relaxed">
                    {book.description}
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl font-bold text-text mb-4">
                    About the Author
                  </h2>
                  <Card>
                    <CardBody>
                      <h3 className="font-semibold text-text mb-2">
                        {book.author}
                      </h3>
                      <p className="text-muted">
                        Learn more about this author and their other works.
                      </p>
                    </CardBody>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related Books */}
      {relatedBooks.length > 0 && (
        <Section className="bg-surface-container">
          <Container>
            <h2 className="font-serif text-3xl font-bold text-text mb-12">
              Related Books
            </h2>
            <Grid columns={3}>
              {relatedBooks.map((relatedBook) => {
                const relGemstone = getCategoryColor(
                  relatedBook.category,
                ) as GemstoneVariant;
                return (
                  <Card
                    key={relatedBook.id}
                    gemstone={relGemstone}
                    className="overflow-hidden h-full flex flex-col group"
                  >
                    <div className="relative aspect-video overflow-hidden bg-black/5 dark:bg-white/5">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <BookOpen className="size-10 opacity-30" />
                      </div>
                    </div>
                    <CardBody className="flex-1 flex flex-col">
                      <Badge variant="primary" size="sm" className="mb-2 w-fit">
                        {relatedBook.language}
                      </Badge>
                      <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                        {relatedBook.title}
                      </h3>
                      <p className="text-sm opacity-70 mb-2">
                        {relatedBook.author}
                      </p>
                      <p className="text-sm opacity-80 line-clamp-2 flex-1 mb-4">
                        {relatedBook.description}
                      </p>
                      <Link href={`/books/${relatedBook.slug}`}>
                        <Button variant="outline" size="sm" className="w-full">
                          Read More
                        </Button>
                      </Link>
                    </CardBody>
                  </Card>
                );
              })}
            </Grid>
          </Container>
        </Section>
      )}
    </>
  );
}
