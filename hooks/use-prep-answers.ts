"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@/components/providers/toast-provider";
import { useTranslations } from "@/hooks/use-translations";
import type {
  CreateAnswerBankItemInput,
  UpdateAnswerBankItemInput,
} from "@/lib/prep/schemas";
import {
  createAnswerBankItem,
  deleteAnswerBankItem,
  fetchAnswerBankItems,
  updateAnswerBankItem,
} from "@/lib/query/prep-api";
import { queryKeys } from "@/lib/query/keys";
import {
  toastMutationError,
  toastMutationSuccess,
} from "@/lib/toast/mutation-feedback";
import type { AnswerBankItem } from "@/types/prep";

export function useAnswerBankItems(initialItems: AnswerBankItem[] = []) {
  return useQuery({
    queryKey: queryKeys.prep.answers,
    queryFn: fetchAnswerBankItems,
    initialData: initialItems,
    placeholderData: initialItems,
  });
}

export function useAnswerBankMutations() {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { t } = useTranslations();

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.prep.answers });

  const createMutation = useMutation({
    mutationKey: [...queryKeys.prep.answers, "create"],
    mutationFn: (input: CreateAnswerBankItemInput) =>
      createAnswerBankItem(input),
    onSuccess: () => {
      invalidate();
      toastMutationSuccess(
        toast,
        t("prep.toast.created"),
        t("prep.toast.createdDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(toast, error, t("prep.toast.genericError"));
    },
  });

  const updateMutation = useMutation({
    mutationKey: [...queryKeys.prep.answers, "update"],
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: UpdateAnswerBankItemInput;
    }) => updateAnswerBankItem(id, input),
    onSuccess: () => {
      invalidate();
      toastMutationSuccess(
        toast,
        t("prep.toast.updated"),
        t("prep.toast.updatedDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(toast, error, t("prep.toast.genericError"));
    },
  });

  const deleteMutation = useMutation({
    mutationKey: [...queryKeys.prep.answers, "delete"],
    mutationFn: (id: string) => deleteAnswerBankItem(id),
    onSuccess: () => {
      invalidate();
      toastMutationSuccess(toast, t("prep.toast.deleted"));
    },
    onError: (error) => {
      toastMutationError(toast, error, t("prep.toast.genericError"));
    },
  });

  return { createMutation, updateMutation, deleteMutation };
}
