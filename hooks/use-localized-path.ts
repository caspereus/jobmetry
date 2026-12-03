"use client";

import { useTranslations } from "@/hooks/use-translations";
import { localizePathname } from "@/lib/i18n/paths";

export function useLocalizedPath() {
  const { locale } = useTranslations();

  return (path: string) => localizePathname(path, locale);
}
