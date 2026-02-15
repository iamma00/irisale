import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Twitter, Facebook, Instagram, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: "Books", href: "/books" },
      { label: "Audiobooks", href: "/audiobooks" },
      { label: "Categories", href: "/categories" },
      { label: "Search", href: "/search" },
    ],
    Company: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Contribute Books", href: "/contribute" },
      { label: "Design System", href: "/design-system" },
    ],
    Legal: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
    ],
  };

  return (
    <footer className="mt-20 transition-colors duration-base">
      {/* Gemstone gradient top line */}
      <div className="navbar-accent" />
      <div className="bg-surface-container dark:bg-surface-container">
      <Container>
        <div className="py-12">
          {/* Top section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-serif text-xl font-bold shadow-md">
                  I
                </div>
                <h3 className="font-serif text-xl font-bold text-text">
                  Irisale 2.0
                </h3>
              </div>
              <p className="text-muted text-sm">
                Islamic Digital Library — Explore knowledge, preserve heritage.
              </p>
            </div>

            {/* Links columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-semibold text-text mb-4">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-muted hover:text-primary transition-all duration-200 text-sm hover:translate-x-1 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom section */}
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted text-sm">
              © {currentYear} Irisale. All rights reserved.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                className="text-muted p-2.5 rounded-xl transition-all duration-300 hover:bg-sapphire-tint hover:text-secondary hover:shadow-md hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://facebook.com"
                className="text-muted p-2.5 rounded-xl transition-all duration-300 hover:bg-sapphire-tint hover:text-secondary hover:shadow-md hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                className="text-muted p-2.5 rounded-xl transition-all duration-300 hover:bg-amethyst-tint hover:text-amethyst hover:shadow-md hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="mailto:contact@irisale.com"
                className="text-muted p-2.5 rounded-xl transition-all duration-300 hover:bg-emerald-tint hover:text-primary hover:shadow-md hover:scale-110"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </Container>
      </div>
    </footer>
  );
}
