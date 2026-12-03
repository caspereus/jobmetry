"use client";

import {
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useMemo } from "react";

import { useToast } from "@/components/providers/toast-provider";
import { useTranslations } from "@/hooks/use-translations";
import type {
  CreateInterviewReminderInput,
  CreateInterviewStageInput,
  UpdateInterviewStageInput,
} from "@/lib/interviews/schemas";
import {
  createInterviewReminder,
  createInterviewStage,
  deleteInterviewStage,
  fetchInterviewStages,
  reorderInterviewStages,
  updateInterviewStage,
  updateInterviewStageStatus,
} from "@/lib/query/interview-stages-api";
import {
  interviewStageMutations,
  queryKeys,
} from "@/lib/query/keys";
import {
  toastMutationError,
  toastMutationSuccess,
} from "@/lib/toast/mutation-feedback";
import type {
  InterviewStageStatus,
  InterviewStageWithReminders,
} from "@/types/interviews";

export function useInterviewStages(
  applicationId: string,
  initialStages?: InterviewStageWithReminders[],
) {
  return useQuery({
    queryKey: queryKeys.interviewStages.byApplication(applicationId),
    queryFn: () => fetchInterviewStages(applicationId),
    initialData: initialStages,
  });
}

export function useInterviewStageMutations(applicationId: string) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { t } = useTranslations();
  const keys = interviewStageMutations(applicationId);
  const queryKey = queryKeys.interviewStages.byApplication(applicationId);

  const invalidateStages = () =>
    queryClient.invalidateQueries({ queryKey });

  const updateStatusMutation = useMutation({
    mutationKey: keys.updateStatus,
    mutationFn: ({
      stageId,
      status,
    }: {
      stageId: string;
      status: InterviewStageStatus;
    }) => updateInterviewStageStatus(applicationId, stageId, status),
    onSuccess: () => {
      invalidateStages();
      toastMutationSuccess(toast, t("interviews.toast.statusUpdated"));
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("interviews.toast.genericError"),
      );
    },
  });

  const deleteStageMutation = useMutation({
    mutationKey: keys.delete,
    mutationFn: (stageId: string) =>
      deleteInterviewStage(applicationId, stageId),
    onSuccess: () => {
      invalidateStages();
      toastMutationSuccess(toast, t("interviews.toast.stageDeleted"));
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("interviews.toast.genericError"),
      );
    },
  });

  const reorderStagesMutation = useMutation({
    mutationKey: keys.reorder,
    mutationFn: (stageIds: string[]) =>
      reorderInterviewStages(applicationId, stageIds),
    onSuccess: () => {
      invalidateStages();
      toastMutationSuccess(toast, t("interviews.toast.stagesReordered"));
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("interviews.toast.genericError"),
      );
    },
  });

  const createStageMutation = useMutation({
    mutationKey: keys.create,
    mutationFn: (input: CreateInterviewStageInput) =>
      createInterviewStage(applicationId, input),
    onSuccess: () => {
      invalidateStages();
      toastMutationSuccess(
        toast,
        t("interviews.toast.stageCreated"),
        t("interviews.toast.stageCreatedDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("interviews.toast.genericError"),
      );
    },
  });

  const updateStageMutation = useMutation({
    mutationKey: keys.update,
    mutationFn: ({
      stageId,
      input,
    }: {
      stageId: string;
      input: UpdateInterviewStageInput;
    }) => updateInterviewStage(applicationId, stageId, input),
    onSuccess: () => {
      invalidateStages();
      toastMutationSuccess(
        toast,
        t("interviews.toast.stageUpdated"),
        t("interviews.toast.stageUpdatedDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("interviews.toast.genericError"),
      );
    },
  });

  const createReminderMutation = useMutation({
    mutationKey: keys.createReminder,
    mutationFn: ({
      stageId,
      input,
    }: {
      stageId: string;
      input: CreateInterviewReminderInput;
    }) => createInterviewReminder(applicationId, stageId, input),
    onSuccess: () => {
      invalidateStages();
      toastMutationSuccess(
        toast,
        t("interviews.toast.reminderCreated"),
        t("interviews.toast.reminderCreatedDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("interviews.toast.genericError"),
      );
    },
  });

  return {
    updateStatusMutation,
    deleteStageMutation,
    reorderStagesMutation,
    createStageMutation,
    updateStageMutation,
    createReminderMutation,
  };
}

export function usePendingInterviewStageIds(applicationId: string) {
  const pendingStageIds = useMutationState({
    filters: {
      mutationKey: queryKeys.interviewStages.byApplication(applicationId),
      status: "pending",
    },
    select: (mutation) => {
      const variables = mutation.state.variables as
        | { stageId?: string }
        | string
        | string[]
        | undefined;

      if (typeof variables === "string") {
        return variables;
      }

      if (Array.isArray(variables)) {
        return null;
      }

      return variables?.stageId ?? null;
    },
  });

  return useMemo(
    () => new Set(pendingStageIds.filter(Boolean) as string[]),
    [pendingStageIds],
  );
}
