"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Bell,
  Calendar,
  Clock,
  ExternalLink,
  ListChecks,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";
import { useState } from "react";

import { InterviewStageForm, ReminderForm } from "@/components/interviews/interview-stage-form";
import { InterviewStatusBadge } from "@/components/interviews/interview-status-badge";
import { Button } from "@/components/ui/button";
import {
  useInterviewStageMutations,
  usePendingInterviewStageIds,
} from "@/hooks/use-interview-stages";
import {
  formatDuration,
  formatInterviewers,
  formatScheduledAt,
} from "@/lib/interviews/format";
import { cn } from "@/lib/utils";
import { getInterviewFormatLabels } from "@/lib/i18n/labels/interviews";
import { useTranslations } from "@/hooks/use-translations";
import { getInterviewStageTypeLabel } from "@/types/interviews";
import type {
  InterviewStageStatus,
  InterviewStageWithReminders,
  UpcomingInterviewStage,
} from "@/types/interviews";
import { interviewPrepPath } from "@/lib/interview-prep/defaults";

type InterviewTimelineProps = {
  applicationId: string;
  stages: InterviewStageWithReminders[];
  editingStageId: string | null;
  onEditStage: (stageId: string | null) => void;
};

const QUICK_STATUS_ACTIONS: Array<{
  status: InterviewStageStatus;
  label: string;
}> = [
  { status: "scheduled", label: "Scheduled" },
  { status: "completed", label: "Completed" },
  { status: "passed", label: "Passed" },
  { status: "failed", label: "Failed" },
  { status: "cancelled", label: "Cancelled" },
];

