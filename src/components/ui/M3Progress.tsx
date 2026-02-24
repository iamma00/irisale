"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/* ─── LINEAR PROGRESS ─── */
interface LinearProgressProps {
  value?: number; // 0-100, undefined = indeterminate
  variant?: "primary" | "secondary" | "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz";
  size?: "sm" | "md" | "lg";
  label?: string;
  showValue?: boolean;
  className?: string;
}

const linearColors: Record<string, { track: string; bar: string }> = {
  primary: { track: "bg-primary-container", bar: "bg-primary" },
  secondary: { track: "bg-secondary-container", bar: "bg-secondary" },
  emerald: { track: "bg-primary-container", bar: "bg-primary" },
  sapphire: { track: "bg-secondary-container", bar: "bg-secondary" },
  amethyst: { track: "bg-amethyst-container", bar: "bg-amethyst" },
  ruby: { track: "bg-ruby-container", bar: "bg-ruby" },
  topaz: { track: "bg-topaz-container", bar: "bg-topaz" },
};

const linearSizes: Record<string, string> = {
  sm: "h-1",
  md: "h-1.5",
  lg: "h-2",
};

export function LinearProgress({
  value,
  variant = "primary",
  size = "md",
  label,
  showValue = false,
  className,
}: LinearProgressProps) {
  const isIndeterminate = value === undefined;
  const colors = linearColors[variant];

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-sm">
          {label && <span className="text-text-secondary font-medium">{label}</span>}
          {showValue && !isIndeterminate && (
            <span className="text-text-secondary tabular-nums font-semibold">{Math.round(value)}%</span>
          )}
        </div>
      )}
      <div
        className={cn("w-full rounded-full overflow-hidden", linearSizes[size], colors.track)}
        role="progressbar"
        aria-valuenow={isIndeterminate ? undefined : value}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        {isIndeterminate ? (
          <div
            className={cn("h-full rounded-full animate-m3-indeterminate", colors.bar)}
            style={{ width: "40%" }}
          />
        ) : (
          <div
            className={cn("h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)]", colors.bar)}
            style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          />
        )}
      </div>
    </div>
  );
}

/* ─── CIRCULAR PROGRESS ─── */
interface CircularProgressProps {
  value?: number; // 0-100, undefined = indeterminate
  variant?: "primary" | "secondary" | "emerald" | "sapphire" | "amethyst" | "ruby" | "topaz";
  size?: "sm" | "md" | "lg" | "xl";
  strokeWidth?: number;
  showValue?: boolean;
  className?: string;
}

const circularSizes: Record<string, number> = { sm: 24, md: 40, lg: 56, xl: 72 };

const circularColorMap: Record<string, string> = {
  primary: "var(--color-primary)",
  secondary: "var(--color-secondary)",
  emerald: "var(--color-primary)",
  sapphire: "var(--color-secondary)",
  amethyst: "var(--color-amethyst)",
  ruby: "var(--color-ruby)",
  topaz: "var(--color-topaz)",
};

export function CircularProgress({
  value,
  variant = "primary",
  size = "md",
  strokeWidth = 4,
  showValue = false,
  className,
}: CircularProgressProps) {
  const svgSize = circularSizes[size];
  const radius = (svgSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const isIndeterminate = value === undefined;
  const offset = isIndeterminate ? 0 : circumference - (circumference * Math.min(100, Math.max(0, value))) / 100;
  const strokeColor = circularColorMap[variant];

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={svgSize}
        height={svgSize}
        viewBox={`0 0 ${svgSize} ${svgSize}`}
        className={isIndeterminate ? "animate-spin" : ""}
        style={{ animationDuration: isIndeterminate ? "1.4s" : undefined }}
      >
        {/* Track */}
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-surface-container-high opacity-50"
        />
        {/* Progress arc */}
        <circle
          cx={svgSize / 2}
          cy={svgSize / 2}
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={isIndeterminate ? circumference * 0.75 : offset}
          transform={`rotate(-90 ${svgSize / 2} ${svgSize / 2})`}
          className="transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)]"
        />
      </svg>
      {showValue && !isIndeterminate && size !== "sm" && (
        <span className="absolute text-xs font-bold text-text tabular-nums">
          {Math.round(value)}
        </span>
      )}
    </div>
  );
}
