import type { Metadata } from "next";

import { SettingsAccountView } from "@/components/settings/settings-account-view";
import { SettingsLayout } from "@/components/settings/settings-layout";
import { getUserProfile } from "@/lib/auth/user-profile";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userProfile = getUserProfile(user);

  return (
    <SettingsLayout>
      <SettingsAccountView userProfile={userProfile} />
    </SettingsLayout>
  );
}
