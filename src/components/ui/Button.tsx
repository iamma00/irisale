import React, { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ripple-effect press-effect",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary-light hover:shadow-glow-emerald",
        secondary:
          "bg-secondary text-white hover:bg-secondary-light hover:shadow-glow-sapphire",
        outline:
          "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:shadow-glow-emerald",
        ghost:
          "text-text hover:bg-surface-container-high",
        emerald:
          "bg-primary-container text-primary-on-container hover:shadow-glow-emerald",
        sapphire:
          "bg-secondary-container text-secondary-on-container hover:shadow-glow-sapphire",
        amethyst:
          "bg-amethyst-container text-amethyst-on-container hover:shadow-glow-amethyst",
        ruby:
          "bg-ruby-container text-ruby-on-container hover:shadow-glow-ruby",
        topaz:
          "bg-topaz-container text-topaz-on-container hover:shadow-glow-topaz",
        jade:
          "bg-jade-container text-jade-on-container hover:shadow-glow-jade",
        elevated:
          "bg-surface-container-low text-primary shadow-md hover:shadow-lg",
        tonal:
          "bg-primary-container text-primary-on-container",
        text:
          "text-primary hover:bg-primary/8 px-3",
      },
      size: {
        xs: "px-2.5 py-1 text-xs gap-1",
        sm: "px-3 py-1.5 text-sm gap-1.5",
        md: "px-4 py-2.5 text-base gap-2",
        lg: "px-6 py-3 text-lg gap-2.5",
        xl: "px-8 py-4 text-xl gap-3",
        icon: "p-2.5",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, isLoading, disabled, children, ...props },
    ref,
  ) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={isLoading || disabled}
      ref={ref}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent mr-2" />
          Loading...
        </>
      ) : (
        children
      )}
    </button>
  ),
);

Button.displayName = "Button";
