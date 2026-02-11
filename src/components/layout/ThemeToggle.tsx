"use client";

import { useTheme } from "@/providers/ThemeProvider";
import { Moon, Sun } from "lucide-react";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-surface hover:scale-105 transition-all duration-300 hover:bg-primary/10 group"
    >
      {theme === "light" ? (
        <Moon
          size={20}
          className="text-text group-hover:text-primary transition-colors"
        />
      ) : (
        <Sun
          size={20}
          className="text-text group-hover:text-primary transition-colors"
        />
      )}
    </button>
  );
};
