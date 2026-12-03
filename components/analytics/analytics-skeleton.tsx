import { cn } from "@/lib/utils";

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted/70", className)}
      aria-hidden
    />
  );
}

export function AnalyticsSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="hidden items-center justify-between gap-4 lg:flex">
        <SkeletonBlock className="h-8 w-36" />
        <SkeletonBlock className="h-9 w-36 rounded-lg" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <SkeletonBlock className="h-4 w-64" />
          <SkeletonBlock className="h-3 w-40" />
        </div>
        <SkeletonBlock className="h-9 w-40 rounded-lg" />
      </div>

      <div className="space-y-4">
        <SkeletonBlock className="h-28 rounded-2xl sm:h-32" />
        <SkeletonBlock className="h-24 rounded-2xl" />
        <SkeletonBlock className="h-20 rounded-2xl" />
      </div>

      <SkeletonBlock className="h-28 rounded-2xl" />

      <div className="grid gap-4 xl:grid-cols-2">
        <SkeletonBlock className="h-72 rounded-2xl" />
        <SkeletonBlock className="h-72 rounded-2xl" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <SkeletonBlock className="h-64 rounded-2xl" />
        <SkeletonBlock className="h-64 rounded-2xl" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <SkeletonBlock className="h-64 rounded-2xl" />
        <SkeletonBlock className="h-64 rounded-2xl" />
      </div>

      <SkeletonBlock className="h-72 rounded-2xl" />
    </div>
  );
}