export function InterviewTimeline({
  applicationId,
  stages,
  editingStageId,
  onEditStage,
}: InterviewTimelineProps) {
  const { t } = useTranslations();
  const formatLabels = getInterviewFormatLabels(t);
  const [reminderStageId, setReminderStageId] = useState<string | null>(null);
  const {
    updateStatusMutation,
    deleteStageMutation,
    reorderStagesMutation,
  } = useInterviewStageMutations(applicationId);
  const pendingStageIds = usePendingInterviewStageIds(applicationId);

  function updateStatus(stageId: string, status: InterviewStageStatus) {
    updateStatusMutation.mutate({ stageId, status });
  }

  function deleteStage(stageId: string) {
    if (!window.confirm("Delete this interview stage?")) {
      return;
    }

    deleteStageMutation.mutate(stageId, {
      onSuccess: () => {
        if (editingStageId === stageId) {
          onEditStage(null);
        }
      },
    });
  }

  function moveStage(stageId: string, direction: "up" | "down") {
    const index = stages.findIndex((stage) => stage.id === stageId);
    if (index === -1) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= stages.length) return;

    const reordered = [...stages];
    const [item] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, item);

    reorderStagesMutation.mutate(reordered.map((stage) => stage.id));
  }

  if (stages.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border/60 bg-muted/10 px-5 py-10 text-center">
        <Calendar className="mx-auto size-8 text-muted-foreground/70" />
        <p className="mt-3 text-sm font-medium text-foreground">
          No interview stages yet
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Add stages to track your full interview pipeline for this role.
        </p>
      </div>
    );
  }

  return (
    <ol className="relative space-y-0">
      {stages.map((stage, index) => {
        const isEditing = editingStageId === stage.id;
        const isBusy = pendingStageIds.has(stage.id);
        const isLast = index === stages.length - 1;
        const typeLabel = getInterviewStageTypeLabel(stage, t);

        return (
          <li key={stage.id} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast ? (
              <span
                aria-hidden
                className="absolute left-[0.6875rem] top-6 h-[calc(100%-0.5rem)] w-px bg-border"
              />
            ) : null}

            <div className="relative z-10 mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-muted-foreground">
              {index + 1}
            </div>

            <div className="min-w-0 flex-1">
              {isEditing ? (
                <InterviewStageForm
                  key={stage.id}
                  applicationId={applicationId}
                  stage={stage}
                  onSaved={() => onEditStage(null)}
                  onCancel={() => onEditStage(null)}
                />
              ) : (
                <article className="rounded-xl border border-border/60 bg-card p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {stage.name}
                        </h3>
                        <InterviewStatusBadge status={stage.status} />
                      </div>
                      <p className="text-xs text-muted-foreground">{typeLabel}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Move stage up"
                        disabled={index === 0 || isBusy}
                        onClick={() => moveStage(stage.id, "up")}
                      >
                        <ArrowUp className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Move stage down"
                        disabled={isLast || isBusy}
                        onClick={() => moveStage(stage.id, "down")}
                      >
                        <ArrowDown className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Edit stage"
                        disabled={isBusy}
                        onClick={() => onEditStage(stage.id)}
                      >
                        <Pencil className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Delete stage"
                        disabled={isBusy}
                        onClick={() => deleteStage(stage.id)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>

                  <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <div>
                        <dt className="text-xs text-muted-foreground">Scheduled</dt>
                        <dd className="mt-0.5 text-foreground">
                          {formatScheduledAt(stage.scheduledAt, stage.timezone)}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <div>
                        <dt className="text-xs text-muted-foreground">Duration</dt>
                        <dd className="mt-0.5 text-foreground">
                          {formatDuration(stage.durationMinutes)}
                        </dd>
                      </div>
                    </div>

                    {stage.interviewFormat ? (
                      <div>
                        <dt className="text-xs text-muted-foreground">Format</dt>
                        <dd className="mt-0.5 text-foreground">
                          {formatLabels[stage.interviewFormat]}
                        </dd>
                      </div>
                    ) : null}

                    <div className="flex items-start gap-2">
                      <Users className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <div>
                        <dt className="text-xs text-muted-foreground">Interviewers</dt>
                        <dd className="mt-0.5 text-foreground">
                          {formatInterviewers(stage.interviewers)}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  {stage.meetingLink ? (
                    <p className="mt-3 text-sm">
                      <a
                        href={stage.meetingLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        Join meeting
                        <ExternalLink className="size-3.5" />
                      </a>
                    </p>
                  ) : null}

                  {stage.preparationNotes ? (
                    <div className="mt-4">
                      <h4 className="text-xs font-medium text-muted-foreground">
                        Preparation notes
                      </h4>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">
                        {stage.preparationNotes}
                      </p>
                    </div>
                  ) : null}

                  {stage.postInterviewNotes ? (
                    <div className="mt-4">
                      <h4 className="text-xs font-medium text-muted-foreground">
                        After interview notes
                      </h4>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">
                        {stage.postInterviewNotes}
                      </p>
                    </div>
                  ) : null}

                  {(stage.result || stage.nextStep) && (
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {stage.result ? (
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground">
                            Result
                          </h4>
                          <p className="mt-1 text-sm text-foreground">{stage.result}</p>
                        </div>
                      ) : null}
                      {stage.nextStep ? (
                        <div>
                          <h4 className="text-xs font-medium text-muted-foreground">
                            Next step
                          </h4>
                          <p className="mt-1 text-sm text-foreground">{stage.nextStep}</p>
                        </div>
                      ) : null}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="default"
                      size="sm"
                      nativeButton={false}
                      render={
                        <Link
                          href={interviewPrepPath(applicationId, stage.id)}
                        />
                      }
                    >
                      <ListChecks className="size-3.5" />
                      Prepare
                    </Button>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {QUICK_STATUS_ACTIONS.map((action) => (
                      <Button
                        key={action.status}
                        type="button"
                        size="sm"
                        variant={stage.status === action.status ? "default" : "outline"}
                        disabled={isBusy || stage.status === action.status}
                        onClick={() => updateStatus(stage.id, action.status)}
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>

                  {stage.reminders.length > 0 ? (
                    <div className="mt-4 space-y-2">
                      <h4 className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                        <Bell className="size-3.5" />
                        Reminders
                      </h4>
                      <ul className="space-y-1.5">
                        {stage.reminders.map((reminder) => (
                          <li
                            key={reminder.id}
                            className="rounded-lg bg-muted/40 px-3 py-2 text-sm"
                          >
                            <p className="font-medium text-foreground">
                              {formatScheduledAt(reminder.remindAt, stage.timezone)}
                            </p>
                            {reminder.message ? (
                              <p className="mt-0.5 text-muted-foreground">
                                {reminder.message}
                              </p>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {reminderStageId === stage.id ? (
                    <ReminderForm
                      applicationId={applicationId}
                      stageId={stage.id}
                      onSaved={() => setReminderStageId(null)}
                      onCancel={() => setReminderStageId(null)}
                    />
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setReminderStageId(stage.id)}
                    >
                      <Bell className="size-3.5" />
                      Schedule reminder
                    </Button>
                  )}
                </article>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function UpcomingInterviewCard({
  stage,
  compact = false,
  applicationId,
}: {
  stage: (InterviewStageWithReminders | UpcomingInterviewStage) & {
    application?: { id: string; position: string; companyName: string };
  };
  compact?: boolean;
  applicationId?: string;
}) {
  const { t } = useTranslations();
  const typeLabel = getInterviewStageTypeLabel(stage, t);
  const scheduledLabel = formatScheduledAt(stage.scheduledAt, stage.timezone);
  const application =
    "application" in stage && stage.application
      ? stage.application
      : undefined;
  const resolvedApplicationId = applicationId ?? application?.id;
  const prepHref =
    resolvedApplicationId != null
      ? interviewPrepPath(resolvedApplicationId, stage.id)
      : null;

  return (
    <article
      className={cn(
        "rounded-xl border border-border/60 bg-card",
        compact ? "p-3" : "p-4 sm:p-5",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">{typeLabel}</p>
          <h3 className="mt-0.5 text-lg font-semibold text-foreground">
            {stage.name}
          </h3>
          {application ? (
            <p className="mt-1 text-sm text-muted-foreground">
              {application.position} · {application.companyName}
            </p>
          ) : null}
        </div>
        <InterviewStatusBadge status={stage.status} />
      </div>

      <p className="mt-3 text-sm font-medium text-foreground">{scheduledLabel}</p>

      {stage.meetingLink ? (
        <Link
          href={stage.meetingLink}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Join meeting
          <ExternalLink className="size-3.5" />
        </Link>
      ) : null}

      {prepHref ? (
        <Link
          href={prepHref}
          className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
        >
          Prepare for interview
        </Link>
      ) : resolvedApplicationId ? (
        <Link
          href={`/applications/${resolvedApplicationId}`}
          className="mt-2 inline-block text-sm font-medium text-primary hover:underline"
        >
          View application
        </Link>
      ) : null}
    </article>
  );
}
