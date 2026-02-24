import React, { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: "outlined" | "filled";
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", variant = "outlined", leadingIcon, trailingIcon, error, ...props }, ref) => (
    <div className="relative w-full">
      {leadingIcon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
          {leadingIcon}
        </span>
      )}
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-12 w-full rounded-xl text-base text-text placeholder:text-muted transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed",
          variant === "outlined"
            ? cn(
                "border-2 bg-transparent px-4 py-3",
                error
                  ? "border-error focus-visible:border-error focus-visible:ring-1 focus-visible:ring-error"
                  : "border-outline hover:border-text focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary",
              )
            : cn(
                "bg-surface-container-high border-b-2 rounded-b-none px-4 py-3",
                error
                  ? "border-error"
                  : "border-outline focus-visible:border-primary",
              ),
          leadingIcon && "pl-11",
          trailingIcon && "pr-11",
          className,
        )}
        {...props}
      />
      {trailingIcon && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">
          {trailingIcon}
        </span>
      )}
    </div>
  ),
);

Input.displayName = "Input";
