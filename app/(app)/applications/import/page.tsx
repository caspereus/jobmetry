import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ApplicationsBulkPageContent } from "@/components/applications/applications-bulk-page-content";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { fetchUserCompanies } from "@/lib/companies/db";
import { getTranslations } from "@/lib/i18n";
import { createClient } from "@/utils/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getTranslations();
  return {
    title: t("applications.bulkAdd.pageTitle"),
  };
}

export default async function ApplicationsImportPage() {
  const { t } = await getTranslations();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const companies = await fetchUserCompanies(supabase, user.id);
  const companySuggestions = companies.map((company) => company.name);

  return (
    <PageContainer>
      <div className="mx-auto w-full max-w-5xl space-y-6">
        <PageHeader
          showOnMobile
          title={t("applications.bulkAdd.pageTitle")}
          description={t("applications.bulkAdd.pageDescription")}
          action={
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/applications/new" />}
            >
              {t("applications.import.singleAdd")}
            </Button>
          }
        />

        <ApplicationsBulkPageContent companySuggestions={companySuggestions} />
      </div>
    </PageContainer>
  );
}
