"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { booksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Section, Grid } from "@/components/ui/Section";
import { M3Divider } from "@/components/ui/M3Components";
import { PdfReader } from "@/components/shared/PdfReader";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { useFavorites } from "@/hooks/useFavorites";
import { useToast } from "@/providers/ToastProvider";
import {
  BookOpen,
  ArrowLeft,
  FileText,
  Download,
  Heart,
  Star,
  Sparkles,
  User,
  Calendar,
  Hash,
  BookMarked,
  Languages,
} from "lucide-react";

export default function BookDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const book = booksData.find((b) => b.slug === slug);
  const [showPdfReader, setShowPdfReader] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { toast } = useToast();

  if (!book) {
    return (
      <Section className="min-h-[60vh] flex items-center">
        <Container>
          <div className="text-center">
            <BookOpen
              size={48}
              className="mx-auto text-muted mb-4 opacity-50"
            />
            <h2 className="font-serif text-2xl font-bold text-text mb-2">
              Book Not Found
            </h2>
            <p className="text-text-secondary mb-6">
              The requested book could not be found.
            </p>
            <Link href="/books">
              <Button>
                <ArrowLeft size={16} className="mr-2" /> Back to Seerat Library
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  const favorited = isFavorite(book.id);

  const handleToggleFavorite = () => {
    toggleFavorite({
      id: book.id,
      type: "book",
      title: book.title,
      slug: book.slug,
    });
    toast(
      favorited ? "Removed from favorites" : "Added to favorites",
      favorited ? "info" : "success",
    );
  };

  const handleDownload = () => {
    if (book.pdfUrl) {
      const a = document.createElement("a");
      a.href = book.pdfUrl;
      a.download = `${book.title}.pdf`;
      a.click();
      toast("Download started", "success");
    } else {
      toast("No download available for this book", "warning");
    }
  };

  const relatedBooks = booksData.filter((b) => b.id !== book.id).slice(0, 3);

  return (
    <>
      {/* PDF Reader — Full-width overlay when active */}
      {showPdfReader && book.pdfUrl && (
        <Section className="bg-surface-container">
          <Container>
            <PdfReader
              pdfUrl={book.pdfUrl}
              title={book.title}
              onClose={() => setShowPdfReader(false)}
            />
          </Container>
        </Section>
      )}

      {/* Book Header — Emerald gradient */}
      {!showPdfReader && (
        <>
          <section className="relative overflow-hidden py-16 bg-gradient-to-br from-[#06684a] via-[#0d9b6f] to-[#1a5a52] text-white">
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
                  currentLabel={book.title}
                  className="mb-4 text-white/70 [&_a]:text-white/70 [&_a:hover]:text-white [&_svg]:text-white/50 [&_[aria-current]]:text-white"
                />
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="size-5 opacity-70" />
                  <Badge
                    variant="primary"
                    className="bg-white/20 text-white border-none"
                  >
                    Seerat Collection
                  </Badge>
                </div>
                <h1 className="font-serif text-4xl font-bold drop-shadow-lg mb-4">
                  {book.title}
                </h1>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <p className="text-lg text-white/80">by {book.author}</p>
                  <ShareButtons
                    title={book.title}
                    className="[&_button]:bg-white/15 [&_button]:text-white [&_button:hover]:bg-white/25"
                  />
                </div>
              </div>
            </Container>
          </section>

          {/* Book Content */}
          <Section>
            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cover & Info */}
                <div className="lg:col-span-1">
                  <div className="aspect-[3/4] bg-gradient-to-br from-[#06684a] via-[#0d9b6f] to-[#1a5a52] rounded-xl mb-6 flex items-center justify-center shadow-lg relative overflow-hidden">
                    <BookOpen className="text-white size-20 opacity-30" />
                    {book.pdfUrl && (
                      <div className="absolute bottom-3 left-3">
                        <Badge
                          variant="primary"
                          size="sm"
                          className="bg-white/25 text-white border-none"
                        >
                          <FileText className="size-3 mr-1" /> PDF Available
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    {/* Book Metadata */}
                    <Card cardVariant="filled">
                      <CardBody className="space-y-3">
                        <h3 className="font-semibold text-text">
                          Book Information
                        </h3>
                        <dl className="space-y-3">
                          {book.language_native && (
                            <div className="flex items-center gap-2">
                              <Languages className="w-4 h-4 text-muted" />
                              <dt className="text-sm text-muted">Language</dt>
                              <dd className="text-text ml-auto font-medium">
                                {book.language_native}
                              </dd>
                            </div>
                          )}
                          {book.pages && (
                            <div className="flex items-center gap-2">
                              <BookMarked className="w-4 h-4 text-muted" />
                              <dt className="text-sm text-muted">Pages</dt>
                              <dd className="text-text ml-auto font-medium">
                                {book.pages}
                              </dd>
                            </div>
                          )}
                          {book.publisher && (
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4 text-muted" />
                              <dt className="text-sm text-muted">Publisher</dt>
                              <dd className="text-text ml-auto font-medium">
                                {book.publisher}
                              </dd>
                            </div>
                          )}
                          {book.publishedDate && (
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-muted" />
                              <dt className="text-sm text-muted">Published</dt>
                              <dd className="text-text ml-auto font-medium">
                                {book.publishedDate}
                              </dd>
                            </div>
                          )}
                          {book.isbn && (
                            <div className="flex items-center gap-2">
                              <Hash className="w-4 h-4 text-muted" />
                              <dt className="text-sm text-muted">ISBN</dt>
                              <dd className="text-text ml-auto font-mono text-sm">
                                {book.isbn}
                              </dd>
                            </div>
                          )}
                          {book.rating && (
                            <div className="flex items-center gap-2">
                              <Star className="w-4 h-4 text-muted" />
                              <dt className="text-sm text-muted">Rating</dt>
                              <dd className="text-text ml-auto font-medium">
                                {book.rating} / 5.0
                              </dd>
                            </div>
                          )}
                        </dl>
                      </CardBody>
                    </Card>

                    {/* Subjects */}
                    {book.subjects && book.subjects.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-text mb-3">
                          Subjects
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {book.subjects.map((subject, idx) => (
                            <Badge key={idx} variant="primary" size="sm">
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Formats */}
                    {book.formats && book.formats.length > 0 && (
                      <div>
                        <h3 className="font-semibold text-text mb-3">
                          Available Formats
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {book.formats.map((format, idx) => (
                            <div
                              key={idx}
                              className="px-3 py-1 bg-emerald-container/20 text-emerald rounded-full text-sm font-medium"
                            >
                              {format.toUpperCase()}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="space-y-3">
                      {book.pdfUrl && (
                        <Button
                          variant="emerald"
                          size="lg"
                          className="w-full"
                          onClick={() => setShowPdfReader(true)}
                        >
                          <FileText className="w-5 h-5 mr-2" />
                          Read PDF Online
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full"
                        onClick={handleDownload}
                      >
                        <Download className="w-5 h-5 mr-2" />
                        Download
                      </Button>
                      <Button
                        variant="ghost"
                        size="lg"
                        className={`w-full ${favorited ? "text-ruby" : ""}`}
                        onClick={handleToggleFavorite}
                      >
                        <Heart
                          className={`w-5 h-5 mr-2 ${favorited ? "fill-current" : ""}`}
                        />
                        {favorited
                          ? "Remove from Favorites"
                          : "Add to Favorites"}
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
                      <p className="text-text leading-relaxed text-lg">
                        {book.description}
                      </p>
                    </div>

                    <M3Divider />

                    <div>
                      <h2 className="font-serif text-2xl font-bold text-text mb-4">
                        About the Author
                      </h2>
                      <Card cardVariant="filled">
                        <CardBody className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-emerald-container flex items-center justify-center">
                            <User className="size-6 text-emerald" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-text">
                              {book.author}
                            </h3>
                            <p className="text-muted text-sm">
                              Explore more Seerat works by this author
                            </p>
                          </div>
                        </CardBody>
                      </Card>
                    </div>

                    {/* Quick Read CTA */}
                    {book.pdfUrl && (
                      <>
                        <M3Divider />
                        <Card gemstone="emerald" className="overflow-hidden">
                          <CardBody className="flex items-center gap-6 py-8">
                            <div className="p-4 rounded-2xl bg-emerald-container/30">
                              <FileText className="size-10 text-emerald" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-serif text-xl font-bold text-text mb-1">
                                Start Reading Now
                              </h3>
                              <p className="text-sm text-muted">
                                Open the built-in PDF reader to read this book
                                right in your browser
                              </p>
                            </div>
                            <Button
                              variant="emerald"
                              onClick={() => setShowPdfReader(true)}
                            >
                              Open Reader
                            </Button>
                          </CardBody>
                        </Card>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Container>
          </Section>

          {/* Related Books */}
          {relatedBooks.length > 0 && (
            <Section className="bg-emerald-tint">
              <Container>
                <h2 className="font-serif text-3xl font-bold text-text mb-12">
                  More Seerat Books
                </h2>
                <Grid columns={3}>
                  {relatedBooks.map((relatedBook) => (
                    <Card
                      key={relatedBook.id}
                      gemstone="emerald"
                      className="overflow-hidden h-full flex flex-col group"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-emerald-container/30 to-jade-container/30 flex items-center justify-center">
                        <BookOpen className="size-12 opacity-25" />
                        {relatedBook.pdfUrl && (
                          <div className="absolute bottom-2 left-2">
                            <Badge
                              variant="primary"
                              size="sm"
                              className="bg-emerald/90 text-white border-none"
                            >
                              <FileText className="size-3 mr-1" /> PDF
                            </Badge>
                          </div>
                        )}
                      </div>
                      <CardBody className="flex-1 flex flex-col">
                        <Badge
                          variant="primary"
                          size="sm"
                          className="mb-2 w-fit"
                        >
                          {relatedBook.language_native || relatedBook.language}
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
                          <Button
                            variant="emerald"
                            size="sm"
                            className="w-full"
                          >
                            Read Book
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
      )}
    </>
  );
}
