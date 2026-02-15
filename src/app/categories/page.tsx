"use client";

import React from "react";
import Link from "next/link";
import { booksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Grid } from "@/components/ui/Section";
import { getCategoryColor } from "@/lib/categoryColors";
import { BookOpen, Sparkles } from "lucide-react";

type GemstoneVariant = "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";

const categories = getCategories();

function getCategories() {
  const categoryMap = new Map<
    string,
    { name: string; count: number; description: string }
  >();

  const categoryDescriptions: Record<string, string> = {
    Quran: "The Holly Quran and its teachings",
    Hadith: "Collections and explanations of authentic hadith",
    Tafseer: "Detailed interpretation of Quranic verses",
    Fiqh: "Islamic jurisprudence and law",
    Aqeedah: "Islamic theology and beliefs",
    Biography: "Life stories of Islamic scholars and prophets",
    Islamic_History: "Historical events and periods in Islam",
    Self_Help: "Personal development from Islamic perspective",
    Children: "Islamic content suitable for children",
    Philosophy: "Islamic philosophy and wisdom",
  };

  const uniqueCategories = new Set(booksData.map((book) => book.category));

  uniqueCategories.forEach((category) => {
    const count = booksData.filter((book) => book.category === category).length;
    const description =
      categoryDescriptions[category] || "Explore this category";

    categoryMap.set(category, { name: category, count, description });
  });

  return Array.from(categoryMap.values()).sort((a, b) => b.count - a.count);
}

// Map gemstones to badge variants
const gemstoneBadgeMap: Record<string, "primary" | "secondary" | "amethyst" | "ruby" | "topaz" | "jade" | "opal"> = {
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
      {/* Header — Gradient hero */}
      <section className="relative overflow-hidden py-16 hero-gradient-multi text-white">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-8 left-[15%] w-2 h-2 bg-white/20 rounded-full animate-float" style={{ animationDelay: "0s" }} />
          <div className="absolute top-16 right-[25%] w-1.5 h-1.5 bg-white/15 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        </div>
        <Container>
          <div className="relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-sm font-medium">
              <Sparkles className="size-4" />
              Collection
            </div>
            <h1 className="font-serif text-4xl font-bold drop-shadow-lg">
              Categories
            </h1>
            <p className="text-white/80 max-w-2xl">
              Browse our comprehensive collection of Islamic books and resources
              organized by topic.
            </p>
          </div>
        </Container>
      </section>

      {/* Categories Grid - Each card with its gemstone color */}
      <Section>
        <Container>
          <Grid columns={2}>
            {categories.map((category) => {
              const gemstone = getCategoryColor(category.name) as GemstoneVariant;
              const badgeVariant = gemstoneBadgeMap[gemstone] || "primary";

              return (
                <Link
                  key={category.name}
                  href={`/categories/${encodeURIComponent(category.name)}`}
                >
                  <Card gemstone={gemstone} className="h-full cursor-pointer group overflow-hidden">
                    <CardBody className="flex flex-col h-full justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <div className="p-2.5 rounded-xl bg-black/10 dark:bg-white/10 group-hover:scale-110 transition-transform duration-300">
                            <BookOpen className="size-6" />
                          </div>
                          <Badge variant={badgeVariant} size="sm">
                            {gemstone.charAt(0).toUpperCase() + gemstone.slice(1)}
                          </Badge>
                        </div>
                        <h3 className="font-serif text-xl font-bold mb-2 group-hover:opacity-80 transition-opacity">
                          {category.name}
                        </h3>
                        <p className="text-sm opacity-75 line-clamp-2 mb-4">
                          {category.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold opacity-70">
                          {category.count}{" "}
                          {category.count === 1 ? "Book" : "Books"}
                        </span>
                        <Button variant="ghost" size="sm" className="opacity-80 hover:opacity-100">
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
