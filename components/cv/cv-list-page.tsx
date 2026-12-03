"use client";

import { CvListView } from "@/components/cv/cv-list-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useCvs } from "@/hooks/use-cvs";
import { useTranslations } from "@/hooks/use-translations";

function CvListSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-40 animate-pulse rounded-md bg-muted/70" />
        <div className="h-4 w-72 animate-pulse rounded-md bg-muted/70" />
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="space-y-2">
            <div className="aspect-[8.5/11] animate-pulse rounded-lg bg-muted/50" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted/60" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-muted/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CvListPage() {
  const { t } = useTranslations();
  const { data, isPending, isError, error } = useCvs();

  if (isPending && !data) {
    return (
      <PageContainer className="space-y-6">
        <CvListSkeleton />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer>
        <PageErrorState
          title={t("cv.loadErrorTitle")}
          description={
            error instanceof Error
              ? error.message
              : t("cv.loadErrorDescription")
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer className="space-y-6">
      <CvListView initialItems={data ?? []} />
    </PageContainer>
  );
}
