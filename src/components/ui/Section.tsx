import React, { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: "default" | "alternate";
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <section
      ref={ref}
      className={cn(
        "py-12 sm:py-16 lg:py-20",
        variant === "alternate" && "bg-muted-light/30 dark:bg-muted-light/5",
        className,
      )}
      {...props}
    />
  ),
);

Section.displayName = "Section";

interface GridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: 1 | 2 | 3 | 4;
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
  ({ className, columns = 3, ...props }, ref) => {
    const columnClasses = {
      1: "grid-cols-1",
      2: "grid-cols-1 md:grid-cols-2",
      3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
      4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    };

    return (
      <div
        ref={ref}
        className={cn("grid gap-6 md:gap-8", columnClasses[columns], className)}
        {...props}
      />
    );
  },
);

Grid.displayName = "Grid";
