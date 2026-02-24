import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search across all books and audiobooks in the Irisale Islamic library.",
  openGraph: {
    title: "Search | Irisale",
    description: "Find books, audiobooks, and more in our Islamic library.",
  },
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
