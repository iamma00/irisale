"use client";

import { useTheme } from "@/providers/ThemeProvider";
import { useState } from "react";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const isDark = theme === "dark";

  const handleToggle = () => {
    setIsAnimating(true);
    toggleTheme();
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <button
      onClick={handleToggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className={`
        relative flex items-center justify-center w-10 h-10 rounded-xl 
        border overflow-hidden
        transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]
        active:scale-90 group
        ${
          isDark
            ? "bg-[#1a1a2e] border-[#2a2a4a] hover:border-topaz/50 hover:shadow-[0_0_12px_rgba(255,217,102,0.15)]"
            : "bg-[#f0f4ff] border-border hover:border-primary/40 hover:shadow-[0_0_12px_rgba(6,104,74,0.1)]"
        }
      `}
    >
      {/* Background glow effect */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isDark
            ? "bg-gradient-to-br from-topaz/5 to-amber-500/5"
            : "bg-gradient-to-br from-primary/5 to-jade/5"
        } ${isAnimating ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
      />

      {/* Stars (visible in dark mode) */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          className="absolute top-1.5 left-2 w-0.5 h-0.5 bg-white/60 rounded-full"
          style={{
            animationDelay: "0s",
            animation: isDark ? "sparkle 3s ease-in-out infinite" : "none",
          }}
        />
        <span
          className="absolute top-3 right-2 w-[3px] h-[3px] bg-white/40 rounded-full"
          style={{
            animationDelay: "1s",
            animation: isDark ? "sparkle 3s ease-in-out infinite 1s" : "none",
          }}
        />
        <span
          className="absolute bottom-2 left-3 w-0.5 h-0.5 bg-white/50 rounded-full"
          style={{
            animationDelay: "2s",
            animation: isDark ? "sparkle 3s ease-in-out infinite 2s" : "none",
          }}
        />
      </div>

      {/* Sun icon */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? "opacity-100 rotate-0 scale-100 text-topaz"
            : "opacity-0 -rotate-90 scale-0 text-topaz"
        } ${isAnimating && isDark ? "animate-icon-morph" : ""}`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>

      {/* Moon icon */}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`absolute transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          !isDark
            ? "opacity-100 rotate-0 scale-100 text-[#334155]"
            : "opacity-0 rotate-90 scale-0 text-[#334155]"
        } ${isAnimating && !isDark ? "animate-icon-morph" : ""}`}
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
};
