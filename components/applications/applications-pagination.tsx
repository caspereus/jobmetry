"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ApplicationsPaginationProps = {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  className?: string;
};

export function ApplicationsPagination({
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
  className,
}: ApplicationsPaginationProps) {
  if (totalCount === 0) {
    return null;
  }

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalCount);
  const hasMultiplePages = totalPages > 1;

  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 sm:flex-row sm:items-center",
        hasMultiplePages ? "sm:justify-between" : "sm:justify-end",
        className,
      )}
    >
      <p className="text-xs text-muted-foreground sm:text-sm">
        Showing {start} to {end} of {totalCount}
      </p>

      {hasMultiplePages ? (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-3.5" aria-hidden />
            Previous
          </Button>
          <span className="min-w-16 text-center text-xs tabular-nums text-muted-foreground sm:text-sm">
            {currentPage} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
          >
            Next
            <ChevronRight className="size-3.5" aria-hidden />
          </Button>
        </div>
      ) : null}
    </div>
  );
}
