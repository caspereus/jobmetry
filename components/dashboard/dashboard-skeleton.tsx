import { PageContainer } from "@/components/layout/page-container";
import { PageLoadingState } from "@/components/layout/page-loading-state";
import { cn } from "@/lib/utils";

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted/70", className)}
      aria-hidden
    />
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="hidden flex-col gap-4 sm:flex-row sm:items-start sm:justify-between lg:flex">
        <div className="space-y-1.5">
          <SkeletonBlock className="h-8 w-40" />
          <SkeletonBlock className="h-4 w-72" />
        </div>
        <SkeletonBlock className="h-9 w-36 rounded-lg" />
      </div>

      <SkeletonBlock className="h-24 rounded-2xl sm:h-28" />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <SkeletonBlock className="h-56 rounded-2xl" />
        <SkeletonBlock className="h-56 rounded-2xl" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <SkeletonBlock className="h-64 rounded-2xl" />
        <SkeletonBlock className="h-64 rounded-2xl" />
        <SkeletonBlock className="h-64 rounded-2xl" />
      </div>

      <SkeletonBlock className="h-56 rounded-2xl" />
    </div>
  );
}

export function DashboardLoadingState() {
  return (
    <PageContainer>
      <PageLoadingState label="Loading dashboard" />
    </PageContainer>
  );
}
