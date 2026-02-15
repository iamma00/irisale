import React, { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ripple-effect",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-white hover:bg-primary-light hover:shadow-glow-emerald active:scale-[0.97]",
        secondary:
          "bg-secondary text-white hover:bg-secondary-light hover:shadow-glow-sapphire active:scale-[0.97]",
        outline:
          "border-2 border-primary text-primary hover:bg-primary hover:text-white hover:shadow-glow-emerald active:scale-[0.97]",
        ghost:
          "text-text hover:bg-surface-container-high active:scale-[0.97]",
        emerald:
          "bg-primary-container text-primary-on-container hover:shadow-glow-emerald active:scale-[0.97]",
        sapphire:
          "bg-secondary-container text-secondary-on-container hover:shadow-glow-sapphire active:scale-[0.97]",
        amethyst:
          "bg-amethyst-container text-amethyst-on-container hover:shadow-glow-amethyst active:scale-[0.97]",
        ruby:
          "bg-ruby-container text-ruby-on-container hover:shadow-glow-ruby active:scale-[0.97]",
      },
      size: {
        sm: "px-3 py-1.5 text-sm",
        md: "px-4 py-2 text-base",
        lg: "px-6 py-3 text-lg",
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
