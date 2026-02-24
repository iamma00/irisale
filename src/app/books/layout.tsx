import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seerat Books Library",
  description:
    "Browse our collection of books on the life and teachings of Prophet Muhammad (PBUH). Read online with our built-in PDF reader.",
  openGraph: {
    title: "Seerat Books Library | Irisale",
    description:
      "Explore Seerat books - the life of Prophet Muhammad (PBUH). Free PDF reading online.",
  },
};

export default function BooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
