import React, { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-container text-primary-on-container",
        secondary:
          "bg-secondary-container text-secondary-on-container",
        success: "bg-success/15 text-success font-bold",
        warning: "bg-warning/15 text-warning font-bold",
        error: "bg-error/15 text-error font-bold",
        muted:
          "bg-surface-container-high text-muted",
        amethyst:
          "bg-amethyst-container text-amethyst-on-container",
        ruby: "bg-ruby-container text-ruby-on-container",
        topaz: "bg-topaz-container text-topaz-on-container",
        jade: "bg-jade-container text-jade-on-container",
        opal: "bg-opal-container text-opal-on-container",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-1.5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, size, className }))}
      {...props}
    />
  ),
);

Badge.displayName = "Badge";
