import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ApplicationForm } from "@/components/applications/application-form";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { fetchUserCompanies } from "@/lib/companies/db";
import { fetchUserCvs } from "@/lib/cv/db";
import { createClient } from "@/utils/supabase/server";

export const metadata: Metadata = {
  title: "New Application",
};

export default async function NewApplicationPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const [companies, cvs] = await Promise.all([
    fetchUserCompanies(supabase, user.id),
    fetchUserCvs(supabase, user.id),
  ]);

  return (
    <PageContainer>
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <PageHeader
          showOnMobile
          title="New application"
          action={
            <Button variant="outline" nativeButton={false} render={<Link href="/applications" />}>
              Cancel
            </Button>
          }
        />

        <ApplicationForm
          mode="create"
          companies={companies}
          cvs={cvs.map((cv) => ({ id: cv.id, title: cv.title }))}
        />
      </div>
    </PageContainer>
  );
}
