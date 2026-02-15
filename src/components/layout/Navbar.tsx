"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  BookOpen,
  Headphones,
  Info,
  Mail,
  Search,
  Folder,
  Heart,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";
import NavbarSearch from "./NavbarSearch";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/providers/LanguageProvider";

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isRTL, setIsRTL] = useState(false);

  let t = (key: string) => key;
  try {
    const context = useLanguage();
    t = context.t;
  } catch (e) {
    // Context not available during SSG
  }

  useEffect(() => {
    setMounted(true);
    setIsRTL(document.documentElement.dir === "rtl");
  }, []);

  useEffect(() => {
    // Watch for RTL changes
    const observer = new MutationObserver(() => {
      setIsRTL(document.documentElement.dir === "rtl");
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir", "lang"],
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: t("nav.home"), href: "/", icon: Home },
    { label: t("nav.books"), href: "/books", icon: BookOpen },
    { label: t("nav.audiobooks"), href: "/audiobooks", icon: Headphones },
    { label: t("nav.categories"), href: "/categories", icon: Folder },
    { label: t("nav.search"), href: "/search", icon: Search },
    { label: t("nav.contribute"), href: "/contribute", icon: Heart },
    { label: t("nav.about"), href: "/about", icon: Info },
    { label: t("nav.contact"), href: "/contact", icon: Mail },
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 border-b border-border bg-surface/80 dark:bg-surface-dark/80 backdrop-blur-xl transition-colors duration-base">
        <Container>
          <div className="flex items-center justify-between py-4 gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group flex-shrink-0"
              onClick={() => setIsDrawerOpen(false)}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-serif text-xl font-bold shadow-md group-hover:shadow-glow-emerald transition-all duration-300 group-hover:scale-105">
                I
              </div>
              <span className="font-serif text-xl font-bold text-text dark:text-text-dark hidden sm:inline">
                Irisale
              </span>
            </Link>

            {/* Navbar Search - Hidden on mobile */}
            <NavbarSearch />

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-1">
              {navLinks.slice(0, 5).map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 px-3 py-2 text-text-secondary font-medium transition-all duration-300 hover:text-primary active:scale-[0.97] rounded-xl hover:bg-primary-container/50 ripple-effect"
                >
                  <Icon size={18} />
                  {label}
                </Link>
              ))}
            </div>

            {/* Right side - Language, Theme toggle & Mobile menu button */}
            <div className="flex items-center gap-2 sm:gap-3">
              <LanguageSwitcher />
              <ThemeToggle />

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsDrawerOpen(!isDrawerOpen)}
                className="lg:hidden flex flex-col items-center justify-center p-2 rounded-xl hover:bg-surface-container-high transition-all duration-200"
                aria-label="Toggle navigation"
              >
                {isDrawerOpen ? (
                  <X size={24} className="text-text dark:text-text-dark" />
                ) : (
                  <Menu size={24} className="text-text dark:text-text-dark" />
                )}
              </button>
            </div>
          </div>
        </Container>
        {/* M3 Gemstone accent line */}
        <div className="navbar-accent" />
      </nav>

      {/* Mobile Drawer - Slides from right */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm"
            onClick={() => setIsDrawerOpen(false)}
          />

          {/* Drawer - responsive width, RTL aware */}
          <div
            className={`absolute top-0 bottom-0 w-56 sm:w-64 bg-surface dark:bg-surface-dark shadow-2xl overflow-y-auto ${
              isRTL
                ? "left-0 border-r border-border dark:border-border-dark"
                : "right-0 border-l border-border dark:border-border-dark"
            }`}
          >
            {/* Header */}
            <div
              className={`sticky top-0 flex items-center justify-between p-4 border-b border-border dark:border-border-dark bg-surface dark:bg-surface-dark/95 backdrop-blur-sm ${isRTL ? "flex-row-reverse" : ""}`}
            >
              <span className="font-serif text-lg font-bold text-text dark:text-text-dark">
                Menu
              </span>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-1 hover:bg-muted-light dark:hover:bg-muted-light/20 rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <X size={20} className="text-text dark:text-text-dark" />
              </button>
            </div>

            {/* Navigation Links - with padding-bottom for CTA area */}
            <div className="flex flex-col space-y-1 p-4 pb-40">
              {navLinks.map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 px-4 py-3 text-text-secondary dark:text-text-secondary-dark font-medium transition-all duration-base hover:text-primary active:scale-95 rounded-lg hover:bg-primary/5 dark:hover:bg-primary/10 group"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  <Icon
                    size={20}
                    className="text-muted dark:text-muted-dark group-hover:text-primary transition-colors"
                  />
                  {label}
                </Link>
              ))}
            </div>

            {/* Footer CTA - better positioning */}
            <div className="border-t border-border dark:border-border-dark p-4 space-y-3 absolute bottom-0 left-0 right-0 bg-gradient-to-t from-surface dark:from-surface-dark via-surface dark:via-surface-dark to-transparent">
              <Link
                href="/books"
                className="block px-4 py-2.5 text-sm text-white bg-primary rounded-lg font-semibold hover:bg-primary-dark transition-colors text-center"
                onClick={() => setIsDrawerOpen(false)}
              >
                {t("nav.books")}
              </Link>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="w-full px-4 py-2 text-sm text-text-secondary dark:text-text-secondary-dark border border-border dark:border-border-dark rounded-lg font-medium hover:bg-muted-light dark:hover:bg-muted-light/20 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
