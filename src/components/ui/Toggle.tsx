"use client";

import React, { useState, useCallback } from "react";
import { cn } from "@/lib/cn";

interface ToggleProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  ariaLabel?: string;
  disabled?: boolean;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      checked = false,
      onCheckedChange,
      ariaLabel = "Toggle",
      disabled = false,
    },
    ref,
  ) => {
    const [isChecked, setIsChecked] = useState(checked);

    const handleClick = useCallback(() => {
      if (disabled) return;
      const newChecked = !isChecked;
      setIsChecked(newChecked);
      onCheckedChange?.(newChecked);
    }, [isChecked, disabled, onCheckedChange]);

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={handleClick}
        className={cn(
          "relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
          isChecked
            ? "bg-primary dark:bg-primary"
            : "bg-muted-light dark:bg-muted-light/30",
        )}
      >
        <span
          className={cn(
            "inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-base",
            isChecked ? "translate-x-5" : "translate-x-0",
          )}
        />
      </button>
    );
  },
);

Toggle.displayName = "Toggle";
