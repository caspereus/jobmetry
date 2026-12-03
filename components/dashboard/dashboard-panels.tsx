import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircle, ArrowRight, ChevronRight } from "lucide-react";

import { PageEmptyState } from "@/components/layout/page-empty-state";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DashboardEmptyStateProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionAriaLabel: string;
};

export function DashboardEmptyState({
  title,
  description,
  actionLabel,
  actionAriaLabel,
}: DashboardEmptyStateProps) {
  return (
    <PageEmptyState
      title={title}
      description={description}
      action={
        <Button
          nativeButton={false}
          render={
            <Link href="/applications/new" aria-label={actionAriaLabel} />
          }
        >
          {actionLabel}
        </Button>
      }
    />
  );
}

type DashboardPanelVariant = "default" | "alert" | "emphasis";

type DashboardPanelProps = {
  title: string;
  action?: React.ReactNode;
  children: ReactNode;
  className?: string;
  variant?: DashboardPanelVariant;
  headingLevel?: "h2" | "h3";
};

export function DashboardPanel({
  title,
  action,
  children,
  className,
  variant = "default",
  headingLevel = "h2",
}: DashboardPanelProps) {
  const TitleTag = headingLevel;

  return (
    <section
      className={cn(
        "min-w-0 overflow-hidden rounded-2xl border bg-card p-4 sm:p-5",
        variant === "default" && "border-border/60",
        variant === "alert" && "border-warning/25 bg-warning/5",
        variant === "emphasis" &&
          "border-border/60 bg-gradient-to-br from-muted/40 via-card to-card",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <TitleTag className="min-w-0 flex-1 text-sm font-semibold tracking-tight text-foreground">
          {title}
        </TitleTag>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}

export function DashboardPanelLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition hover:text-foreground"
    >
      {children}
      <ArrowRight className="size-3" aria-hidden="true" />
    </Link>
  );
}

export function DashboardPanelEmpty({
  message,
  icon: Icon = AlertCircle,
}: {
  message: string;
  icon?: typeof AlertCircle;
}) {
  return (
    <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-dashed border-border/50 bg-muted/15 px-4 py-6 text-center">
      <div className="mb-2 flex size-8 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
        <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
    </div>
  );
}

export function DashboardListItem({
  href,
  title,
  description,
  meta,
}: {
  href: string;
  title: string;
  description: string;
  meta?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-3 rounded-xl px-2.5 py-2.5 transition hover:bg-muted/40 sm:px-3"
    >
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="flex max-w-[40%] shrink-0 items-center gap-2">
        {meta ? (
          <span className="truncate text-[0.6875rem] tabular-nums text-muted-foreground">
            {meta}
          </span>
        ) : null}
        <ChevronRight
          className="size-3.5 text-muted-foreground/0 transition group-hover:text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
