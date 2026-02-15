import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        text: "var(--color-text)",
        "text-secondary": "var(--color-text-secondary)",
        surface: {
          DEFAULT: "var(--color-surface)",
          dim: "var(--color-surface-dim)",
          container: "var(--color-surface-container)",
          "container-high": "var(--color-surface-container-high)",
          "container-highest": "var(--color-surface-container-highest)",
        },
        border: "var(--color-border)",
        outline: "var(--color-outline)",
        primary: {
          DEFAULT: "var(--color-primary)",
          light: "var(--color-primary-light)",
          dark: "var(--color-primary-dark)",
          container: "var(--color-primary-container)",
          "on-container": "var(--color-on-primary-container)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          light: "var(--color-secondary-light)",
          container: "var(--color-secondary-container)",
          "on-container": "var(--color-on-secondary-container)",
        },
        muted: {
          DEFAULT: "var(--color-muted)",
          light: "var(--color-muted-light)",
        },
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",
        info: "var(--color-info)",
        /* Gemstone Colors */
        amethyst: {
          DEFAULT: "var(--color-amethyst)",
          container: "var(--color-amethyst-container)",
          "on-container": "var(--color-on-amethyst-container)",
        },
        ruby: {
          DEFAULT: "var(--color-ruby)",
          container: "var(--color-ruby-container)",
          "on-container": "var(--color-on-ruby-container)",
        },
        topaz: {
          DEFAULT: "var(--color-topaz)",
          container: "var(--color-topaz-container)",
          "on-container": "var(--color-on-topaz-container)",
        },
        jade: {
          DEFAULT: "var(--color-jade)",
          container: "var(--color-jade-container)",
          "on-container": "var(--color-on-jade-container)",
        },
        opal: {
          DEFAULT: "var(--color-opal)",
          container: "var(--color-opal-container)",
          "on-container": "var(--color-on-opal-container)",
        },
        /* Gemstone Tints */
        "emerald-tint": "var(--color-emerald-tint)",
        "sapphire-tint": "var(--color-sapphire-tint)",
        "amethyst-tint": "var(--color-amethyst-tint)",
        "ruby-tint": "var(--color-ruby-tint)",
        "topaz-tint": "var(--color-topaz-tint)",
        "jade-tint": "var(--color-jade-tint)",
        "opal-tint": "var(--color-opal-tint)",
      },
      fontFamily: {
        serif: "var(--font-serif)",
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
      },
      fontSize: {
        xs: "var(--text-xs)",
        sm: "var(--text-sm)",
        base: "var(--text-base)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
        "2xl": "var(--text-2xl)",
        "3xl": "var(--text-3xl)",
        "4xl": "var(--text-4xl)",
      },
      lineHeight: {
        tight: "var(--line-height-tight)",
        normal: "var(--line-height-normal)",
        relaxed: "var(--line-height-relaxed)",
      },
      spacing: {
        xs: "var(--spacing-xs)",
        sm: "var(--spacing-sm)",
        md: "var(--spacing-md)",
        lg: "var(--spacing-lg)",
        xl: "var(--spacing-xl)",
        "2xl": "var(--spacing-2xl)",
        "3xl": "var(--spacing-3xl)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        "glow-emerald": "0 0 20px rgba(6, 104, 74, 0.3)",
        "glow-sapphire": "0 0 20px rgba(12, 61, 119, 0.3)",
        "glow-amethyst": "0 0 20px rgba(91, 43, 95, 0.3)",
        "glow-ruby": "0 0 20px rgba(139, 21, 56, 0.3)",
        "glow-topaz": "0 0 20px rgba(122, 79, 31, 0.3)",
        "glow-jade": "0 0 20px rgba(26, 90, 82, 0.3)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        full: "var(--radius-full)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "300ms",
        slow: "500ms",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "spring-smooth": "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        "m3-enter": "cubic-bezier(0, 0, 0, 1)",
        "m3-exit": "cubic-bezier(0.4, 0, 1, 1)",
        "m3-standard": "cubic-bezier(0.2, 0, 0, 1)",
      },
      keyframes: {
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(6, 104, 74, 0.4)" },
          "50%": { boxShadow: "0 0 20px 4px rgba(6, 104, 74, 0.15)" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "shimmer": "shimmer 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "slide-up": "slide-up 0.5s cubic-bezier(0.2, 0, 0, 1) both",
        "scale-in": "scale-in 0.3s cubic-bezier(0.2, 0, 0, 1) both",
      },
      maxWidth: {
        container: "1200px",
        prose: "65ch",
      },
    },
  },
  plugins: [],
};

export default config;
