"use client";

import React, { useEffect } from "react";
import gsap from "gsap";

interface PageTransitionWrapperProps {
  children: React.ReactNode;
}

export default function PageTransitionWrapper({
  children,
}: PageTransitionWrapperProps) {
  useEffect(() => {
    // M3-style spring page entrance
    gsap.from("main", {
      opacity: 0,
      y: 30,
      duration: 0.7,
      ease: "back.out(1.4)",
    });

    // Scroll-triggered reveal for sections
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.from(entry.target, {
              opacity: 0,
              y: 24,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "all",
            });
            // Stagger children cards/items
            const cards = entry.target.querySelectorAll(".hover-spring, [class*='gem-card-']");
            if (cards.length > 0) {
              gsap.from(cards, {
                opacity: 0,
                y: 16,
                scale: 0.97,
                duration: 0.5,
                stagger: 0.06,
                ease: "back.out(1.2)",
                clearProps: "all",
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return <main className="flex-1">{children}</main>;
}
