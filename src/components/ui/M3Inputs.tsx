"use client";

import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/cn";

/* ─── M3 TEXT FIELD ─── */
type TextFieldVariant = "filled" | "outlined";

interface M3TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  variant?: TextFieldVariant;
  supportingText?: string;
  errorText?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade";
}

const gemstoneAccentMap: Record<string, string> = {
  emerald: "var(--color-primary)",
  sapphire: "var(--color-secondary)",
  amethyst: "var(--color-amethyst)",
  ruby: "var(--color-ruby)",
  topaz: "var(--color-topaz)",
  jade: "var(--color-jade)",
};

export const M3TextField = React.forwardRef<HTMLInputElement, M3TextFieldProps>(
  (
    {
      label,
      variant = "outlined",
      supportingText,
      errorText,
      leadingIcon,
      trailingIcon,
      gemstone,
      className,
      value,
      defaultValue,
      onFocus,
      onBlur,
      ...props
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value || !!defaultValue);
    const innerRef = useRef<HTMLInputElement>(null);
    const inputRef = (ref as React.RefObject<HTMLInputElement>) || innerRef;
    const isFloating = isFocused || hasValue;
    const hasError = !!errorText;
    const accentColor = gemstone ? gemstoneAccentMap[gemstone] : "var(--color-primary)";

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      onBlur?.(e);
    };

    useEffect(() => {
      setHasValue(!!value);
    }, [value]);

    return (
      <div className={cn("relative w-full", className)}>
        <div
          className={cn(
            "relative group transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
            variant === "filled"
              ? cn(
                  "bg-surface-container-high rounded-t-xl border-b-2",
                  hasError ? "border-error" : isFocused ? "border-[var(--m3-accent)]" : "border-outline",
                )
              : cn(
                  "bg-transparent rounded-xl border-2",
                  hasError ? "border-error" : isFocused ? "border-[var(--m3-accent)]" : "border-outline hover:border-text",
                ),
          )}
          style={{ "--m3-accent": accentColor } as React.CSSProperties}
        >
          {leadingIcon && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted z-10">
              {leadingIcon}
            </span>
          )}
          <input
            ref={inputRef}
            value={value}
            defaultValue={defaultValue}
            onFocus={handleFocus}
            onBlur={handleBlur}
            className={cn(
              "w-full bg-transparent text-text outline-none transition-all duration-200",
              variant === "filled" ? "px-4 pt-6 pb-2" : "px-4 py-4",
              leadingIcon && "pl-11",
              trailingIcon && "pr-11",
            )}
            placeholder={isFloating ? props.placeholder : " "}
            {...props}
          />
          {/* Floating Label */}
          <label
            className={cn(
              "absolute pointer-events-none transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] origin-top-left",
              leadingIcon && !isFloating ? "left-11" : "left-4",
              hasError ? "text-error" : isFocused ? "text-[var(--m3-accent)]" : "text-muted",
              variant === "filled"
                ? isFloating
                  ? "top-1.5 text-xs font-medium"
                  : "top-1/2 -translate-y-1/2 text-base"
                : isFloating
                  ? "-top-2.5 text-xs font-medium bg-background px-1"
                  : "top-1/2 -translate-y-1/2 text-base",
            )}
            style={isFocused && !hasError ? { color: accentColor } : undefined}
          >
            {label}
          </label>
          {trailingIcon && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">
              {trailingIcon}
            </span>
          )}
        </div>
        {(supportingText || errorText) && (
          <p className={cn("mt-1 px-4 text-xs", hasError ? "text-error" : "text-muted")}>
            {errorText || supportingText}
          </p>
        )}
      </div>
    );
  },
);

M3TextField.displayName = "M3TextField";

/* ─── M3 TEXTAREA ─── */
interface M3TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  variant?: TextFieldVariant;
  supportingText?: string;
  errorText?: string;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade";
}

export const M3TextArea = React.forwardRef<HTMLTextAreaElement, M3TextAreaProps>(
  ({ label, variant = "outlined", supportingText, errorText, gemstone, className, onFocus, onBlur, value, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!value);
    const isFloating = isFocused || hasValue;
    const hasError = !!errorText;
    const accentColor = gemstone ? gemstoneAccentMap[gemstone] : "var(--color-primary)";

    return (
      <div className={cn("relative w-full", className)}>
        <div
          className={cn(
            "relative group transition-all duration-200",
            variant === "outlined"
              ? cn("rounded-xl border-2", hasError ? "border-error" : isFocused ? "border-[var(--m3-accent)]" : "border-outline hover:border-text")
              : cn("bg-surface-container-high rounded-t-xl border-b-2", hasError ? "border-error" : isFocused ? "border-[var(--m3-accent)]" : "border-outline"),
          )}
          style={{ "--m3-accent": accentColor } as React.CSSProperties}
        >
          <textarea
            ref={ref}
            value={value}
            onFocus={(e) => { setIsFocused(true); onFocus?.(e); }}
            onBlur={(e) => { setIsFocused(false); setHasValue(!!e.target.value); onBlur?.(e); }}
            className="w-full bg-transparent text-text outline-none px-4 pt-6 pb-3 min-h-[120px] resize-y"
            {...props}
          />
          <label
            className={cn(
              "absolute left-4 pointer-events-none transition-all duration-200",
              hasError ? "text-error" : isFocused ? "text-[var(--m3-accent)]" : "text-muted",
              isFloating
                ? variant === "outlined" ? "-top-2.5 text-xs font-medium bg-background px-1" : "top-1.5 text-xs font-medium"
                : "top-4 text-base",
            )}
          >
            {label}
          </label>
        </div>
        {(supportingText || errorText) && (
          <p className={cn("mt-1 px-4 text-xs", hasError ? "text-error" : "text-muted")}>
            {errorText || supportingText}
          </p>
        )}
      </div>
    );
  },
);

