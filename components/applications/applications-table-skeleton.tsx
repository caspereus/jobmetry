"use client";

import { PageHeader } from "@/components/layout/page-header";
import { useTranslations } from "@/hooks/use-translations";
import { getPageMetaForRoute } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted/70", className)}
      aria-hidden
    />
  );
}

export function ApplicationsTableSkeleton() {
  const { t } = useTranslations();
  const meta = getPageMetaForRoute(t, "/applications");

  return (
    <div className="flex w-full flex-col gap-4">
      <PageHeader
        title={meta.title}
        action={<SkeletonBlock className="h-7 w-28 rounded-lg" />}
      />

      <div className="w-full space-y-2.5">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <SkeletonBlock className="h-9 w-full max-w-xl flex-1 rounded-lg" />
          <SkeletonBlock className="h-9 w-40 shrink-0 rounded-lg" />
        </div>

        <div className="space-y-2.5">
          <SkeletonBlock className="h-9 w-full rounded-lg sm:hidden" />
          <div className="hidden gap-2 sm:flex sm:flex-wrap">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonBlock
                key={index}
                className="h-9 w-36 rounded-lg"
              />
            ))}
          </div>
        </div>

        <SkeletonBlock className="h-4 w-56" />

        <div className="w-full overflow-hidden rounded-xl border border-border/60 bg-card">
          <div className="hidden lg:block">
            <div className="border-b border-border/60 bg-muted/30 px-3 py-2">
              <SkeletonBlock className="h-4 w-full" />
            </div>
            <div className="divide-y divide-border/40">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="flex gap-3 px-3 py-3">
                  <SkeletonBlock className="size-4 shrink-0 rounded" />
                  <SkeletonBlock className="h-4 flex-1" />
                  <SkeletonBlock className="h-4 w-[12%]" />
                  <SkeletonBlock className="h-4 w-[14%]" />
                  <SkeletonBlock className="h-4 w-[10%]" />
                  <SkeletonBlock className="h-4 w-[10%]" />
                  <SkeletonBlock className="h-4 w-[9%]" />
                  <SkeletonBlock className="h-4 w-[9%]" />
                  <SkeletonBlock className="h-4 w-[7%]" />
                  <SkeletonBlock className="h-4 w-[10%]" />
                  <SkeletonBlock className="h-4 w-[10%]" />
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border/40 lg:hidden">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="space-y-2 px-3.5 py-3">
                <SkeletonBlock className="h-4 w-2/3" />
                <SkeletonBlock className="h-3 w-1/2" />
                <SkeletonBlock className="h-3 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
