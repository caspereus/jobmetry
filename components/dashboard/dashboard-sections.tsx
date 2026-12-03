"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Clock,
  Ghost,
  MessageCircle,
} from "lucide-react";

import {
  DashboardListItem,
  DashboardPanel,
  DashboardPanelEmpty,
  DashboardPanelLink,
} from "@/components/dashboard/dashboard-panels";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { formatRelativeTime } from "@/lib/dashboard/dates";
import { interviewPrepPath } from "@/lib/interview-prep/defaults";
import { formatScheduledAt } from "@/lib/interviews/format";
import { cn } from "@/lib/utils";
import type {
  DashboardActivityItem,
  DashboardInsight,
  DashboardOverdueFollowUp,
} from "@/types/dashboard";
import type { UpcomingInterviewStage } from "@/types/interviews";

const INSIGHT_ACCENT: Record<DashboardInsight["type"], string> = {
  no_response: "border-amber-500/40",
  needs_followup: "border-warning/40",
  interview_prep: "border-accent/40",
  stale: "border-border",
};

const INSIGHT_ICONS: Record<
  DashboardInsight["type"],
  typeof AlertTriangle
> = {
  no_response: MessageCircle,
  needs_followup: AlertTriangle,
  interview_prep: ClipboardList,
  stale: Ghost,
};

type DashboardNextInterviewProps = {
  interview: UpcomingInterviewStage | null;
};

export function DashboardNextInterview({ interview }: DashboardNextInterviewProps) {
  const { t } = useTranslations();

  if (!interview) {
    return (
      <DashboardPanel
        title={t("dashboard.panels.nextInterview")}
        variant="emphasis"
        headingLevel="h2"
      >
        <div className="flex min-h-28 flex-col justify-between gap-4">
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {t("dashboard.panels.nextInterviewEmptyDescription")}
          </p>
          <div>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/applications" />}
            >
              {t("dashboard.overview.viewApplications")}
            </Button>
          </div>
        </div>
      </DashboardPanel>
    );
  }

  const prepHref = interviewPrepPath(interview.application.id, interview.id);
  const when = interview.scheduledAt
    ? formatScheduledAt(interview.scheduledAt, interview.timezone)
    : t("dashboard.panels.unscheduled");

  return (
    <DashboardPanel
      title={t("dashboard.panels.nextInterview")}
      variant="emphasis"
      headingLevel="h2"
      action={
        <DashboardPanelLink href="/calendar">
          {t("dashboard.panels.viewCalendar")}
        </DashboardPanelLink>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground">
            {interview.application.companyName}
          </p>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">
            {interview.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {interview.application.position}
          </p>
        </div>

        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          <Clock className="size-3.5 text-muted-foreground" aria-hidden />
          {when}
        </p>

        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href={prepHref} />}
          >
            {t("dashboard.panels.prepare")}
          </Button>
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={
              <Link href={`/applications/${interview.application.id}`} />
            }
          >
            {t("dashboard.panels.viewApplication")}
          </Button>
        </div>
      </div>
    </DashboardPanel>
  );
}

type DashboardAttentionProps = {
  overdue: DashboardOverdueFollowUp[];
  insights: DashboardInsight[];
};

export function DashboardAttention({ overdue, insights }: DashboardAttentionProps) {
  const { t } = useTranslations();
  const hasItems = overdue.length > 0 || insights.length > 0;

  const insightLabels: Record<DashboardInsight["type"], string> = {
    no_response: t("dashboard.insights.noResponse"),
    needs_followup: t("dashboard.insights.needsFollowup"),
    interview_prep: t("dashboard.insights.interviewPrep"),
    stale: t("dashboard.insights.stale"),
  };

  return (
    <DashboardPanel
      title={t("dashboard.panels.needsAttention")}
      variant={overdue.length > 0 ? "alert" : "default"}
      headingLevel="h2"
    >
      {!hasItems ? (
        <DashboardPanelEmpty message={t("dashboard.panels.allClear")} />
      ) : (
        <ul className="divide-y divide-border/50">
          {overdue.map((item) => (
            <li key={item.id}>
              <DashboardListItem
                href={item.href}
                title={`${item.stageName} · ${item.companyName}`}
                description={
                  item.message ??
                  t("dashboard.panels.followUpFor", {
                    position: item.position,
                  })
                }
                meta={formatRelativeTime(item.remindAt)}
              />
            </li>
          ))}
          {insights.map((insight) => {
            const Icon = INSIGHT_ICONS[insight.type];

            return (
              <li key={insight.id}>
                <Link
                  href={insight.href}
                  className={cn(
                    "group flex gap-3 border-l-2 py-3 pl-3 pr-1 transition hover:bg-muted/20",
                    INSIGHT_ACCENT[insight.type],
                  )}
                >
                  <Icon
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-xs font-medium text-muted-foreground">
                      {insightLabels[insight.type]}
                    </span>
                    <p className="mt-0.5 truncate text-sm font-medium text-foreground">
                      {insight.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {insight.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 size-3.5 shrink-0 text-muted-foreground/0 transition group-hover:text-muted-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </DashboardPanel>
  );
}

type DashboardUpcomingInterviewsProps = {
  interviews: UpcomingInterviewStage[];
};

export function DashboardUpcomingInterviews({
  interviews,
}: DashboardUpcomingInterviewsProps) {
  const { t } = useTranslations();
  const remaining = interviews.slice(1);

  return (
    <DashboardPanel
      title={t("dashboard.panels.upcomingInterviews")}
      action={
        <DashboardPanelLink href="/calendar">
          {t("dashboard.panels.viewCalendar")}
        </DashboardPanelLink>
      }
      headingLevel="h2"
    >
      {remaining.length === 0 ? (
        <DashboardPanelEmpty
          message={
            interviews.length === 0
              ? t("dashboard.panels.noInterviews")
              : t("dashboard.panels.noMoreInterviews")
          }
          icon={CalendarDays}
        />
      ) : (
        <ul className="divide-y divide-border/50">
          {remaining.map((interview) => (
            <li key={interview.id}>
              <DashboardListItem
                href={`/applications/${interview.application.id}`}
                title={`${interview.name} · ${interview.application.companyName}`}
                description={interview.application.position}
                meta={
                  interview.scheduledAt
                    ? new Intl.DateTimeFormat(undefined, {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      }).format(new Date(interview.scheduledAt))
                    : undefined
                }
              />
            </li>
          ))}
        </ul>
      )}
    </DashboardPanel>
  );
}

type DashboardRecentActivityProps = {
  items: DashboardActivityItem[];
};

export function DashboardRecentActivity({ items }: DashboardRecentActivityProps) {
  const { t } = useTranslations();

  return (
    <DashboardPanel
      title={t("dashboard.panels.recentActivity")}
      action={
        <DashboardPanelLink href="/applications">
          {t("dashboard.panels.allApplications")}
        </DashboardPanelLink>
      }
      headingLevel="h2"
    >
      {items.length === 0 ? (
        <DashboardPanelEmpty message={t("dashboard.panels.noActivity")} />
      ) : (
        <ul className="divide-y divide-border/50">
          {items.map((item) => (
            <li key={item.id}>
              <DashboardListItem
                href={item.href}
                title={item.title}
                description={item.description}
                meta={new Intl.DateTimeFormat(undefined, {
                  month: "short",
                  day: "numeric",
                }).format(new Date(item.timestamp))}
              />
            </li>
          ))}
        </ul>
      )}
    </DashboardPanel>
  );
}
