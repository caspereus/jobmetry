import type { Metadata } from "next";

import { SettingsLayout } from "@/components/settings/settings-layout";
import { SettingsPreferencesView } from "@/components/settings/settings-preferences-view";

export const metadata: Metadata = {
  title: "Preferences",
};

export default function SettingsPreferencesPage() {
  return (
    <SettingsLayout>
      <SettingsPreferencesView />
    </SettingsLayout>
  );
}
