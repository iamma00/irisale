import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import {
  Twitter,
  Facebook,
  Instagram,
  Mail,
  Heart,
  BookOpen,
  Headphones,
  ExternalLink,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Library: [
      { label: "Seerat Books", href: "/books", icon: BookOpen },
      { label: "Audiobooks", href: "/audiobooks", icon: Headphones },
      { label: "Audiobook Genres", href: "/categories" },
      { label: "Search", href: "/search" },
    ],
    Company: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Contribute", href: "/contribute" },
    ],
    Legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  };

  const socialLinks = [
    {
      icon: Twitter,
      href: "https://twitter.com",
      label: "Twitter",
      color:
        "hover:bg-sapphire-tint hover:text-secondary hover:border-secondary/20",
    },
    {
      icon: Facebook,
      href: "https://facebook.com",
      label: "Facebook",
      color:
        "hover:bg-sapphire-tint hover:text-secondary hover:border-secondary/20",
    },
    {
      icon: Instagram,
      href: "https://instagram.com",
      label: "Instagram",
      color:
        "hover:bg-amethyst-tint hover:text-amethyst hover:border-amethyst/20",
    },
    {
      icon: Mail,
      href: "mailto:contact@irisale.com",
      label: "Email",
      color: "hover:bg-emerald-tint hover:text-primary hover:border-primary/20",
    },
  ];

  return (
    <footer className="mt-20 transition-colors duration-500">
      {/* Gemstone gradient top line */}
      <div className="navbar-accent" />

      <div className="bg-surface-container/80 dark:bg-surface-container/40 backdrop-blur-sm">
        <Container>
          <div className="py-14">
            {/* Top section */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
              {/* Brand Column */}
              <div className="space-y-4 md:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-3 group">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-jade text-white font-serif text-xl font-bold shadow-lg group-hover:shadow-primary/25 transition-all duration-500 group-hover:scale-105">
                    I
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-text transition-colors duration-300">
                      Irisale 2.0
                    </h3>
                    <p className="text-[10px] text-muted uppercase tracking-widest transition-colors duration-300">
                      Open Islamic Library
                    </p>
                  </div>
                </div>
                <p className="text-muted text-sm leading-relaxed transition-colors duration-300">
                  Seerat Books & Islamic Audiobooks — Preserving the
                  Prophet&apos;s legacy through digital knowledge.
                </p>
                {/* Social icons in brand column */}
                <div className="flex gap-2 pt-1">
                  {socialLinks.map(({ icon: Icon, href, label, color }) => (
                    <a
                      key={label}
                      href={href}
                      className={`text-muted p-2.5 rounded-xl border border-transparent transition-all duration-300 hover:shadow-md hover:scale-110 active:scale-95 ${color}`}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Links columns */}
              {Object.entries(footerLinks).map(([category, links]) => (
                <div key={category}>
                  <h4 className="font-semibold text-text text-sm uppercase tracking-wider mb-4 transition-colors duration-300">
                    {category}
                  </h4>
                  <ul className="space-y-2.5">
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group flex items-center gap-2 text-muted hover:text-primary transition-all duration-300 text-sm"
                        >
                          <span className="w-0 group-hover:w-2 h-[1.5px] bg-primary rounded-full transition-all duration-300" />
                          <span className="group-hover:translate-x-0.5 transition-transform duration-300">
                            {link.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom section */}
            <div className="border-t border-border/50 dark:border-border/30 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-muted text-sm flex items-center gap-1.5 transition-colors duration-300">
                &copy; {currentYear} Irisale. Made by Mahmood Ansari
              </p>
              <div className="flex items-center gap-4 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                  All systems operational
                </span>
                <span className="hidden sm:inline text-border">|</span>
                <span className="hidden sm:inline">v2.0</span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
