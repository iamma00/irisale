/**
 * Category to Gemstone Color Mapping
 * Maps each category to a specific gemstone color for visual differentiation
 */

export type GemstoneColor =
  | "emerald"
  | "sapphire"
  | "amethyst"
  | "ruby"
  | "topaz"
  | "jade"
  | "opal";

const categoryColorMap: Record<string, GemstoneColor> = {
  Seerat: "emerald", // Prophet's Biography - Primary
  Quran: "sapphire", // Quran Studies
  Hadith: "amethyst", // Hadith Collections
  Tafsir: "ruby", // Quranic Interpretation
  "Islamic Studies": "topaz", // General Islamic Studies
  "Islamic Philosophy": "jade", // Philosophy & Wisdom
  "Islamic Magazines": "opal", // Magazines & Journals
  Biography: "emerald", // General Biography
  "Islamic History": "sapphire", // History
  "Islamic Scholars": "amethyst", // Scholars & Saints
  Fiqh: "ruby", // Islamic Law
  Aqeedah: "topaz", // Islamic Belief
  "Islamic Self-Help": "jade", // Personal Development
};

interface ColorValue {
  light: string;
  dark: string;
  label: string;
}

const gemstoneColors: Record<GemstoneColor, ColorValue> = {
  emerald: {
    light: "#06684a",
    dark: "#52d8a5",
    label: "Emerald",
  },
  sapphire: {
    light: "#0c3d77",
    dark: "#5ba3f5",
    label: "Sapphire",
  },
  amethyst: {
    light: "#5b2b5f",
    dark: "#d8a5ff",
    label: "Amethyst",
  },
  ruby: {
    light: "#8b1538",
    dark: "#ff6b8a",
    label: "Ruby",
  },
  topaz: {
    light: "#7a4f1f",
    dark: "#ffd966",
    label: "Topaz",
  },
  jade: {
    light: "#1a5a52",
    dark: "#4ee3c8",
    label: "Jade",
  },
  opal: {
    light: "#4a5757",
    dark: "#b4d4d8",
    label: "Opal",
  },
};

/**
 * Get gemstone color for a category
 * Falls back to emerald if category not found
 */
export function getCategoryColor(category: string): GemstoneColor {
  return categoryColorMap[category] || "emerald";
}

/**
 * Get CSS variables for a gemstone color
 */
export function getGemstoneColorVars(color: GemstoneColor): ColorValue {
  return gemstoneColors[color];
}

/**
 * Get Tailwind color class for a gemstone
 * Note: These are custom colors defined in tailwind.config.ts
 */
export function getGemstoneColorClass(
  color: GemstoneColor,
  variant: "bg" | "text" | "border" = "bg",
): string {
  const classMap: Record<string, Record<string, string>> = {
    bg: {
      emerald: "bg-emerald-600 dark:bg-emerald-400",
      sapphire: "bg-blue-700 dark:bg-blue-400",
      amethyst: "bg-purple-700 dark:bg-purple-400",
      ruby: "bg-red-700 dark:bg-red-400",
      topaz: "bg-amber-800 dark:bg-amber-400",
      jade: "bg-teal-700 dark:bg-teal-400",
      opal: "bg-slate-600 dark:bg-slate-400",
    },
    text: {
      emerald: "text-emerald-600 dark:text-emerald-400",
      sapphire: "text-blue-700 dark:text-blue-400",
      amethyst: "text-purple-700 dark:text-purple-400",
      ruby: "text-red-700 dark:text-red-400",
      topaz: "text-amber-800 dark:text-amber-400",
      jade: "text-teal-700 dark:text-teal-400",
      opal: "text-slate-600 dark:text-slate-400",
    },
    border: {
      emerald: "border-emerald-600 dark:border-emerald-400",
      sapphire: "border-blue-700 dark:border-blue-400",
      amethyst: "border-purple-700 dark:border-purple-400",
      ruby: "border-red-700 dark:border-red-400",
      topaz: "border-amber-800 dark:border-amber-400",
      jade: "border-teal-700 dark:border-teal-400",
      opal: "border-slate-600 dark:border-slate-400",
    },
  };

  return classMap[variant]?.[color] || classMap[variant]?.emerald || "";
}

/**
 * Get inline style for a gemstone color
 * Useful for dynamic colors
 */
export function getGemstoneColorStyle(
  color: GemstoneColor,
  isDark: boolean = false,
): { color: string } {
  const colorValue = gemstoneColors[color];
  return {
    color: isDark ? colorValue.dark : colorValue.light,
  };
}

/**
 * Get CSS custom properties for a category
 */
export function getCategoryColorVars(category: string): string {
  const color = getCategoryColor(category);
  const colorValue = gemstoneColors[color];
  return `--category-color-light: ${colorValue.light}; --category-color-dark: ${colorValue.dark};`;
}
