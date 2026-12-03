"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

import { useToast } from "@/components/providers/toast-provider";
import { useTranslations } from "@/hooks/use-translations";
import type { UpdateInterviewPrepInput } from "@/lib/interview-prep/schemas";
import { updateInterviewPrep } from "@/lib/query/interview-prep-api";
import { queryKeys } from "@/lib/query/keys";
import { toastMutationError } from "@/lib/toast/mutation-feedback";
import type { InterviewPrepData } from "@/types/interview-prep";

type SavePrepOptions = {
  onError?: () => void;
  onSuccess?: (prepData: InterviewPrepData) => void;
};

export function useInterviewPrepMutations(
  applicationId: string,
  stageId: string,
) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const { t } = useTranslations();
  const queryKey = queryKeys.interviewPrep.detail(applicationId, stageId);
  const latestPrepRef = useRef<InterviewPrepData | null>(null);
  const prepErrorHandlerRef = useRef<(() => void) | null>(null);
  const prepSuccessHandlerRef = useRef<((prepData: InterviewPrepData) => void) | null>(
    null,
  );
  const prepDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (prepDebounceRef.current) {
        clearTimeout(prepDebounceRef.current);
      }
    };
  }, []);

  const saveMutation = useMutation({
    mutationKey: [...queryKey, "save"],
    mutationFn: (input: UpdateInterviewPrepInput) => {
      if (input.prepData !== undefined && latestPrepRef.current) {
        return updateInterviewPrep(applicationId, stageId, {
          prepData: latestPrepRef.current,
        });
      }

      return updateInterviewPrep(applicationId, stageId, input);
    },
    onSuccess: (data, variables) => {
      queryClient.setQueryData(queryKey, data);
      if (variables.prepData !== undefined) {
        prepSuccessHandlerRef.current?.(data.prepData);
      }
      prepErrorHandlerRef.current = null;
      prepSuccessHandlerRef.current = null;
    },
    onError: (error, variables) => {
      if (variables.prepData !== undefined) {
        prepErrorHandlerRef.current?.();
      }
      prepErrorHandlerRef.current = null;
      prepSuccessHandlerRef.current = null;
      toastMutationError(toast, error, t("interviewPrep.toast.genericError"));
    },
  });

  function savePrepData(prepData: InterviewPrepData, options?: SavePrepOptions) {
    latestPrepRef.current = prepData;
    if (options?.onError) {
      prepErrorHandlerRef.current = options.onError;
    }
    if (options?.onSuccess) {
      prepSuccessHandlerRef.current = options.onSuccess;
    }

    if (prepDebounceRef.current) {
      clearTimeout(prepDebounceRef.current);
    }

    prepDebounceRef.current = setTimeout(() => {
      const payload = latestPrepRef.current;
      if (!payload) {
        return;
      }

      saveMutation.mutate({ prepData: payload });
    }, 250);
  }

  function saveCompanyResearchNotes(companyResearchNotes: string | null) {
    saveMutation.mutate({ companyResearchNotes });
  }

  return {
    saveMutation,
    savePrepData,
    saveCompanyResearchNotes,
    isSaving: saveMutation.isPending,
  };
}
