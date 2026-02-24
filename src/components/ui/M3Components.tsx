"use client";

import React from "react";
import { cn } from "@/lib/cn";

/* ─── M3 FAB (Floating Action Button) ─── */
type FABSize = "small" | "medium" | "large";
type FABVariant = "primary" | "secondary" | "tertiary" | "surface";

interface M3FABProps {
  icon: React.ReactNode;
  label?: string; // Extended FAB when label is provided
  onClick?: () => void;
  size?: FABSize;
  variant?: FABVariant;
  position?: "bottom-right" | "bottom-left" | "bottom-center";
  className?: string;
}

const fabSizes: Record<FABSize, string> = {
  small: "h-10 w-10 rounded-xl text-sm",
  medium: "h-14 w-14 rounded-2xl text-base",
  large: "h-[96px] w-[96px] rounded-[28px] text-lg",
};

const fabIconSizes: Record<FABSize, string> = {
  small: "[&>svg]:w-5 [&>svg]:h-5",
  medium: "[&>svg]:w-6 [&>svg]:h-6",
  large: "[&>svg]:w-9 [&>svg]:h-9",
};

const fabVariants: Record<FABVariant, string> = {
  primary: "bg-primary-container text-primary-on-container shadow-lg hover:shadow-xl hover:shadow-primary/20",
  secondary: "bg-secondary-container text-secondary-on-container shadow-lg hover:shadow-xl hover:shadow-secondary/20",
  tertiary: "bg-amethyst-container text-amethyst-on-container shadow-lg hover:shadow-xl hover:shadow-amethyst/20",
  surface: "bg-surface-container-high text-primary shadow-lg hover:shadow-xl",
};

const fabPositions: Record<string, string> = {
  "bottom-right": "fixed bottom-6 right-6 z-40",
  "bottom-left": "fixed bottom-6 left-6 z-40",
  "bottom-center": "fixed bottom-6 left-1/2 -translate-x-1/2 z-40",
};

export function M3FAB({
  icon,
  label,
  onClick,
  size = "medium",
  variant = "primary",
  position,
  className,
}: M3FABProps) {
  const isExtended = !!label;

  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-3 font-medium transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.95] ripple-effect focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        isExtended ? "h-14 px-6 rounded-2xl" : fabSizes[size],
        fabIconSizes[isExtended ? "medium" : size],
        fabVariants[variant],
        position && fabPositions[position],
        className,
      )}
      aria-label={label || "Action"}
    >
      {icon}
      {label && <span className="font-semibold">{label}</span>}
    </button>
  );
}

/* ─── M3 BUTTON GROUP (Segmented Button) ─── */
interface SegmentOption {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface M3SegmentedButtonProps {
  options: SegmentOption[];
  selected: string | string[];
  onSelect: (id: string) => void;
  multiSelect?: boolean;
  className?: string;
}

export function M3SegmentedButton({
  options,
  selected,
  onSelect,
  multiSelect = false,
  className,
}: M3SegmentedButtonProps) {
  const isSelected = (id: string) =>
    Array.isArray(selected) ? selected.includes(id) : selected === id;

  return (
    <div
      className={cn("inline-flex rounded-full border border-outline overflow-hidden", className)}
      role="group"
    >
      {options.map((option, idx) => {
        const active = isSelected(option.id);
        return (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={cn(
              "relative flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] ripple-effect",
              idx > 0 && "border-l border-outline",
              active
                ? "bg-primary-container text-primary-on-container"
                : "bg-surface text-text hover:bg-surface-container-high",
            )}
            aria-pressed={active}
          >
            {active && (
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            {option.icon && !active && <span className="flex-shrink-0">{option.icon}</span>}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── M3 SPLIT BUTTON ─── */
interface M3SplitButtonProps {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  dropdownItems: { label: string; onClick: () => void; icon?: React.ReactNode }[];
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

export function M3SplitButton({
  label,
  icon,
  onClick,
  dropdownItems,
  variant = "primary",
  className,
}: M3SplitButtonProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const variantClasses: Record<string, { main: string; divider: string; dropdown: string }> = {
    primary: {
      main: "bg-primary text-white hover:bg-primary-light active:scale-[0.97]",
      divider: "bg-white/20",
      dropdown: "bg-primary text-white hover:bg-primary-light",
    },
    secondary: {
      main: "bg-secondary text-white hover:bg-secondary-light active:scale-[0.97]",
      divider: "bg-white/20",
      dropdown: "bg-secondary text-white hover:bg-secondary-light",
    },
    outline: {
      main: "border-2 border-primary text-primary hover:bg-primary/10 active:scale-[0.97]",
      divider: "bg-primary/20",
      dropdown: "border-2 border-primary text-primary hover:bg-primary/10",
    },
  };

  const v = variantClasses[variant];

  return (
    <div ref={ref} className={cn("relative inline-flex", className)}>
      <button
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-l-xl transition-all duration-200 ripple-effect",
          v.main,
        )}
      >
        {icon}
        {label}
      </button>
      <span className={cn("w-px self-stretch", v.divider)} />
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "inline-flex items-center px-2.5 py-2 rounded-r-xl transition-all duration-200",
          v.main,
        )}
        aria-label="More options"
        aria-expanded={isOpen}
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-1 min-w-[180px] bg-surface-container-high border border-border rounded-xl shadow-xl z-50 overflow-hidden animate-scale-in">
          {dropdownItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => { item.onClick(); setIsOpen(false); }}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-text hover:bg-surface-container-highest transition-colors"
            >
              {item.icon && <span className="text-muted flex-shrink-0">{item.icon}</span>}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── M3 DIVIDER ─── */
interface M3DividerProps {
  orientation?: "horizontal" | "vertical";
  inset?: boolean;
  className?: string;
}

export function M3Divider({ orientation = "horizontal", inset = false, className }: M3DividerProps) {
  return (
    <div
      className={cn(
        "bg-outline/30",
        orientation === "horizontal"
          ? cn("h-px w-full", inset && "mx-4")
          : cn("w-px h-full", inset && "my-4"),
        className,
      )}
      role="separator"
      aria-orientation={orientation}
    />
  );
}
