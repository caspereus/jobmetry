"use client";

import Link from "next/link";

import { ApplicationsBulkAddForm } from "@/components/applications/applications-bulk-add-form";
import { ApplicationsCsvImportForm } from "@/components/applications/applications-csv-import-form";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";

type ApplicationsBulkPageContentProps = {
  companySuggestions: string[];
};

export function ApplicationsBulkPageContent({
  companySuggestions,
}: ApplicationsBulkPageContentProps) {
  const { t } = useTranslations();

  return (
    <div className="space-y-6">
      <ApplicationsBulkAddForm companySuggestions={companySuggestions} />
      <ApplicationsCsvImportForm />

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/applications" />}
        >
          {t("applications.import.backToApplications")}
        </Button>
      </div>
    </div>
  );
}
