import type { Metadata } from "next";

import { SettingsLayout } from "@/components/settings/settings-layout";
import { SettingsPublicProfileView } from "@/components/settings/settings-public-profile-view";
import { getUserProfile } from "@/lib/auth/user-profile";
import { fetchOwnerPublicProfile } from "@/lib/profile/db";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "Public profile",
};

export default async function SettingsProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const userProfile = getUserProfile(user);
  const initialProfile = user
    ? await fetchOwnerPublicProfile(supabase, user.id)
    : null;

  return (
    <SettingsLayout>
      <SettingsPublicProfileView
        userProfile={userProfile}
        initialProfile={initialProfile}
      />
    </SettingsLayout>
  );
}
