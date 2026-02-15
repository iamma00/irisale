import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type GemstoneVariant = "default" | "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  gemstone?: GemstoneVariant;
}

const gemstoneClasses: Record<GemstoneVariant, string> = {
  default: "bg-surface border-border hover:shadow-lg",
  emerald: "gem-card-emerald",
  sapphire: "gem-card-sapphire",
  amethyst: "gem-card-amethyst",
  ruby: "gem-card-ruby",
  topaz: "gem-card-topaz",
  jade: "gem-card-jade",
  opal: "gem-card-opal",
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, gemstone = "default", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border shadow-md transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover-spring",
        gemstoneClasses[gemstone],
        className,
      )}
      {...props}
    />
  ),
);

Card.displayName = "Card";

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("px-6 py-4 border-b border-border", className)}
      {...props}
    />
  ),
);

CardHeader.displayName = "CardHeader";

interface CardBodyProps extends HTMLAttributes<HTMLDivElement> {}

export const CardBody = React.forwardRef<HTMLDivElement, CardBodyProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("px-6 py-4", className)} {...props} />
  ),
);

CardBody.displayName = "CardBody";

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "px-6 py-4 border-t border-border bg-muted-light/30 dark:bg-muted-light/5",
        className,
      )}
      {...props}
    />
  ),
);

CardFooter.displayName = "CardFooter";
