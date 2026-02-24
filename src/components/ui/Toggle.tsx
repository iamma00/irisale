"use client";

import React, { useState, useCallback } from "react";
import { cn } from "@/lib/cn";

interface ToggleProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  ariaLabel?: string;
  disabled?: boolean;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby";
  label?: string;
}

const gemstoneTrackColors: Record<string, string> = {
  emerald: "bg-primary",
  sapphire: "bg-secondary",
  amethyst: "bg-amethyst",
  ruby: "bg-ruby",
};

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      checked = false,
      onCheckedChange,
      ariaLabel = "Toggle",
      disabled = false,
      gemstone,
      label,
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

    const trackColor = isChecked
      ? gemstone ? gemstoneTrackColors[gemstone] : "bg-primary"
      : "bg-surface-container-highest";

    return (
      <label className={cn("inline-flex items-center gap-3", disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer")}>
        <button
          ref={ref}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-label={ariaLabel}
          disabled={disabled}
          onClick={handleClick}
          className={cn(
            "relative inline-flex h-8 w-[52px] items-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed border-2",
            isChecked ? cn(trackColor, "border-transparent") : "border-outline",
          )}
        >
          <span
            className={cn(
              "inline-block rounded-full shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
              isChecked
                ? "translate-x-[22px] h-6 w-6 bg-white"
                : "translate-x-[2px] h-4 w-4 bg-outline",
            )}
          />
        </button>
        {label && <span className="text-sm font-medium text-text select-none">{label}</span>}
      </label>
    );
  },
);

Toggle.displayName = "Toggle";
