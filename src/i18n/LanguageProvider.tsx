"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import type { L, Locale } from "@/content/types";
import { SHOW_PLACEHOLDERS, isPlaceholder } from "@/lib/config";

const STORAGE_KEY = "porto-vina-locale";
const DEFAULT_LOCALE: Locale = "id";

// A tiny external store backed by localStorage, so the chosen language
// survives reloads without a setState-in-effect hydration dance.
const listeners = new Set<() => void>();

function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "id" ? stored : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

function writeLocale(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage can be blocked (private mode); the in-memory change still applies.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggle: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, () => DEFAULT_LOCALE);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => writeLocale(next), []);
  const toggle = useCallback(() => writeLocale(locale === "id" ? "en" : "id"), [locale]);

  const value = useMemo(() => ({ locale, setLocale, toggle }), [locale, setLocale, toggle]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

/** Returns a translator: t(L) → string for the active locale. */
export function useT() {
  const { locale } = useLanguage();
  return useCallback((text: L) => text[locale], [locale]);
}

/** True when a localized text should be rendered (hides placeholders in production). */
export function isVisible(text: L) {
  return SHOW_PLACEHOLDERS || !isPlaceholder(text.id);
}
