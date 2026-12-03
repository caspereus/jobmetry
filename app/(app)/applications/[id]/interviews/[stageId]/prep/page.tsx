import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { InterviewPrepView } from "@/components/interview-prep/interview-prep-view";
import { PageContainer } from "@/components/layout/page-container";
import { fetchInterviewPrepPageData } from "@/lib/interview-prep/db";
import { getTranslations } from "@/lib/i18n";
import { createClient } from "@/utils/supabase/server";

type InterviewPrepPageProps = {
  params: Promise<{ id: string; stageId: string }>;
};

export async function generateMetadata({
  params,
}: InterviewPrepPageProps): Promise<Metadata> {
  const { id, stageId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { title: "Interview prep" };
  }

  const { t } = await getTranslations();
  const data = await fetchInterviewPrepPageData(
    supabase,
    user.id,
    id,
    stageId,
    t,
  ).catch(() => null);

  return {
    title: data
      ? `Prep · ${data.stage.name} · ${data.application.company.name}`
      : "Interview prep",
  };
}

export default async function InterviewPrepPage({
  params,
}: InterviewPrepPageProps) {
  const { id, stageId } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const { t } = await getTranslations();
  const data = await fetchInterviewPrepPageData(
    supabase,
    user.id,
    id,
    stageId,
    t,
  );

  if (!data) {
    notFound();
  }

  return (
    <PageContainer className="space-y-6">
      <InterviewPrepView initialData={data} />
    </PageContainer>
  );
}
