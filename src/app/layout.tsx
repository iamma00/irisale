import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { LanguageProvider } from "@/providers/LanguageProvider";
import { RTLWrapper } from "@/components/shared/RTLWrapper";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransitionWrapper from "@/components/shared/PageTransitionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Irisale 2.0 - Open Islamic Library",
  description:
    "Open Islamic Library - Free access to Islamic knowledge, research, books, and audiobooks. Explore Seerat, Hadith, Tafsir, and more.",
  openGraph: {
    title: "Irisale 2.0 - Open Islamic Library",
    description:
      "Open Islamic Library - Free access to Islamic knowledge, research, books, and audiobooks.",
    url: "https://irisale.com",
    siteName: "Irisale",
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
        <LanguageProvider>
          <ThemeProvider>
            <RTLWrapper>
              <Navbar />
              <PageTransitionWrapper>{children}</PageTransitionWrapper>
              <Footer />
              {/* Reserved space for sticky audio player */}
              <div id="audio-player-root" className="sticky bottom-0 z-50" />
            </RTLWrapper>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
