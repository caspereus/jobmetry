"use client";

import type { InterviewStageStatus } from "@/types/interviews";
import { getInterviewStageStatusLabels } from "@/lib/i18n/labels/interviews";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

const statusTone: Record<InterviewStageStatus, string> = {
  pending: "bg-muted text-muted-foreground",
  scheduled: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  completed: "bg-violet/10 text-violet",
  passed: "bg-success/10 text-success",
  failed: "bg-destructive/10 text-destructive",
  cancelled: "bg-muted text-muted-foreground line-through",
};

type InterviewStatusBadgeProps = {
  status: InterviewStageStatus;
  className?: string;
};

export function InterviewStatusBadge({
  status,
  className,
}: InterviewStatusBadgeProps) {
  const { t } = useTranslations();
  const labels = getInterviewStageStatusLabels(t);

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
        statusTone[status],
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}
