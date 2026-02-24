import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Audiobooks Library",
  description:
    "Listen to expertly narrated Islamic audiobooks across multiple genres including Seerat, Quran Tafsir, Hadith, and more.",
  openGraph: {
    title: "Audiobooks Library | Irisale",
    description:
      "Stream Islamic audiobooks free - Seerat, Quran commentary, Hadith collections, and more.",
  },
};

export default function AudiobooksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
