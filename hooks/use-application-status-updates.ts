"use client";

import {
  useIsMutating,
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useCallback, useMemo } from "react";

import { useToast } from "@/components/providers/toast-provider";
import { useTranslations } from "@/hooks/use-translations";
import { updateApplicationStatus } from "@/lib/applications/update-status";
import {
  archiveApplications,
  createApplication,
  deleteApplication,
  fetchApplications,
} from "@/lib/query/applications-api";
import {
  applicationMutations,
  queryKeys,
} from "@/lib/query/keys";
import {
  toastMutationError,
  toastMutationSuccess,
} from "@/lib/toast/mutation-feedback";
import type { CreateApplicationInput } from "@/lib/applications/schemas";
import type { ApplicationStatus, JobApplicationWithCompany } from "@/types/applications";

type MutationToastOptions = {
  silent?: boolean;
};

type StatusUpdateVariables = {
  applicationId: string;
  nextStatus: ApplicationStatus;
  silent?: boolean;
};

type DeleteVariables = {
  applicationId: string;
  silent?: boolean;
};

type ArchiveVariables = {
  input: { all: true } | { ids: string[] };
  targetIds: string[];
};

type UseApplicationStatusUpdatesOptions = {
  initialApplications: JobApplicationWithCompany[];
};

type UseApplicationStatusUpdatesResult = {
  applications: JobApplicationWithCompany[];
  pendingIds: ReadonlySet<string>;
  updateStatus: (
    applicationId: string,
    nextStatus: ApplicationStatus,
    options?: MutationToastOptions,
  ) => Promise<boolean>;
  archiveApplications: (
    input: { all: true } | { ids: string[] },
  ) => Promise<boolean>;
  deleteApplications: (
    applicationIds: string[],
    options?: MutationToastOptions,
  ) => Promise<boolean>;
  createApplication: (
    input: CreateApplicationInput,
  ) => Promise<JobApplicationWithCompany>;
  isCreating: boolean;
  isBulkProcessing: boolean;
};

