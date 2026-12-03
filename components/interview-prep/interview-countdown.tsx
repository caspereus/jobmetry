"use client";

import { useEffect, useState } from "react";

import { useTranslations } from "@/hooks/use-translations";
import {
  formatCountdownLabel,
  getCountdownState,
} from "@/lib/interview-prep/countdown";
import { cn } from "@/lib/utils";

type InterviewCountdownBadgeProps = {
  scheduledAt: string | null;
  className?: string;
};

export function InterviewCountdownBadge({
  scheduledAt,
  className,
}: InterviewCountdownBadgeProps) {
  const { t } = useTranslations();
  const [now, setNow] = useState(() => Date.now());
  const countdown = getCountdownState(scheduledAt, now);

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const countdownLabel = formatCountdownLabel(countdown, {
    notScheduled: t("interviewPrep.notScheduled"),
    startingNow: t("interviewPrep.startingNow"),
    startingSoon: t("interviewPrep.startingSoon"),
    past: t("interviewPrep.past"),
    inMinutes: (minutes) =>
      minutes === 1 ? "In 1 minute" : `In ${minutes} minutes`,
    active: ({ days, hours, minutes, seconds }) => {
      const parts: string[] = [];
      if (days > 0) parts.push(`${days}d`);
      parts.push(`${hours}h`);
      parts.push(`${minutes}m`);
      parts.push(`${seconds}s`);
      return parts.join(" ");
    },
  });

  const isUrgent =
    countdown.kind === "now" ||
    countdown.kind === "soon" ||
    (countdown.kind === "active" &&
      countdown.days === 0 &&
      countdown.hours < 24);

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2 py-0.5 font-mono text-xs font-medium tabular-nums",
        isUrgent
          ? "bg-accent/10 text-accent"
          : "bg-muted text-muted-foreground",
        className,
      )}
    >
      {countdownLabel}
    </span>
  );
}
