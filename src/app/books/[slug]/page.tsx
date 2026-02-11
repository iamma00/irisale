import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { booksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import type { Metadata } from "next";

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

  return (
    <>
      {/* Book Header */}
      <Section className="border-b border-border">
        <Container>
          <Link
            href="/books"
            className="text-primary hover:underline mb-4 inline-block"
          >
            ← Back to Books
          </Link>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            {book.title}
          </h1>
          <p className="text-lg text-muted">by {book.author}</p>
        </Container>
      </Section>

      {/* Book Content */}
      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cover & Info */}
            <div className="lg:col-span-1">
              <div className="aspect-video bg-muted-light dark:bg-muted-light/20 rounded-lg mb-6 flex items-center justify-center">
                <span className="text-muted">{book.coverImage}</span>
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
        <Section variant="alternate">
          <Container>
            <h2 className="font-serif text-3xl font-bold text-text mb-12">
              Related Books
            </h2>
            <Grid columns={3}>
              {relatedBooks.map((relatedBook) => (
                <Card
                  key={relatedBook.id}
                  className="overflow-hidden hover:shadow-xl transition-all duration-base h-full flex flex-col group"
                >
                  <div className="relative aspect-video bg-muted-light dark:bg-muted-light/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-muted">
                      <span className="text-sm">{relatedBook.coverImage}</span>
                    </div>
                  </div>
                  <CardBody className="flex-1 flex flex-col">
                    <Badge variant="primary" size="sm" className="mb-2 w-fit">
                      {relatedBook.language}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {relatedBook.title}
                    </h3>
                    <p className="text-sm text-muted mb-2">
                      {relatedBook.author}
                    </p>
                    <p className="text-sm text-text line-clamp-2 flex-1 mb-4">
                      {relatedBook.description}
                    </p>
                    <Link href={`/books/${relatedBook.slug}`}>
                      <Button variant="outline" size="sm" className="w-full">
                        Read More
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
