"use client";

import { LanguageSelector } from "@/components/settings/language-selector";
import {
  SettingsCard,
  SettingsPageHeader,
  SettingsPreferenceRow,
} from "@/components/settings/settings-content";
import { ThemeSwitcher } from "@/components/settings/theme-switcher";
import { useTranslations } from "@/hooks/use-translations";

export function SettingsPreferencesView() {
  const { t } = useTranslations();

  return (
    <div className="space-y-8">
      <SettingsPageHeader title={t("settings.preferences.title")} />

      <SettingsCard divided>
        <SettingsPreferenceRow
          title={t("settings.theme.title")}
          description={t("settings.theme.description")}
        >
          <ThemeSwitcher />
        </SettingsPreferenceRow>
        <SettingsPreferenceRow
          title={t("settings.language.title")}
          description={t("settings.language.description")}
        >
          <LanguageSelector />
        </SettingsPreferenceRow>
      </SettingsCard>
    </div>
  );
}
