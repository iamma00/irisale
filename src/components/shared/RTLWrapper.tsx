"use client";

import { ReactNode } from "react";
import { useLanguage } from "@/providers/LanguageProvider";

export function RTLWrapper({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const dir = language === "ar" || language === "ur" ? "rtl" : "ltr";

  return <div dir={dir}>{children}</div>;
}
