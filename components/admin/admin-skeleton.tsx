import { cn } from "@/lib/utils";

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted/70", className)}
      aria-hidden
    />
  );
}

export function AdminSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="hidden flex-col gap-4 sm:flex-row sm:items-start sm:justify-between lg:flex">
        <div className="space-y-1.5">
          <SkeletonBlock className="h-8 w-28" />
          <SkeletonBlock className="h-4 w-80" />
        </div>
      </div>

      <SkeletonBlock className="h-28 rounded-2xl sm:h-32" />
      <SkeletonBlock className="h-28 rounded-2xl sm:h-32" />
      <SkeletonBlock className="h-72 rounded-2xl" />
      <SkeletonBlock className="h-48 rounded-2xl" />
    </div>
  );
}
