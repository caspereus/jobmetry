"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useTranslations } from "@/hooks/use-translations";
import { createClient } from "@/utils/supabase/client";

export function useDeleteAccount() {
  const router = useRouter();
  const { t } = useTranslations();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestDeleteAccount = useCallback(() => {
    setError(null);
    setOpen(true);
  }, []);

  const cancelDeleteAccount = useCallback(() => {
    if (isLoading) {
      return;
    }

    setOpen(false);
    setError(null);
  }, [isLoading]);

  const confirmDeleteAccount = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/account", { method: "DELETE" });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setError(
          payload?.error || t("settings.account.deleteError"),
        );
        setIsLoading(false);
        return;
      }

      const supabase = createClient();
      await supabase.auth.signOut();

      router.push("/login");
      router.refresh();
    } catch {
      setError(t("settings.account.deleteError"));
      setIsLoading(false);
    }
  }, [router, t]);

  const deleteAccountDialog = (
    <ConfirmDialog
      open={open}
      title={t("settings.account.deleteConfirmTitle")}
      description={
        error ?? t("settings.account.deleteConfirmDescription")
      }
      confirmLabel={
        isLoading
          ? t("settings.account.deleteLoading")
          : t("settings.account.deleteConfirmAction")
      }
      cancelLabel={t("common.cancel")}
      variant="destructive"
      isLoading={isLoading}
      onConfirm={confirmDeleteAccount}
      onCancel={cancelDeleteAccount}
    />
  );

  return {
    requestDeleteAccount,
    deleteAccountDialog,
  };
}
