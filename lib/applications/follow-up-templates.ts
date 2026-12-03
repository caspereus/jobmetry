import { localeToIntl, type Locale } from "@/lib/i18n/config";
import type { InterviewStage } from "@/types/interviews";

export type FollowUpTemplateVars = {
  recruiterName: string;
  position: string;
  company: string;
  interviewDate: string;
  userName: string;
};

export type FollowUpTemplateSource = {
  position: string;
  company: string;
  userName: string;
  recruiterName: string | null;
  interviewDate: string | null;
  interviewTimezone: string | null;
};

type PlaceholderLabels = {
  recruiterName: string;
  interviewDate: string;
};

export function pickFollowUpStage(
  stages: Pick<
    InterviewStage,
    "scheduledAt" | "timezone" | "interviewers" | "status"
  >[],
): {
  recruiterName: string | null;
  interviewDate: string | null;
  interviewTimezone: string | null;
} {
  const now = Date.now();

  const upcoming = stages
    .filter(
      (stage) =>
        stage.scheduledAt &&
        ["scheduled", "pending"].includes(stage.status) &&
        new Date(stage.scheduledAt).getTime() >= now,
    )
    .sort(
      (a, b) =>
        new Date(a.scheduledAt!).getTime() - new Date(b.scheduledAt!).getTime(),
    );

  const withDate = [...stages]
    .filter((stage) => stage.scheduledAt)
    .sort(
      (a, b) =>
        new Date(b.scheduledAt!).getTime() - new Date(a.scheduledAt!).getTime(),
    );

  const withInterviewers = stages.find(
    (stage) => stage.interviewers.length > 0,
  );

  const stage = upcoming[0] ?? withDate[0] ?? withInterviewers ?? null;

  const recruiterName =
    stage?.interviewers[0] ??
    withInterviewers?.interviewers[0] ??
    null;

  return {
    recruiterName,
    interviewDate: stage?.scheduledAt ?? null,
    interviewTimezone: stage?.timezone ?? null,
  };
}

export function formatFollowUpInterviewDate(
  iso: string | null,
  timezone: string | null,
  locale: Locale,
): string | null {
  if (!iso) {
    return null;
  }

  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: timezone ?? undefined,
  };

  return new Intl.DateTimeFormat(localeToIntl(locale), options).format(
    new Date(iso),
  );
}

export function buildFollowUpTemplateVars(
  source: FollowUpTemplateSource,
  locale: Locale,
  placeholders: PlaceholderLabels,
): FollowUpTemplateVars {
  return {
    recruiterName: source.recruiterName?.trim() || placeholders.recruiterName,
    position: source.position,
    company: source.company,
    interviewDate:
      formatFollowUpInterviewDate(
        source.interviewDate,
        source.interviewTimezone,
        locale,
      ) ?? placeholders.interviewDate,
    userName: source.userName,
  };
}

export function fillFollowUpTemplate(
  template: string,
  vars: FollowUpTemplateVars,
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    if (key in vars) {
      return vars[key as keyof FollowUpTemplateVars];
    }
    return match;
  });
}
