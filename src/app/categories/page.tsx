"use client";

import React from "react";
import Link from "next/link";
import { booksData } from "@/mock-data";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Grid } from "@/components/ui/Grid";
import { BookOpen } from "lucide-react";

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

  // Count books per category and collect unique categories
  const uniqueCategories = new Set(booksData.map((book) => book.category));

  uniqueCategories.forEach((category) => {
    const count = booksData.filter((book) => book.category === category).length;
    const description =
      categoryDescriptions[category] || "Explore this category";

    categoryMap.set(category, { name: category, count, description });
  });

  return Array.from(categoryMap.values()).sort((a, b) => b.count - a.count);
}

export default function CategoriesPage() {
  return (
    <>
      {/* Header */}
      <Section className="border-b border-border bg-gradient-to-b from-primary/5 to-transparent">
        <Container>
          <h1 className="font-serif text-4xl font-bold text-text mb-4">
            Categories
          </h1>
          <p className="text-text-secondary max-w-2xl">
            Browse our comprehensive collection of Islamic books and resources
            organized by topic.
          </p>
        </Container>
      </Section>

      {/* Categories Grid */}
      <Section>
        <Container>
          <Grid cols={2}>
            {categories.map((category) => (
              <Link
                key={category.name}
                href={`/categories/${encodeURIComponent(category.name)}`}
              >
                <Card className="h-full cursor-pointer group overflow-hidden hover:shadow-lg transition-all duration-base">
                  <CardBody className="flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <BookOpen className="text-primary size-6" />
                        </div>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-text mb-2 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-text-secondary line-clamp-2 mb-4">
                        {category.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted">
                        {category.count}{" "}
                        {category.count === 1 ? "Book" : "Books"}
                      </span>
                      <Button variant="ghost" size="sm">
                        Browse →
                      </Button>
                    </div>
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
