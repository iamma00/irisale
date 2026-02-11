"use client";

import React, { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/Badge";

interface StatsCardProps {
  value: number;
  label: string;
  icon?: React.ReactNode;
  color?:
    | "amethyst"
    | "ruby"
    | "topaz"
    | "jade"
    | "opal"
    | "primary"
    | "secondary";
  delay?: number;
}

export function StatsCard({
  value,
  label,
  icon,
  color = "primary",
  delay = 0,
}: StatsCardProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    const stepTime = duration / steps;

    let currentCount = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        currentCount += increment;
        if (currentCount >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(currentCount));
        }
      }, stepTime);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timer);
  }, [isVisible, value, delay]);

  const colorClasses: Record<typeof color, string> = {
    amethyst: "from-amethyst/10 to-amethyst/5",
    ruby: "from-ruby/10 to-ruby/5",
    topaz: "from-topaz/10 to-topaz/5",
    jade: "from-jade/10 to-jade/5",
    opal: "from-opal/10 to-opal/5",
    primary: "from-primary/10 to-primary/5",
    secondary: "from-secondary/10 to-secondary/5",
  };

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden rounded-xl p-8 bg-gradient-to-br ${colorClasses[color]} border border-border hover:shadow-lg transition-all duration-300`}
    >
      {icon && <div className="mb-4 text-primary opacity-70">{icon}</div>}
      <div className="mb-2">
        <span className="font-serif text-5xl font-bold text-text">
          {count.toLocaleString()}
          {value >= 1000 && "+"}
        </span>
      </div>
      <p className="text-text-secondary font-medium">{label}</p>
      <Badge variant={color} size="sm" className="mt-4">
        Growing daily
      </Badge>
    </div>
  );
}

interface StatsGridProps {
  stats: Array<Omit<StatsCardProps, "delay">>;
}

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatsCard key={stat.label} {...stat} delay={index * 150} />
      ))}
    </div>
  );
}
