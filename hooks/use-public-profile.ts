"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@/components/providers/toast-provider";
import { useTranslations } from "@/hooks/use-translations";
import type { UpsertPublicProfileInput } from "@/lib/profile/schemas";
import { queryKeys } from "@/lib/query/keys";
import {
  fetchOwnerProfile,
  saveOwnerProfile,
} from "@/lib/query/profile-api";
import {
  toastMutationError,
  toastMutationSuccess,
} from "@/lib/toast/mutation-feedback";
import type { OwnerPublicProfile } from "@/types/profile";

export function useOwnerPublicProfile(initialProfile?: OwnerPublicProfile | null) {
  return useQuery({
    queryKey: queryKeys.publicProfile.owner,
    queryFn: fetchOwnerProfile,
    ...(initialProfile !== undefined
      ? { initialData: initialProfile, placeholderData: initialProfile }
      : {}),
  });
}

export function usePublicProfileMutations() {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { t } = useTranslations();

  const saveMutation = useMutation({
    mutationKey: [...queryKeys.publicProfile.owner, "save"],
    mutationFn: (input: UpsertPublicProfileInput) => saveOwnerProfile(input),
    onSuccess: ({ profile }) => {
      queryClient.setQueryData(queryKeys.publicProfile.owner, profile);
      toastMutationSuccess(
        toast,
        t("settings.publicProfile.toast.saved"),
        profile.isPublished
          ? t("settings.publicProfile.toast.savedPublished")
          : t("settings.publicProfile.toast.savedDraft"),
      );
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("settings.publicProfile.toast.saveError"),
      );
    },
  });

  return { saveMutation };
}
