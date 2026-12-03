"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { useToast } from "@/components/providers/toast-provider";
import { useTranslations } from "@/hooks/use-translations";
import type { CreateCvInput, UpdateCvInput } from "@/lib/cv/schemas";
import {
  createCv,
  deleteCv,
  disableCvShare,
  enableCvShare,
  fetchCv,
  fetchCvs,
  updateCv,
} from "@/lib/query/cv-api";
import { queryKeys } from "@/lib/query/keys";
import {
  toastMutationError,
  toastMutationSuccess,
} from "@/lib/toast/mutation-feedback";
import type { UserCv, UserCvSummary } from "@/types/cv";

export function useCvs(initialItems?: UserCvSummary[]) {
  return useQuery({
    queryKey: queryKeys.cvs.all,
    queryFn: fetchCvs,
    ...(initialItems !== undefined
      ? { initialData: initialItems, placeholderData: initialItems }
      : {}),
  });
}

export function useCv(id: string, initialData?: UserCv) {
  return useQuery({
    queryKey: queryKeys.cvs.detail(id),
    queryFn: () => fetchCv(id),
    initialData,
    enabled: Boolean(id),
  });
}

export function useCvMutations(cvId?: string) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { t } = useTranslations();
  const router = useRouter();

  const invalidateList = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.cvs.all });

  const createMutation = useMutation({
    mutationKey: [...queryKeys.cvs.all, "create"],
    mutationFn: (input: CreateCvInput = {}) => createCv(input),
    onSuccess: (item) => {
      invalidateList();
      toastMutationSuccess(
        toast,
        t("cv.toast.created"),
        t("cv.toast.createdDescription"),
      );
      router.push(`/cv/${item.id}`);
    },
    onError: (error) => {
      toastMutationError(toast, error, t("cv.toast.genericError"));
    },
  });

  const updateMutation = useMutation({
    mutationKey: cvId
      ? [...queryKeys.cvs.detail(cvId), "update"]
      : [...queryKeys.cvs.all, "update"],
    mutationFn: ({ id, input }: { id: string; input: UpdateCvInput }) =>
      updateCv(id, input),
    onSuccess: (item) => {
      queryClient.setQueryData(queryKeys.cvs.detail(item.id), item);
      invalidateList();
    },
    onError: (error) => {
      toastMutationError(toast, error, t("cv.toast.genericError"));
    },
  });

  const deleteMutation = useMutation({
    mutationKey: [...queryKeys.cvs.all, "delete"],
    mutationFn: (id: string) => deleteCv(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: queryKeys.cvs.detail(id) });
      invalidateList();
      toastMutationSuccess(toast, t("cv.toast.deleted"));
    },
    onError: (error) => {
      toastMutationError(toast, error, t("cv.toast.genericError"));
    },
  });

  const enableShareMutation = useMutation({
    mutationKey: cvId
      ? [...queryKeys.cvs.detail(cvId), "share", "enable"]
      : [...queryKeys.cvs.all, "share", "enable"],
    mutationFn: (id: string) => enableCvShare(id),
    onSuccess: ({ item }) => {
      queryClient.setQueryData(queryKeys.cvs.detail(item.id), item);
      queryClient.setQueryData(
        queryKeys.cvs.all,
        (current: UserCvSummary[] | undefined) =>
          current?.map((row) =>
            row.id === item.id
              ? { ...row, shareToken: item.shareToken }
              : row,
          ),
      );
      toastMutationSuccess(
        toast,
        t("cv.toast.shareEnabled"),
        t("cv.toast.shareEnabledDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(toast, error, t("cv.toast.genericError"));
    },
  });

  const disableShareMutation = useMutation({
    mutationKey: cvId
      ? [...queryKeys.cvs.detail(cvId), "share", "disable"]
      : [...queryKeys.cvs.all, "share", "disable"],
    mutationFn: (id: string) => disableCvShare(id),
    onSuccess: (item) => {
      queryClient.setQueryData(queryKeys.cvs.detail(item.id), item);
      queryClient.setQueryData(
        queryKeys.cvs.all,
        (current: UserCvSummary[] | undefined) =>
          current?.map((row) =>
            row.id === item.id
              ? { ...row, shareToken: item.shareToken }
              : row,
          ),
      );
      toastMutationSuccess(toast, t("cv.toast.shareDisabled"));
    },
    onError: (error) => {
      toastMutationError(toast, error, t("cv.toast.genericError"));
    },
  });

  return {
    createMutation,
    updateMutation,
    deleteMutation,
    enableShareMutation,
    disableShareMutation,
  };
}
