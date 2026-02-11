import React, { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-sm font-medium transition-all duration-base",
  {
    variants: {
      variant: {
        primary:
          "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light",
        secondary:
          "bg-secondary/10 text-secondary dark:bg-secondary/20 dark:text-secondary",
        success: "bg-success/10 text-success dark:bg-success/20",
        warning: "bg-warning/10 text-warning dark:bg-warning/20",
        error: "bg-error/10 text-error dark:bg-error/20",
        muted:
          "bg-muted-light text-muted dark:bg-muted-light/20 dark:text-muted",
        amethyst:
          "bg-amethyst/10 text-amethyst dark:bg-amethyst/20 dark:text-amethyst",
        ruby: "bg-ruby/10 text-ruby dark:bg-ruby/20 dark:text-ruby",
        topaz: "bg-topaz/10 text-topaz dark:bg-topaz/20 dark:text-topaz",
        jade: "bg-jade/10 text-jade dark:bg-jade/20 dark:text-jade",
        opal: "bg-opal/10 text-opal dark:bg-opal/20 dark:text-opal",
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
