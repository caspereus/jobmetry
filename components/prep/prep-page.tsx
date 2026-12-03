"use client";

import { AnswerBankView } from "@/components/prep/answer-bank-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useAnswerBankItems } from "@/hooks/use-prep-answers";
import { useTranslations } from "@/hooks/use-translations";

function PrepPageSkeleton() {
  return (
    <div className="space-y-4" aria-hidden>
      <div className="space-y-2">
        <div className="h-8 w-44 animate-pulse rounded-md bg-muted/70" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-muted/70" />
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="h-4 w-32 animate-pulse rounded-md bg-muted/60" />
        <div className="h-9 w-48 animate-pulse rounded-full bg-muted/60" />
      </div>
      <div className="h-10 max-w-md animate-pulse rounded-md bg-muted/50" />
      <div className="space-y-3">
        <div className="h-24 animate-pulse rounded-xl bg-muted/50" />
        <div className="h-24 animate-pulse rounded-xl bg-muted/40" />
        <div className="h-24 animate-pulse rounded-xl bg-muted/30" />
      </div>
    </div>
  );
}

export function PrepPage() {
  const { t } = useTranslations();
  const { data, isPending, isError, error } = useAnswerBankItems();

  if (isPending && !data) {
    return (
      <PageContainer className="space-y-6">
        <PrepPageSkeleton />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer>
        <PageErrorState
          title={t("prep.loadErrorTitle")}
          description={
            error instanceof Error
              ? error.message
              : t("prep.loadErrorDescription")
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-6">
      <AnswerBankView initialItems={data ?? []} />
    </PageContainer>
  );
}
