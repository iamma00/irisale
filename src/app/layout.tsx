import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { LanguageProvider } from "@/providers/LanguageProvider";
import { ToastProvider } from "@/providers/ToastProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransitionWrapper from "@/components/shared/PageTransitionWrapper";
import { ScrollToTop } from "@/components/shared/ScrollToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Irisale 2.0 - Open Islamic Library",
    template: "%s | Irisale",
  },
  description:
    "Open Islamic Library - Free access to Islamic knowledge, research, books, and audiobooks. Explore Seerat, Hadith, Tafsir, and more.",
  metadataBase: new URL("https://irisale.com"),
  keywords: [
    "Islamic library",
    "Seerat",
    "Quran",
    "Hadith",
    "Islamic audiobooks",
    "Islamic books",
    "Prophet Muhammad",
  ],
  authors: [{ name: "Irisale" }],
  openGraph: {
    title: "Irisale 2.0 - Open Islamic Library",
    description:
      "Open Islamic Library - Free access to Islamic knowledge, research, books, and audiobooks.",
    url: "https://irisale.com",
    siteName: "Irisale",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Irisale 2.0 - Open Islamic Library",
    description: "Free access to Islamic knowledge, books, and audiobooks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-background text-text transition-colors duration-base flex flex-col min-h-screen`}
      >
        {/* Skip to content — a11y */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:outline-none focus:ring-2 focus:ring-primary-light"
        >
          Skip to main content
        </a>

        <LanguageProvider>
          <ThemeProvider>
            <ToastProvider>
              <Navbar />
              <main id="main-content">
                <PageTransitionWrapper>{children}</PageTransitionWrapper>
              </main>
              <Footer />
              <ScrollToTop />
              {/* Reserved space for sticky audio player */}
              <div id="audio-player-root" className="sticky bottom-0 z-50" />
            </ToastProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
