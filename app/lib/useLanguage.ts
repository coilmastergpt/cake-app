"use client";
import { useState, useEffect, useCallback } from "react";

export type Lang = "ko" | "en";

export function useLanguage() {
  const [lang, setLang] = useState<Lang>("ko");

  useEffect(() => {
    const saved = (localStorage.getItem("lang") as Lang) || "ko";
    setLang(saved);
    const handler = (e: StorageEvent) => {
      if (e.key === "lang") setLang((e.newValue as Lang) || "ko");
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next: Lang = prev === "ko" ? "en" : "ko";
      localStorage.setItem("lang", next);
      window.dispatchEvent(new StorageEvent("storage", { key: "lang", newValue: next }));
      return next;
    });
  }, []);

  // t("한국어 텍스트", "English text")
  const t = useCallback((ko: string, en: string) => lang === "ko" ? ko : en, [lang]);

  return { lang, toggleLang, t };
}
