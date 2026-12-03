"use client";

import { AdminSkeleton } from "@/components/admin/admin-skeleton";
import { AdminView } from "@/components/admin/admin-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { useAdminMetrics } from "@/hooks/use-admin-metrics";
import { useTranslations } from "@/hooks/use-translations";

export function AdminPage() {
  const { t } = useTranslations();
  const { data, isPending, isError, error } = useAdminMetrics();

  if (isPending && !data) {
    return (
      <PageContainer>
        <AdminSkeleton />
      </PageContainer>
    );
  }

  if (isError || !data) {
    const isForbidden =
      error instanceof Error && /forbidden/i.test(error.message);

    return (
      <PageContainer>
        <PageErrorState
          title={
            isForbidden
              ? t("admin.errors.forbidden")
              : t("admin.errors.loadFailed")
          }
          description={
            isForbidden
              ? t("admin.errors.forbidden")
              : error instanceof Error
                ? error.message
                : t("admin.errors.loadFailedDescription")
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <AdminView data={data} />
    </PageContainer>
  );
}
