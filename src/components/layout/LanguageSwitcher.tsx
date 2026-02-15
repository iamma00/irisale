"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/providers/LanguageProvider";
import { Languages } from "lucide-react";

const LanguageSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Use context directly without try-catch to avoid type issues
  try {
    return <LanguageSwitcherContent isOpen={isOpen} setIsOpen={setIsOpen} />;
  } catch {
    return null;
  }
};

function LanguageSwitcherContent({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}) {
  const { language, setLanguage } = useLanguage();
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    setIsRTL(document.documentElement.dir === "rtl");
  }, [language]);

  const languages = [
    { code: "en" as const, label: "English" },
    { code: "ur" as const, label: "اردو" },
    { code: "ar" as const, label: "العربية" },
  ];

  return (
    <div className="relative group">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-10 px-3 rounded-lg flex items-center gap-2 hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors"
      >
        <Languages className="w-5 h-5" />
        <span className="text-sm font-medium uppercase hidden sm:inline">
          {language}
        </span>
      </button>

      {isOpen && (
        <div
          className={`absolute top-full mt-2 bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg shadow-lg z-50 min-w-max overflow-hidden max-w-xs ${
            isRTL ? "left-0" : "right-0"
          }`}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2 text-left text-sm hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors ${
                language === lang.code
                  ? "bg-primary/20 dark:bg-primary/30 font-semibold"
                  : ""
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default LanguageSwitcher;
