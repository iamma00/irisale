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
    <footer className="border-t border-border bg-surface transition-colors duration-base mt-20">
      <Container>
        <div className="py-12">
          {/* Top section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-bold text-text">
                Irisale 2.0
              </h3>
              <p className="text-muted text-sm">
                Islamic Digital Library — Explore knowledge, preserve heritage.
              </p>
            </div>

            {/* Links columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-medium text-text mb-4">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-muted hover:text-primary transition-colors duration-base text-sm"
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
            <div className="flex gap-4">
              <a
                href="https://twitter.com"
                className="text-muted hover:text-primary transition-colors duration-base p-2 hover:bg-primary/10 rounded-lg"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://facebook.com"
                className="text-muted hover:text-primary transition-colors duration-base p-2 hover:bg-primary/10 rounded-lg"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                className="text-muted hover:text-primary transition-colors duration-base p-2 hover:bg-primary/10 rounded-lg"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="mailto:contact@irisale.com"
                className="text-muted hover:text-primary transition-colors duration-base p-2 hover:bg-primary/10 rounded-lg"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
