import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type GemstoneVariant = "default" | "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";
type CardVariant = "elevated" | "filled" | "outlined";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  gemstone?: GemstoneVariant;
  cardVariant?: CardVariant;
  interactive?: boolean;
}

const gemstoneClasses: Record<GemstoneVariant, string> = {
  default: "bg-surface border-border",
  emerald: "gem-card-emerald",
  sapphire: "gem-card-sapphire",
  amethyst: "gem-card-amethyst",
  ruby: "gem-card-ruby",
  topaz: "gem-card-topaz",
  jade: "gem-card-jade",
  opal: "gem-card-opal",
};

const cardVariantClasses: Record<CardVariant, string> = {
  elevated: "bg-surface-container-low shadow-md border-transparent",
  filled: "bg-surface-container-highest border-transparent",
  outlined: "bg-surface border-2 border-outline",
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, gemstone = "default", cardVariant, interactive = true, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border shadow-sm transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
        interactive && "hover-spring card-interactive",
        cardVariant ? cardVariantClasses[cardVariant] : gemstoneClasses[gemstone],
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
