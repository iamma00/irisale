"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Headphones,
  Info,
  Mail,
  Search,
  ChevronRight,
  Sparkles,
  X,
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
  const [scrolled, setScrolled] = useState(false);
  const [drawerClosing, setDrawerClosing] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  let t = (key: string) => key;
  try {
    const context = useLanguage();
    t = context.t;
  } catch {
    // Context not available during SSG
  }

  // Close drawer on route change
  useEffect(() => {
    setIsDrawerOpen(false);
    setDrawerClosing(false);
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
    setIsRTL(document.documentElement.dir === "rtl");
  }, []);

  // Scroll detection for navbar elevation
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsRTL(document.documentElement.dir === "rtl");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir", "lang"],
    });
    return () => observer.disconnect();
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    if (isDrawerOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isDrawerOpen]);

  const closeDrawer = useCallback(() => {
    setDrawerClosing(true);
    setTimeout(() => {
      setIsDrawerOpen(false);
      setDrawerClosing(false);
    }, 280);
  }, []);

  const toggleDrawer = useCallback(() => {
    if (isDrawerOpen) {
      closeDrawer();
    } else {
      setIsDrawerOpen(true);
    }
  }, [isDrawerOpen, closeDrawer]);

  const navLinks = [
    { label: t("nav.home"), href: "/", icon: Home },
    { label: "Seerat Books", href: "/books", icon: BookOpen },
    { label: t("nav.audiobooks"), href: "/audiobooks", icon: Headphones },
    { label: t("nav.search"), href: "/search", icon: Search },
    { label: t("nav.about"), href: "/about", icon: Info },
    { label: t("nav.contact"), href: "/contact", icon: Mail },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
          scrolled
            ? "bg-surface/90 dark:bg-surface-dark/90 backdrop-blur-2xl shadow-md border-b border-border/40"
            : "bg-surface/60 dark:bg-surface-dark/60 backdrop-blur-xl border-b border-transparent"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group flex-shrink-0"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-jade text-white font-serif text-lg font-bold shadow-md group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-500 group-hover:scale-105">
                I
                <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-serif text-lg font-bold text-text tracking-tight transition-colors duration-300">
                  Irisale
                </span>
                <span className="text-[10px] text-muted font-medium tracking-wider uppercase transition-colors duration-300">
                  Library
                </span>
              </div>
            </Link>

            {/* Navbar Search */}
            <NavbarSearch />

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-0.5">
              {navLinks.slice(0, 5).map(({ label, href, icon: Icon }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`relative flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] group ${
                      active
                        ? "text-primary bg-primary/8"
                        : "text-text-secondary hover:text-text hover:bg-surface-container-high/60"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={`transition-all duration-300 ${
                        active
                          ? "text-primary"
                          : "text-muted group-hover:text-text group-hover:scale-110"
                      }`}
                    />
                    {label}
                    {active && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <LanguageSwitcher />
              <ThemeToggle />

              {/* Animated Hamburger Button */}
              <button
                onClick={toggleDrawer}
                className={`xl:hidden relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 active:scale-90 ${
                  isDrawerOpen
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-surface-container-high/80 text-text"
                }`}
                aria-label="Toggle navigation"
                aria-expanded={isDrawerOpen}
              >
                <div className="flex flex-col justify-center items-center w-5 h-5 gap-[5px]">
                  <span
                    className={`block h-[2px] bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] origin-center ${
                      isDrawerOpen ? "w-5 rotate-45 translate-y-[3.5px]" : "w-5"
                    }`}
                  />
                  <span
                    className={`block h-[2px] bg-current rounded-full transition-all duration-200 origin-center ${
                      isDrawerOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
                    }`}
                  />
                  <span
                    className={`block h-[2px] bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] origin-center ${
                      isDrawerOpen
                        ? "w-5 -rotate-45 -translate-y-[3.5px]"
                        : "w-5"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </Container>

        {/* Gemstone accent line — only visible when scrolled */}
        <div
          className={`h-[2px] transition-opacity duration-500 ${scrolled ? "opacity-100" : "opacity-0"}`}
          style={{
            background:
              "linear-gradient(90deg, var(--color-primary), var(--color-secondary), var(--color-amethyst), var(--color-ruby), var(--color-topaz), var(--color-jade), var(--color-primary))",
            backgroundSize: "200% 100%",
            animation: "rainbow-underline 4s linear infinite",
          }}
        />
      </nav>

      {/* ===== Mobile Drawer — Full-screen overlay ===== */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          aria-hidden={!isDrawerOpen}
        >
          {/* Scrim / Backdrop */}
          <div
            className={`absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
              drawerClosing ? "opacity-0" : "opacity-100"
            }`}
            onClick={closeDrawer}
            style={{
              animation: !drawerClosing
                ? "scrim-fade-in 200ms ease both"
                : undefined,
            }}
          />

          {/* Drawer Panel */}
          <div
            ref={drawerRef}
            className={`absolute top-0 bottom-0 w-[300px] sm:w-[340px] flex flex-col bg-surface dark:bg-surface-dark shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
              isRTL ? "left-0" : "right-0"
            } ${
              drawerClosing
                ? isRTL
                  ? "-translate-x-full"
                  : "translate-x-full"
                : "translate-x-0"
            }`}
            style={{
              animation: !drawerClosing
                ? isRTL
                  ? "drawer-slide-in-left 300ms cubic-bezier(0.2,0,0,1) both"
                  : "drawer-slide-in-right 300ms cubic-bezier(0.2,0,0,1) both"
                : undefined,
            }}
          >
            {/* Drawer Header */}
            <div className="flex items-center gap-3 px-5 h-16 border-b border-border/30 flex-shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-jade text-white font-serif text-base font-bold shadow-md">
                I
              </div>
              <div className="flex-1">
                <span className="font-serif text-lg font-bold text-text">
                  Irisale
                </span>
                <span className="block text-[10px] text-muted tracking-wider uppercase -mt-0.5">
                  Library
                </span>
              </div>
              <button
                onClick={closeDrawer}
                className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-surface-container-high/80 text-muted hover:text-text transition-all duration-200 active:scale-90"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-4 px-3">
              <div className="space-y-0.5">
                {navLinks.map(({ label, href, icon: Icon }, index) => {
                  const active = isActive(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] group active:scale-[0.98] ${
                        active
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-text hover:bg-surface-container-high/60"
                      }`}
                      onClick={closeDrawer}
                      style={{
                        opacity: 0,
                        animation: !drawerClosing
                          ? `slide-up 400ms cubic-bezier(0.2,0,0,1) ${100 + index * 50}ms both`
                          : undefined,
                      }}
                    >
                      <div
                        className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 ${
                          active
                            ? "bg-primary/15 text-primary shadow-sm shadow-primary/10"
                            : "bg-surface-container-high/50 text-muted group-hover:bg-surface-container-highest/60 group-hover:text-text group-hover:scale-105"
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                      <span className="flex-1 text-sm">{label}</span>
                      {active ? (
                        <div className="w-2 h-2 rounded-full bg-primary animate-check-pop" />
                      ) : (
                        <ChevronRight
                          size={14}
                          className="text-muted/30 group-hover:text-muted group-hover:translate-x-0.5 transition-all"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="my-4 mx-3 border-t border-border/30" />

              {/* Quick Access Tiles */}
              <div
                className="px-3 mb-4"
                style={{
                  opacity: 0,
                  animation: !drawerClosing
                    ? "slide-up 400ms cubic-bezier(0.2,0,0,1) 450ms both"
                    : undefined,
                }}
              >
                <p className="text-[10px] uppercase tracking-widest text-muted font-semibold mb-3">
                  Quick Access
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/books"
                    onClick={closeDrawer}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-gradient-to-br from-emerald-tint to-jade-tint border border-primary/10 hover:border-primary/25 transition-all duration-300 group active:scale-95"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <BookOpen size={20} className="text-primary" />
                    </div>
                    <span className="text-xs font-semibold text-text">
                      Seerat
                    </span>
                    <span className="text-[10px] text-muted">PDF Reader</span>
                  </Link>
                  <Link
                    href="/audiobooks"
                    onClick={closeDrawer}
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-gradient-to-br from-amethyst-tint to-sapphire-tint border border-amethyst/10 hover:border-amethyst/25 transition-all duration-300 group active:scale-95"
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-amethyst/10 group-hover:bg-amethyst/20 transition-colors">
                      <Headphones size={20} className="text-amethyst" />
                    </div>
                    <span className="text-xs font-semibold text-text">
                      Audio
                    </span>
                    <span className="text-[10px] text-muted">All Genres</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div
              className="flex-shrink-0 px-4 py-4 border-t border-border/30 bg-surface-container/20 dark:bg-surface-container/5"
              style={{
                opacity: 0,
                animation: !drawerClosing
                  ? "slide-up 400ms cubic-bezier(0.2,0,0,1) 500ms both"
                  : undefined,
              }}
            >
              <Link
                href="/search"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-2.5 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-jade text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 active:scale-[0.97]"
              >
                <Search size={16} />
                Search Library
              </Link>
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                  <span
                    className="w-1 h-1 rounded-full bg-secondary animate-pulse"
                    style={{ animationDelay: "200ms" }}
                  />
                  <span
                    className="w-1 h-1 rounded-full bg-amethyst animate-pulse"
                    style={{ animationDelay: "400ms" }}
                  />
                </div>
                <span className="text-[10px] text-muted font-medium">
                  Irisale 2.0
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
