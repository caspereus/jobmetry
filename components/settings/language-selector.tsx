"use client";

import { SelectField } from "@/components/motion/select-field";
import { useTranslations } from "@/hooks/use-translations";
import { LOCALE_LABELS, LOCALES } from "@/lib/i18n";

export function LanguageSelector() {
  const { locale, setLocale, isPending, t } = useTranslations();

  return (
    <SelectField
      id="language-select"
      value={locale}
      onChange={(value) => setLocale(value as typeof locale)}
      options={LOCALES.map((option) => ({
        value: option,
        label: LOCALE_LABELS[option],
      }))}
      disabled={isPending}
      aria-label={t("settings.language.label")}
      triggerClassName="w-full max-w-xs"
    />
  );
}
