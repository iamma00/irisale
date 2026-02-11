"use client";

import { ReactNode, useEffect, useState } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

export function RTLWrapper({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const dir = language === "ar" || language === "ur" ? "rtl" : "ltr";

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div dir="ltr">{children}</div>;
  }

  return <div dir={dir}>{children}</div>;
}
