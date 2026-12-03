"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

import { SignOutDialog } from "@/components/auth/sign-out-dialog";
import { createClient } from "@/utils/supabase/client";

export function useSignOut() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const requestSignOut = useCallback(() => {
    setOpen(true);
  }, []);

  const cancelSignOut = useCallback(() => {
    if (isLoading) {
      return;
    }

    setOpen(false);
  }, [isLoading]);

  const confirmSignOut = useCallback(async () => {
    setIsLoading(true);

    const supabase = createClient();
    await supabase.auth.signOut();

    router.push("/login");
    router.refresh();
  }, [router]);

  const signOutDialog = (
    <SignOutDialog
      open={open}
      isLoading={isLoading}
      onConfirm={confirmSignOut}
      onCancel={cancelSignOut}
    />
  );

  return {
    requestSignOut,
    signOutDialog,
  };
}
