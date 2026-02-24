"use client";

import React from "react";
import { cn } from "@/lib/cn";

/* ─── M3 TABS ─── */
interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number | string;
}

interface M3TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
  className?: string;
}

export function M3Tabs({
  tabs,
  activeTab,
  onTabChange,
  variant = "primary",
  fullWidth = false,
  className,
}: M3TabsProps) {
  return (
    <div
      className={cn(
        "relative flex border-b border-border bg-surface",
        fullWidth && "w-full",
        className,
      )}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "relative flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ripple-effect",
              fullWidth && "flex-1",
              isActive
                ? variant === "primary"
                  ? "text-primary"
                  : "text-text"
                : "text-muted hover:text-text hover:bg-surface-container-high/50",
            )}
          >
            {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className={cn(
                "ml-1 min-w-[20px] h-5 px-1.5 flex items-center justify-center text-xs font-bold rounded-full",
                isActive ? "bg-primary text-white" : "bg-surface-container-high text-muted"
              )}>
                {tab.badge}
              </span>
            )}
            {/* Active indicator */}
            {isActive && (
              <span
                className={cn(
                  "absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] rounded-t-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
                  variant === "primary" ? "bg-primary w-12" : "bg-text w-full",
                )}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ─── M3 CHIPS ─── */
type ChipVariant = "assist" | "filter" | "input" | "suggestion";

interface M3ChipProps {
  label: string;
  variant?: ChipVariant;
  selected?: boolean;
  icon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  onClose?: () => void;
  onClick?: () => void;
  disabled?: boolean;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade" | "opal";
  className?: string;
}

export function M3Chip({
  label,
  variant = "assist",
  selected = false,
  icon,
  trailingIcon,
  onClose,
  onClick,
  disabled = false,
  gemstone,
  className,
}: M3ChipProps) {
  const gemstoneSelectedColors: Record<string, string> = {
    emerald: "bg-primary-container text-primary-on-container border-primary",
    sapphire: "bg-secondary-container text-secondary-on-container border-secondary",
    amethyst: "bg-amethyst-container text-amethyst-on-container border-amethyst",
    ruby: "bg-ruby-container text-ruby-on-container border-ruby",
    topaz: "bg-topaz-container text-topaz-on-container border-topaz",
    jade: "bg-jade-container text-jade-on-container border-jade",
    opal: "bg-opal-container text-opal-on-container border-opal",
  };

  const baseClasses = cn(
    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] border select-none",
    disabled && "opacity-50 cursor-not-allowed",
    !disabled && "cursor-pointer active:scale-[0.97]",
  );

  const variantClasses = cn(
    !selected && "border-outline bg-surface text-text hover:bg-surface-container-high",
    selected && (gemstone ? gemstoneSelectedColors[gemstone] : "bg-primary-container text-primary-on-container border-primary"),
  );

  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={cn(baseClasses, variantClasses, className)}
      role={variant === "filter" ? "option" : undefined}
      aria-selected={variant === "filter" ? selected : undefined}
    >
      {icon && <span className="flex-shrink-0 -ml-0.5">{icon}</span>}
      {variant === "filter" && selected && !icon && (
        <svg className="w-4 h-4 -ml-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <span>{label}</span>
      {trailingIcon && <span className="flex-shrink-0">{trailingIcon}</span>}
      {(variant === "input" || onClose) && (
        <button
          onClick={(e) => { e.stopPropagation(); onClose?.(); }}
          className="flex-shrink-0 -mr-1 p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          aria-label={`Remove ${label}`}
        >
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </button>
  );
}

interface M3ChipGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function M3ChipGroup({ children, className }: M3ChipGroupProps) {
  return (
    <div className={cn("flex flex-wrap gap-2", className)} role="listbox">
      {children}
    </div>
  );
}
