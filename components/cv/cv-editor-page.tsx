"use client";

import { FileText } from "lucide-react";

import { CvEditor } from "@/components/cv/cv-editor";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { PageEmptyState } from "@/components/layout/page-empty-state";
import { Button } from "@/components/ui/button";
import { useCv } from "@/hooks/use-cvs";
import { useTranslations } from "@/hooks/use-translations";
import Link from "next/link";

type CvEditorPageProps = {
  cvId: string;
};

function EditorSkeleton() {
  return (
    <div className="flex h-full min-h-full flex-col bg-[#f0f0f0]">
      <div className="h-14 border-b border-black/5 bg-[#f8f9fa]" />
      <div className="flex-1 px-3 py-8 sm:px-6 sm:py-10">
        <div className="mx-auto h-[70vh] max-w-[816px] animate-pulse bg-white shadow-sm" />
      </div>
    </div>
  );
}

export function CvEditorPage({ cvId }: CvEditorPageProps) {
  const { t } = useTranslations();
  const { data, isPending, isError, error } = useCv(cvId);

  if (isPending && !data) {
    return <EditorSkeleton />;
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

  if (!data) {
    return (
      <PageContainer>
        <PageEmptyState
          icon={FileText}
          title={t("cv.notFoundTitle")}
          description={t("cv.notFoundDescription")}
          action={
            <Button
              nativeButton={false}
              render={<Link href="/cv" />}
            >
              {t("cv.backToList")}
            </Button>
          }
        />
      </PageContainer>
    );
  }

  return <CvEditor initialCv={data} />;
}
