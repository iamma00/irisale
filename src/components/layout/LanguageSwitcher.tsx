"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/providers/LanguageProvider";
import { Languages, Check, ChevronDown } from "lucide-react";

const LanguageSwitcher = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  try {
    return <LanguageSwitcherContent />;
  } catch {
    return null;
  }
};

function LanguageSwitcherContent() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isRTL, setIsRTL] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsRTL(document.documentElement.dir === "rtl");
  }, [language]);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        handleClose();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 150);
  };

  const languages = [
    { code: "en" as const, label: "English", native: "EN", flag: "🇬🇧" },
    { code: "ur" as const, label: "Urdu", native: "اردو", flag: "🇵🇰" },
    { code: "ar" as const, label: "Arabic", native: "العربية", flag: "🇸🇦" },
  ];

  const currentLang =
    languages.find((l) => l.code === language) || languages[0];

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
        className={`
          h-10 px-2.5 sm:px-3 rounded-xl flex items-center gap-1.5
          border transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)]
          active:scale-95
          ${
            isOpen
              ? "bg-primary/10 border-primary/30 text-primary shadow-sm"
              : "border-transparent hover:bg-surface-container-high/60 text-text-secondary hover:text-text"
          }
        `}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Languages className="w-4 h-4" />
        <span className="text-xs font-semibold hidden sm:inline tracking-wide">
          {currentLang.code.toUpperCase()}
        </span>
        <ChevronDown
          className={`w-3 h-3 hidden sm:block transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`
            absolute top-full mt-2 z-50 min-w-[180px]
            bg-surface dark:bg-surface-dark/95
            border border-border dark:border-border-dark
            rounded-2xl shadow-xl backdrop-blur-xl
            overflow-hidden
            ${isRTL ? "left-0" : "right-0"}
            ${isClosing ? "animate-dropdown-exit" : "animate-dropdown-enter"}
          `}
          role="listbox"
          aria-label="Select language"
        >
          <div className="px-3 pt-3 pb-1.5">
            <p className="text-[10px] uppercase tracking-widest text-muted font-semibold">
              Language
            </p>
          </div>
          {languages.map((lang) => {
            const selected = language === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => {
                  setLanguage(lang.code);
                  handleClose();
                }}
                role="option"
                aria-selected={selected}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 text-sm
                  transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)]
                  ${
                    selected
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-text hover:bg-surface-container-high/60"
                  }
                `}
              >
                <span className="text-base leading-none">{lang.flag}</span>
                <span className="flex-1 text-left">{lang.label}</span>
                <span className="text-xs opacity-60">{lang.native}</span>
                {selected && (
                  <Check className="w-4 h-4 text-primary animate-check-pop" />
                )}
              </button>
            );
          })}
          <div className="h-1.5" />
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
