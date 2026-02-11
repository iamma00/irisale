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
    // Animate in on page load
    gsap.from("main", {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: "power2.out",
    });
  }, []);

  return <main className="flex-1">{children}</main>;
}