M3TextArea.displayName = "M3TextArea";

/* ─── M3 SELECT ─── */
interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface M3SelectProps {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  variant?: TextFieldVariant;
  supportingText?: string;
  errorText?: string;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz" | "jade";
  className?: string;
}

export function M3Select({
  label,
  options,
  value,
  onChange,
  variant = "outlined",
  supportingText,
  errorText,
  gemstone,
  className,
}: M3SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((o) => o.value === value);
  const hasError = !!errorText;
  const accentColor = gemstone ? gemstoneAccentMap[gemstone] : "var(--color-primary)";

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className={cn("relative w-full", className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between transition-all duration-200 text-left",
          variant === "outlined"
            ? cn(
                "px-4 py-4 rounded-xl border-2",
                hasError ? "border-error" : isOpen ? "border-[var(--m3-accent)]" : "border-outline hover:border-text",
              )
            : cn(
                "px-4 pt-6 pb-2 bg-surface-container-high rounded-t-xl border-b-2",
                hasError ? "border-error" : isOpen ? "border-[var(--m3-accent)]" : "border-outline",
              ),
        )}
        style={{ "--m3-accent": accentColor } as React.CSSProperties}
        aria-expanded={isOpen}
      >
        <span className={selectedOption ? "text-text" : "text-muted"}>{selectedOption?.label || " "}</span>
        <svg
          className={cn("w-5 h-5 text-muted transition-transform duration-200", isOpen && "rotate-180")}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {/* Label */}
      <label
        className={cn(
          "absolute pointer-events-none transition-all duration-200",
          hasError ? "text-error" : isOpen ? "text-[var(--m3-accent)]" : "text-muted",
          selectedOption || isOpen
            ? variant === "outlined" ? "left-4 -top-2.5 text-xs font-medium bg-background px-1" : "left-4 top-1.5 text-xs font-medium"
            : variant === "outlined" ? "left-4 top-1/2 -translate-y-1/2 text-base" : "left-4 top-4 text-base",
        )}
        style={isOpen && !hasError ? { color: accentColor } : undefined}
      >
        {label}
      </label>
      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface-container-high border border-border rounded-xl shadow-xl z-50 max-h-64 overflow-y-auto animate-scale-in">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => { onChange(option.value); setIsOpen(false); }}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 text-sm text-left transition-colors",
                option.value === value ? "bg-primary-container/50 text-primary font-medium" : "text-text hover:bg-surface-container-highest",
              )}
            >
              {option.icon}
              {option.label}
              {option.value === value && (
                <svg className="w-4 h-4 ml-auto text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
      {(supportingText || errorText) && (
        <p className={cn("mt-1 px-4 text-xs", hasError ? "text-error" : "text-muted")}>
          {errorText || supportingText}
        </p>
      )}
    </div>
  );
}

/* ─── M3 SWITCH ─── */
interface M3SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby";
  className?: string;
}

export function M3Switch({
  checked,
  onChange,
  disabled = false,
  label,
  gemstone,
  className,
}: M3SwitchProps) {
  const gemstoneColors: Record<string, { track: string; thumb: string }> = {
    emerald: { track: "bg-primary", thumb: "bg-white" },
    sapphire: { track: "bg-secondary", thumb: "bg-white" },
    amethyst: { track: "bg-amethyst", thumb: "bg-white" },
    ruby: { track: "bg-ruby", thumb: "bg-white" },
  };

  const colors = gemstone ? gemstoneColors[gemstone] : { track: "bg-primary", thumb: "bg-white" };

  return (
    <label className={cn("inline-flex items-center gap-3 cursor-pointer", disabled && "opacity-50 cursor-not-allowed", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative inline-flex h-8 w-[52px] items-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] border-2",
          checked
            ? cn(colors.track, "border-transparent")
            : "bg-surface-container-highest border-outline",
        )}
      >
        <span
          className={cn(
            "inline-block rounded-full shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            checked
              ? cn("translate-x-[22px] h-6 w-6", colors.thumb)
              : "translate-x-[2px] h-4 w-4 bg-outline",
          )}
        />
      </button>
      {label && <span className="text-sm font-medium text-text select-none">{label}</span>}
    </label>
  );
}

/* ─── M3 SLIDER ─── */
interface M3SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  disabled?: boolean;
  gemstone?: "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz";
  className?: string;
}

export function M3Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  showValue = false,
  disabled = false,
  gemstone,
  className,
}: M3SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;
  const accentColor = gemstone ? gemstoneAccentMap[gemstone] : "var(--color-primary)";

  return (
    <div className={cn("w-full space-y-2", disabled && "opacity-50", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-sm">
          {label && <span className="text-text-secondary font-medium">{label}</span>}
          {showValue && <span className="text-text font-semibold tabular-nums">{value}</span>}
        </div>
      )}
      <div className="relative h-10 flex items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          disabled={disabled}
          className="m3-slider w-full"
          style={{
            "--m3-slider-accent": accentColor,
            "--m3-slider-percentage": `${percentage}%`,
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}
