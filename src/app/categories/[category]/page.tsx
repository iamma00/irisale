"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { booksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Grid } from "@/components/ui/Grid";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  const categoryParam = params.category as string;
  const categoryName = decodeURIComponent(categoryParam);

  const categoryBooks = booksData.filter(
    (book) => book.category === categoryName,
  );

  if (categoryBooks.length === 0) {
    return (
      <Section className="min-h-[60vh] flex items-center">
        <Container>
          <div className="text-center">
            <BookOpen
              size={48}
              className="mx-auto text-muted mb-4 opacity-50"
            />
            <h2 className="font-serif text-2xl font-bold text-text mb-2">
              Category not found
            </h2>
            <p className="text-text-secondary mb-6">
              The category "{categoryName}" does not exist or has no books.
            </p>
            <Link href="/categories">
              <Button>
                <ArrowLeft size={16} />
                Back to Categories
              </Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      {/* Header */}
      <Section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-dark transition-colors mb-4"
          >
            <ArrowLeft size={18} />
            Back to Categories
          </Link>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            {categoryName}
          </h1>
          <p className="text-text-secondary max-w-2xl">
            Explore all books in the {categoryName} category
          </p>
          <div className="mt-4">
            <Badge variant="primary">
              {categoryBooks.length}{" "}
              {categoryBooks.length === 1 ? "Book" : "Books"}
            </Badge>
          </div>
        </Container>
      </Section>

      {/* Books Grid */}
      <Section>
        <Container>
          <Grid cols={3}>
            {categoryBooks.map((book) => (
              <Link key={book.id} href={`/books/${book.slug}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-all duration-base flex flex-col h-full group">
                  {/* Cover Image */}
                  <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 aspect-[3/4] overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="text-primary size-12 opacity-50" />
                    </div>
                  </div>

                  <CardBody className="flex-1 flex flex-col">
                    <Badge variant="secondary" size="sm" className="w-fit mb-2">
                      {book.language}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold text-text mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-sm text-muted mb-4 flex-1">
                      {book.author}
                    </p>
                    <Button variant="outline" size="sm" className="w-full">
                      Read More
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
