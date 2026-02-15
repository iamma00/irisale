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
import { getCategoryColor } from "@/lib/categoryColors";
import { ArrowLeft, BookOpen, Sparkles } from "lucide-react";

type GemstoneVariant = "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";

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
  const categoryName = decodeURIComponent(categoryParam);

  const categoryBooks = booksData.filter(
    (book) => book.category === categoryName,
  );

  const gemstone = getCategoryColor(categoryName) as GemstoneVariant;
  const gradientClass = gemstoneGradientMap[gemstone] || gemstoneGradientMap.emerald;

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
              The category &ldquo;{categoryName}&rdquo; does not exist or has no books.
            </p>
            <Link href="/categories">
              <Button>
                <ArrowLeft size={16} className="mr-2" />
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
      {/* Category Header — Gemstone gradient */}
      <section className={`relative overflow-hidden py-16 bg-gradient-to-br ${gradientClass} text-white`}>
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-6 left-[12%] w-2 h-2 bg-white/20 rounded-full animate-float" />
          <div className="absolute bottom-10 right-[18%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        </div>
        <Container>
          <div className="relative z-10">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
            >
              <ArrowLeft size={18} />
              Back to Categories
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="size-6 opacity-70" />
              <Badge variant="primary" className="bg-white/20 text-white border-none">
                {gemstone.charAt(0).toUpperCase() + gemstone.slice(1)} Collection
              </Badge>
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg mb-4">
              {categoryName}
            </h1>
            <p className="text-white/80 max-w-2xl">
              Explore all books in the {categoryName} category
            </p>
            <div className="mt-4">
              <Badge variant="primary" className="bg-white/20 text-white border-none">
                {categoryBooks.length}{" "}
                {categoryBooks.length === 1 ? "Book" : "Books"}
              </Badge>
            </div>
          </div>
        </Container>
      </section>

      {/* Books Grid */}
      <Section>
        <Container>
          <Grid cols={3}>
            {categoryBooks.map((book) => (
              <Link key={book.id} href={`/books/${book.slug}`}>
                <Card gemstone={gemstone} className="overflow-hidden flex flex-col h-full group">
                  {/* Cover placeholder */}
                  <div className={`relative bg-gradient-to-br ${gradientClass} aspect-[3/4] overflow-hidden`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="text-white size-12 opacity-40" />
                    </div>
                  </div>

                  <CardBody className="flex-1 flex flex-col">
                    <Badge variant="secondary" size="sm" className="w-fit mb-2">
                      {book.language}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold mb-2 line-clamp-2 group-hover:opacity-80 transition-opacity">
                      {book.title}
                    </h3>
                    <p className="text-sm opacity-70 mb-4 flex-1">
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
