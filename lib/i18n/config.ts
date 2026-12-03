export const LOCALES = ["en", "id"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "id";

export const LOCALE_COOKIE = "locale";

export const LOCALE_HEADER = "x-locale";

export const EN_PATH_PREFIX = "/en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
};

export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  en: "EN",
  id: "ID",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "id";
}

export function localeToIntl(locale: Locale): string {
  return locale === "id" ? "id-ID" : "en-US";
}
