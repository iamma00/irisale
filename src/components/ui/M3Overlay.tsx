"use client";

import React, { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/cn";

/* ─── M3 DIALOG ─── */
interface M3DialogProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function M3Dialog({ open, onClose, title, icon, children, actions, className }: M3DialogProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Scrim */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      {/* Dialog surface */}
      <div
        className={cn(
          "relative bg-surface-container-high rounded-[28px] shadow-xl w-full max-w-md p-6 space-y-4 animate-scale-in",
          className,
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "dialog-title" : undefined}
      >
        {icon && <div className="flex justify-center text-primary">{icon}</div>}
        {title && (
          <h2 id="dialog-title" className="font-serif text-2xl font-bold text-text text-center">
            {title}
          </h2>
        )}
        <div className="text-text-secondary text-sm leading-relaxed">{children}</div>
        {actions && <div className="flex items-center justify-end gap-2 pt-2">{actions}</div>}
      </div>
    </div>
  );
}

/* ─── M3 SNACKBAR ─── */
interface M3SnackbarProps {
  message: string;
  open: boolean;
  onClose: () => void;
  action?: { label: string; onClick: () => void };
  duration?: number;
  variant?: "default" | "success" | "error" | "info";
  className?: string;
}

export function M3Snackbar({
  message,
  open,
  onClose,
  action,
  duration = 4000,
  variant = "default",
  className,
}: M3SnackbarProps) {
  useEffect(() => {
    if (open && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [open, duration, onClose]);

  if (!open) return null;

  const variantClasses: Record<string, string> = {
    default: "bg-[#323232] dark:bg-surface-container-highest text-white",
    success: "bg-success text-white",
    error: "bg-error text-white",
    info: "bg-secondary text-white",
  };

  return (
    <div className={cn(
      "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl min-w-[300px] max-w-md animate-slide-up",
      variantClasses[variant],
      className,
    )} role="alert">
      <span className="flex-1 text-sm font-medium">{message}</span>
      {action && (
        <button
          onClick={action.onClick}
          className="text-sm font-bold text-primary-container hover:opacity-80 transition-opacity shrink-0"
        >
          {action.label}
        </button>
      )}
      <button
        onClick={onClose}
        className="shrink-0 p-0.5 rounded-full hover:bg-white/10 transition-colors"
        aria-label="Dismiss"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

/* ─── M3 TOOLBAR / TOP APP BAR ─── */
interface M3ToolbarProps {
  title: string;
  subtitle?: string;
  leadingIcon?: React.ReactNode;
  onLeadingClick?: () => void;
  trailingIcons?: { icon: React.ReactNode; onClick: () => void; label: string }[];
  variant?: "small" | "medium" | "large";
  elevated?: boolean;
  className?: string;
}

export function M3Toolbar({
  title,
  subtitle,
  leadingIcon,
  onLeadingClick,
  trailingIcons,
  variant = "small",
  elevated = false,
  className,
}: M3ToolbarProps) {
  return (
    <div
      className={cn(
        "w-full bg-surface transition-all duration-200",
        elevated && "shadow-md",
        variant === "large" ? "pb-6" : "",
        className,
      )}
    >
      <div className="flex items-center gap-2 px-4 h-16">
        {leadingIcon && (
          <button
            onClick={onLeadingClick}
            className="p-2 -ml-2 rounded-full hover:bg-surface-container-high transition-colors ripple-effect"
            aria-label="Navigation"
          >
            {leadingIcon}
          </button>
        )}
        {variant === "small" && (
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-semibold text-text truncate">{title}</h1>
            {subtitle && <p className="text-xs text-muted truncate">{subtitle}</p>}
          </div>
        )}
        {variant !== "small" && <div className="flex-1" />}
        {trailingIcons && (
          <div className="flex items-center gap-1">
            {trailingIcons.map((item, idx) => (
              <button
                key={idx}
                onClick={item.onClick}
                className="p-2 rounded-full hover:bg-surface-container-high transition-colors ripple-effect"
                aria-label={item.label}
              >
                {item.icon}
              </button>
            ))}
          </div>
        )}
      </div>
      {(variant === "medium" || variant === "large") && (
        <div className="px-4">
          <h1 className={cn(
            "font-serif font-bold text-text",
            variant === "medium" ? "text-2xl" : "text-4xl",
          )}>
            {title}
          </h1>
          {subtitle && <p className="text-sm text-muted mt-1">{subtitle}</p>}
        </div>
      )}
    </div>
  );
}

/* ─── M3 NAVIGATION RAIL ─── */
interface NavRailItem {
  id: string;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  label: string;
}

interface M3NavigationRailProps {
  items: NavRailItem[];
  activeItem: string;
  onItemClick: (id: string) => void;
  fab?: React.ReactNode;
  className?: string;
}

export function M3NavigationRail({
  items,
  activeItem,
  onItemClick,
  fab,
  className,
}: M3NavigationRailProps) {
  return (
    <nav
      className={cn(
        "flex flex-col items-center w-20 bg-surface border-r border-border py-4 gap-3",
        className,
      )}
    >
      {fab && <div className="mb-4">{fab}</div>}
      {items.map((item) => {
        const isActive = item.id === activeItem;
        return (
          <button
            key={item.id}
            onClick={() => onItemClick(item.id)}
            className={cn(
              "flex flex-col items-center gap-1 w-full px-2 py-1 transition-all duration-200 group",
            )}
          >
            <span
              className={cn(
                "flex items-center justify-center w-14 h-8 rounded-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
                isActive ? "bg-primary-container" : "hover:bg-surface-container-high",
              )}
            >
              <span className={isActive ? "text-primary" : "text-muted"}>
                {isActive && item.activeIcon ? item.activeIcon : item.icon}
              </span>
            </span>
            <span
              className={cn(
                "text-[11px] font-medium transition-colors",
                isActive ? "text-text" : "text-muted",
              )}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

/* ─── M3 BOTTOM SHEET (simplified) ─── */
interface M3BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function M3BottomSheet({ open, onClose, title, children, className }: M3BottomSheetProps) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={cn(
        "relative w-full max-w-lg bg-surface-container rounded-t-[28px] shadow-xl max-h-[80vh] overflow-y-auto animate-slide-up",
        className,
      )}>
        {/* Handle */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-8 h-1 rounded-full bg-outline/50" />
        </div>
        {title && (
          <h3 className="px-6 pb-4 font-serif text-xl font-bold text-text">{title}</h3>
        )}
        <div className="px-6 pb-8">{children}</div>
      </div>
    </div>
  );
}
