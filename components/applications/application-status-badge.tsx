"use client";

import type { ApplicationStatus } from "@/types/applications";
import { getApplicationStatusLabels } from "@/lib/i18n/labels/applications";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

const statusTone: Partial<Record<ApplicationStatus, string>> = {
  wishlist: "bg-muted text-foreground",
  preparing: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  applied: "bg-primary/10 text-primary",
  screening: "bg-violet/10 text-violet",
  assessment: "bg-violet/10 text-violet",
  interviewing: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  waiting: "bg-muted text-muted-foreground",
  offer: "bg-success/10 text-success",
  accepted: "bg-success/10 text-success",
  rejected: "bg-destructive/10 text-destructive",
  ghosted: "bg-muted text-muted-foreground",
  withdrawn: "bg-muted text-muted-foreground",
  archived: "bg-muted text-muted-foreground",
};

type ApplicationStatusBadgeProps = {
  status: ApplicationStatus;
  className?: string;
};

export function ApplicationStatusBadge({
  status,
  className,
}: ApplicationStatusBadgeProps) {
  const { t } = useTranslations();
  const labels = getApplicationStatusLabels(t);

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
        statusTone[status] ?? "bg-muted text-foreground",
        className,
      )}
    >
      {labels[status]}
    </span>
  );
}