export function useApplicationStatusUpdates({
  initialApplications,
}: UseApplicationStatusUpdatesOptions): UseApplicationStatusUpdatesResult {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { t } = useTranslations();

  const { data: applications = initialApplications } = useQuery({
    queryKey: queryKeys.applications.all,
    queryFn: fetchApplications,
    initialData: initialApplications,
  });

  const invalidateDerivedAppViews = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.all });
    void queryClient.invalidateQueries({ queryKey: ["analytics"] });
    void queryClient.invalidateQueries({ queryKey: ["calendar"] });
  }, [queryClient]);

  const statusMutation = useMutation({
    mutationKey: applicationMutations.updateStatus,
    mutationFn: ({
      applicationId,
      nextStatus,
    }: StatusUpdateVariables) => updateApplicationStatus(applicationId, nextStatus),
    onMutate: async ({ applicationId, nextStatus }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.applications.all });

      const previousApplications =
        queryClient.getQueryData<JobApplicationWithCompany[]>(
          queryKeys.applications.all,
        );

      queryClient.setQueryData<JobApplicationWithCompany[]>(
        queryKeys.applications.all,
        (current) =>
          current?.map((application) =>
            application.id === applicationId
              ? { ...application, currentStatus: nextStatus }
              : application,
          ) ?? [],
      );

      return { previousApplications };
    },
    onError: (error, variables, context) => {
      if (context?.previousApplications) {
        queryClient.setQueryData(
          queryKeys.applications.all,
          context.previousApplications,
        );
      }

      if (!variables.silent) {
        toastMutationError(
          toast,
          error,
          t("applications.toast.genericError"),
        );
      }
    },
    onSuccess: (updatedApplication, variables) => {
      queryClient.setQueryData<JobApplicationWithCompany[]>(
        queryKeys.applications.all,
        (current) =>
          current?.map((application) =>
            application.id === updatedApplication.id
              ? updatedApplication
              : application,
          ) ?? [],
      );

      invalidateDerivedAppViews();

      if (!variables.silent) {
        toastMutationSuccess(
          toast,
          t("applications.toast.statusUpdated"),
          t("applications.toast.statusUpdatedDescription"),
        );
      }
    },
  });

  const createMutation = useMutation({
    mutationKey: applicationMutations.create,
    mutationFn: createApplication,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: queryKeys.applications.all });
    },
    onSuccess: (createdApplication) => {
      queryClient.setQueryData<JobApplicationWithCompany[]>(
        queryKeys.applications.all,
        (current) => [createdApplication, ...(current ?? [])],
      );

      invalidateDerivedAppViews();

      toastMutationSuccess(
        toast,
        t("applications.toast.created"),
        t("applications.toast.createdDescription"),
      );
    },
    onError: (error) => {
      toastMutationError(
        toast,
        error,
        t("applications.toast.genericError"),
      );
    },
  });

  const archiveMutation = useMutation({
    mutationKey: applicationMutations.archive,
    mutationFn: ({ input }: ArchiveVariables) => archiveApplications(input),
    onMutate: async ({ targetIds }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.applications.all });

      const previousApplications =
        queryClient.getQueryData<JobApplicationWithCompany[]>(
          queryKeys.applications.all,
        );
      const archivedAt = new Date().toISOString();
      const targetIdSet = new Set(targetIds);

      queryClient.setQueryData<JobApplicationWithCompany[]>(
        queryKeys.applications.all,
        (current) =>
          current?.map((application) =>
            targetIdSet.has(application.id) &&
            application.currentStatus !== "archived"
              ? {
                  ...application,
                  currentStatus: "archived",
                  archivedAt,
                }
              : application,
          ) ?? [],
      );

      return { previousApplications };
    },
    onError: (error, _variables, context) => {
      if (context?.previousApplications) {
        queryClient.setQueryData(
          queryKeys.applications.all,
          context.previousApplications,
        );
      }

      toastMutationError(
        toast,
        error,
        t("applications.toast.genericError"),
      );
    },
    onSuccess: (result) => {
      const archivedIdSet = new Set(result.archivedIds);
      const archivedAt = new Date().toISOString();

      queryClient.setQueryData<JobApplicationWithCompany[]>(
        queryKeys.applications.all,
        (current) =>
          current?.map((application) =>
            archivedIdSet.has(application.id)
              ? {
                  ...application,
                  currentStatus: "archived",
                  archivedAt,
                }
              : application,
          ) ?? [],
      );

      invalidateDerivedAppViews();
      toastMutationSuccess(toast, t("applications.toast.archived"));
    },
  });

  const deleteMutation = useMutation({
    mutationKey: applicationMutations.delete,
    mutationFn: ({ applicationId }: DeleteVariables) =>
      deleteApplication(applicationId),
    onMutate: async ({ applicationId }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.applications.all });

      const previousApplications =
        queryClient.getQueryData<JobApplicationWithCompany[]>(
          queryKeys.applications.all,
        );

      queryClient.setQueryData<JobApplicationWithCompany[]>(
        queryKeys.applications.all,
        (current) =>
          current?.filter((application) => application.id !== applicationId) ?? [],
      );

      return { previousApplications };
    },
    onError: (error, variables, context) => {
      if (context?.previousApplications) {
        queryClient.setQueryData(
          queryKeys.applications.all,
          context.previousApplications,
        );
      }

      if (!variables.silent) {
        toastMutationError(
          toast,
          error,
          t("applications.toast.genericError"),
        );
      }
    },
    onSuccess: (_data, variables) => {
      invalidateDerivedAppViews();

      if (!variables.silent) {
        toastMutationSuccess(toast, t("applications.toast.deleted"));
      }
    },
  });

  const pendingStatusIds = useMutationState({
    filters: {
      mutationKey: applicationMutations.updateStatus,
      status: "pending",
    },
    select: (mutation) =>
      (mutation.state.variables as { applicationId: string } | undefined)
        ?.applicationId,
  });

  const pendingIds = useMemo(
    () => new Set(pendingStatusIds.filter(Boolean) as string[]),
    [pendingStatusIds],
  );

  const pendingStatusMutations = useIsMutating({
    mutationKey: applicationMutations.updateStatus,
  });
  const pendingArchiveMutations = useIsMutating({
    mutationKey: applicationMutations.archive,
  });
  const pendingDeleteMutations = useIsMutating({
    mutationKey: applicationMutations.delete,
  });
  const isCreating = useIsMutating({ mutationKey: applicationMutations.create }) > 0;
  const isBulkProcessing =
    pendingStatusMutations > 0 ||
    pendingArchiveMutations > 0 ||
    pendingDeleteMutations > 0;

  const updateStatus = useCallback(
    async (
      applicationId: string,
      nextStatus: ApplicationStatus,
      options?: MutationToastOptions,
    ) => {
      const application = applications.find((item) => item.id === applicationId);

      if (!application || application.currentStatus === nextStatus) {
        return true;
      }

      const isSilent = options?.silent ?? false;

      try {
        await statusMutation.mutateAsync({
          applicationId,
          nextStatus,
          silent: isSilent,
        });
        return true;
      } catch {
        return false;
      }
    },
    [applications, statusMutation],
  );

  const archiveApplicationsBatch = useCallback(
    async (input: { all: true } | { ids: string[] }) => {
      const targetIds =
        "all" in input
          ? applications
              .filter((application) => application.currentStatus !== "archived")
              .map((application) => application.id)
          : input.ids.filter((id) => {
              const application = applications.find((item) => item.id === id);
              return application && application.currentStatus !== "archived";
            });

      if (targetIds.length === 0) {
        return true;
      }

      try {
        await archiveMutation.mutateAsync({ input, targetIds });
        return true;
      } catch {
        return false;
      }
    },
    [applications, archiveMutation],
  );

  const deleteApplications = useCallback(
    async (applicationIds: string[], options?: MutationToastOptions) => {
      const isSilent = options?.silent ?? false;

      try {
        await Promise.all(
          applicationIds.map((id) =>
            deleteMutation.mutateAsync({ applicationId: id, silent: isSilent }),
          ),
        );

        if (isSilent) {
          toastMutationSuccess(toast, t("applications.toast.deleted"));
        }

        return true;
      } catch {
        return false;
      }
    },
    [deleteMutation, t, toast],
  );

  const createApplicationRecord = useCallback(
    async (input: CreateApplicationInput) => createMutation.mutateAsync(input),
    [createMutation],
  );

  return {
    applications,
    pendingIds,
    updateStatus,
    isBulkProcessing,
    archiveApplications: archiveApplicationsBatch,
    deleteApplications,
    createApplication: createApplicationRecord,
    isCreating,
  };
}
