"use client";

import React from "react";
import { Card, CardBody } from "./Card";
import { Badge } from "./Badge";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color?:
    | "amethyst"
    | "ruby"
    | "topaz"
    | "jade"
    | "opal"
    | "primary"
    | "secondary";
}

export function FeatureCard({
  title,
  description,
  icon: Icon,
  color = "primary",
}: FeatureCardProps) {
  const iconBgColors: Record<typeof color, string> = {
    amethyst: "bg-amethyst/10 text-amethyst",
    ruby: "bg-ruby/10 text-ruby",
    topaz: "bg-topaz/10 text-topaz",
    jade: "bg-jade/10 text-jade",
    opal: "bg-opal/10 text-opal",
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 group h-full">
      <CardBody className="text-center space-y-4">
        <div
          className={`inline-flex p-4 rounded-xl ${iconBgColors[color]} group-hover:scale-110 transition-transform`}
        >
          <Icon size={32} />
        </div>
        <h3 className="font-serif text-xl font-bold text-text group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-text-secondary leading-relaxed">{description}</p>
        <Badge variant={color} size="sm">
          Learn More
        </Badge>
      </CardBody>
    </Card>
  );
}

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  color?: "amethyst" | "ruby" | "topaz" | "jade" | "opal";
}

export function TestimonialCard({
  quote,
  author,
  role,
  color = "jade",
}: TestimonialCardProps) {
  return (
    <Card
      className={`hover:shadow-lg transition-all duration-300 border-l-4 border-${color}`}
    >
      <CardBody className="space-y-4">
        <p className="text-text italic leading-relaxed">&quot;{quote}&quot;</p>
        <div className="flex items-center gap-3">
          <div
            className={`h-12 w-12 rounded-full bg-${color}/20 flex items-center justify-center`}
          >
            <span className={`font-bold text-${color} text-xl`}>
              {author.charAt(0)}
            </span>
          </div>
          <div>
            <p className="font-semibold text-text">{author}</p>
            <p className="text-sm text-muted">{role}</p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
