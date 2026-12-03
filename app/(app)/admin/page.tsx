import type { Metadata } from "next";

import { AdminView } from "@/components/admin/admin-view";
import { PageContainer } from "@/components/layout/page-container";
import { PageErrorState } from "@/components/layout/page-error-state";
import { fetchAdminMetrics } from "@/lib/admin/metrics";
import { requireAdmin } from "@/lib/auth/admin";
import { AuthError } from "@/lib/applications/auth";
import { getTranslations } from "@/lib/i18n";
import type { AdminMetrics } from "@/types/admin";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslations();
  return {
    title: t("pages.admin.title"),
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function AdminRoute() {
  const { t } = await getTranslations();

  let metrics: AdminMetrics | null = null;
  let loadError: unknown;

  try {
    const { supabase } = await requireAdmin();
    metrics = await fetchAdminMetrics(supabase);
  } catch (error) {
    loadError = error;
  }

  if (!metrics) {
    const isForbidden =
      loadError instanceof AuthError && loadError.status === 403;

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
              ? t("admin.errors.loadFailedDescription")
              : loadError instanceof Error
                ? loadError.message
                : t("admin.errors.loadFailedDescription")
          }
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <AdminView data={metrics} />
    </PageContainer>
  );
}
