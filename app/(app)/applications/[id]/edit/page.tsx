import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ApplicationForm } from "@/components/applications/application-form";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { fetchUserApplicationById } from "@/lib/applications/db";
import { fetchUserCompanies } from "@/lib/companies/db";
import { fetchUserCvs } from "@/lib/cv/db";
import { createClient } from "@/utils/supabase/server";

type EditApplicationPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: EditApplicationPageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { title: "Edit Application" };
  }

  const application = await fetchUserApplicationById(supabase, user.id, id);

  return {
    title: application
      ? `Edit ${application.position} · ${application.company.name}`
      : "Edit Application",
  };
}

export default async function EditApplicationPage({
  params,
}: EditApplicationPageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const [application, companies, cvs] = await Promise.all([
    fetchUserApplicationById(supabase, user.id, id),
    fetchUserCompanies(supabase, user.id),
    fetchUserCvs(supabase, user.id),
  ]);

  if (!application) {
    notFound();
  }

  return (
    <PageContainer>
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <PageHeader
          showOnMobile
          title="Edit application"
          description={`${application.position} at ${application.company.name}`}
          action={
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href={`/applications/${application.id}`} />}
            >
              Back to application
            </Button>
          }
        />

        <ApplicationForm
          mode="edit"
          companies={companies}
          cvs={cvs.map((cv) => ({ id: cv.id, title: cv.title }))}
          application={application}
        />
      </div>
    </PageContainer>
  );
}
