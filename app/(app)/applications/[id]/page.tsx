import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { ApplicationStatusBadge } from "@/components/applications/application-status-badge";
import { FollowUpTemplatesTrigger } from "@/components/applications/follow-up-templates-sheet";
import { InterviewPipeline } from "@/components/interviews/interview-pipeline";
import { UpcomingInterviewCard } from "@/components/interviews/interview-timeline";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { getUserProfile } from "@/lib/auth/user-profile";
import { fetchUserApplicationById } from "@/lib/applications/db";
import { pickFollowUpStage } from "@/lib/applications/follow-up-templates";
import { fetchInterviewStagesByApplicationId } from "@/lib/interviews/db";
import { getNextUpcomingStage } from "@/lib/interviews/format";
import { formatAppliedDate } from "@/lib/applications/search";
import { formatSalaryRange } from "@/lib/format/currency";
import {
  getEmploymentTypeLabels,
  getWorkplaceTypeLabels,
} from "@/lib/i18n/labels/applications";
import { getTranslations } from "@/lib/i18n";
import { createClient } from "@/utils/supabase/server";

type ApplicationDetailPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ApplicationDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { title: "Application" };
  }

  const application = await fetchUserApplicationById(supabase, user.id, id);

  return {
    title: application
      ? `${application.position} · ${application.company.name}`
      : "Application",
  };
}

export default async function ApplicationDetailPage({
  params,
}: ApplicationDetailPageProps) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    notFound();
  }

  const [application, interviewStages] = await Promise.all([
    fetchUserApplicationById(supabase, user.id, id),
    fetchInterviewStagesByApplicationId(supabase, user.id, id).catch(() => []),
  ]);

  if (!application) {
    notFound();
  }

  const { t } = await getTranslations();
  const workplaceLabels = getWorkplaceTypeLabels(t);
  const employmentLabels = getEmploymentTypeLabels(t);
  const noneLabel = t("common.none");
  const nextInterview = getNextUpcomingStage(interviewStages);
  const profile = getUserProfile(user);
  const followUpFields = pickFollowUpStage(interviewStages);

  return (
    <PageContainer className="space-y-6">
      <PageHeader
        showOnMobile
        title={application.position}
        description={application.company.name}
        action={
          <>
            <FollowUpTemplatesTrigger
              source={{
                position: application.position,
                company: application.company.name,
                userName: profile?.name ?? "User",
                recruiterName: followUpFields.recruiterName,
                interviewDate: followUpFields.interviewDate,
                interviewTimezone: followUpFields.interviewTimezone,
              }}
            />
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/applications" />}
            >
              Back to list
            </Button>
            <Button
              nativeButton={false}
              render={<Link href={`/applications/${application.id}/edit`} />}
            >
              Edit
            </Button>
          </>
        }
      />

      <div className="rounded-xl border border-border/60 bg-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <ApplicationStatusBadge status={application.currentStatus} />
          {application.priority ? (
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">
              Priority {application.priority}
            </span>
          ) : null}
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">Location</dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {application.location ?? noneLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Workplace</dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {application.workplaceType
                ? workplaceLabels[application.workplaceType]
                : noneLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Employment</dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {application.employmentType
                ? employmentLabels[application.employmentType]
                : noneLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Source</dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {application.source ?? noneLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              {t("applications.form.cv")}
            </dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {application.cv ? (
                <Link
                  href={`/cv/${application.cv.id}`}
                  className="font-medium text-primary hover:underline"
                >
                  {application.cv.title}
                </Link>
              ) : (
                noneLabel
              )}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Applied</dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {formatAppliedDate(application.appliedDate)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Salary</dt>
            <dd className="mt-1 text-sm break-words text-foreground">
              {formatSalaryRange(
                application.salaryMinimum,
                application.salaryMaximum,
                application.salaryCurrency,
              )}
            </dd>
          </div>
        </dl>

        {application.jobUrl ? (
          <p className="mt-6 text-sm">
            <a
              href={application.jobUrl}
              target="_blank"
              rel="noreferrer"
              className="break-all font-medium text-primary hover:underline"
            >
              View job posting
            </a>
          </p>
        ) : null}

        {application.jobDescription ? (
          <div className="mt-6">
            <h2 className="text-sm font-medium text-foreground">Job description</h2>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
              {application.jobDescription}
            </p>
          </div>
        ) : null}

        {application.notes ? (
          <div className="mt-6">
            <h2 className="text-sm font-medium text-foreground">Notes</h2>
            <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
              {application.notes}
            </p>
          </div>
        ) : null}
      </div>

      {nextInterview ? (
        <div className="space-y-2">
          <h2 className="text-sm font-medium text-foreground">Next interview</h2>
          <UpcomingInterviewCard
            stage={nextInterview}
            applicationId={application.id}
          />
        </div>
      ) : null}

      <InterviewPipeline
        applicationId={application.id}
        initialStages={interviewStages}
      />
    </PageContainer>
  );
}
