"use client";

import { useDeleteAccount } from "@/components/auth/use-delete-account";
import { useSignOut } from "@/components/auth/use-sign-out";
import {
  SettingsActionRow,
  SettingsCard,
  SettingsPageHeader,
  SettingsSection,
} from "@/components/settings/settings-content";
import { SettingsUserProfile } from "@/components/settings/settings-user-profile";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import type { UserProfile } from "@/lib/auth/user-profile";

type SettingsAccountViewProps = {
  userProfile: UserProfile | null;
};

export function SettingsAccountView({ userProfile }: SettingsAccountViewProps) {
  const { t } = useTranslations();
  const { requestSignOut, signOutDialog } = useSignOut();
  const { requestDeleteAccount, deleteAccountDialog } = useDeleteAccount();

  return (
    <>
      {signOutDialog}
      {deleteAccountDialog}
      <div className="space-y-8">
        <SettingsPageHeader title={t("settings.account.title")} />

        {userProfile ? (
          <SettingsUserProfile
            profile={userProfile}
            aria-label={t("settings.profile.title")}
          />
        ) : null}

        <SettingsSection title={t("settings.account.managementTitle")}>
          <SettingsCard divided>
            <SettingsActionRow
              title={t("settings.account.signOutTitle")}
              description={t("settings.account.signOutDescription")}
              action={
                <Button variant="outline" size="sm" onClick={requestSignOut}>
                  {t("common.signOut")}
                </Button>
              }
            />
            <SettingsActionRow
              title={t("settings.account.deleteTitle")}
              description={t("settings.account.deleteDescription")}
              destructive
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={requestDeleteAccount}
                >
                  {t("settings.account.deleteAction")}
                </Button>
              }
            />
          </SettingsCard>
        </SettingsSection>
      </div>
    </>
  );
}
