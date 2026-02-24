"use client";

import React, { useEffect, useRef } from "react";

interface PageTransitionWrapperProps {
  children: React.ReactNode;
}

export default function PageTransitionWrapper({
  children,
}: PageTransitionWrapperProps) {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    // Ensure main is always fully visible — set final state immediately
    mainEl.style.opacity = "1";
    mainEl.style.transform = "none";

    // CSS-based entrance animation (no gsap dependency)
    mainEl.classList.add("page-enter");
    const timer = setTimeout(() => mainEl.classList.remove("page-enter"), 700);

    // Scroll-triggered reveal for sections — pure IntersectionObserver + CSS
    const sections = mainEl.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" },
    );

    sections.forEach((section) => {
      section.classList.add("section-reveal");
      observer.observe(section);
    });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return (
    <main ref={mainRef} className="flex-1" style={{ opacity: 1 }}>
      {children}
    </main>
  );
}
