"use client";

import { Archive, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type ApplicationsBulkActionsProps = {
  selectedCount: number;
  archivableCount: number;
  isProcessing: boolean;
  onArchive: () => void;
  onArchiveAll: () => void;
  onDelete: () => void;
  onClearSelection: () => void;
  className?: string;
};

export function ApplicationsBulkActions({
  selectedCount,
  archivableCount,
  isProcessing,
  onArchive,
  onArchiveAll,
  onDelete,
  onClearSelection,
  className,
}: ApplicationsBulkActionsProps) {
  const { t } = useTranslations();
  const hasSelection = selectedCount > 0;

  if (!hasSelection && archivableCount === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <p className="text-sm font-medium text-foreground">
        {hasSelection
          ? t("applications.selectedCount", { count: selectedCount })
          : t("applications.archivableCount", { count: archivableCount })}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {hasSelection ? (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={onArchive}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
              ) : (
                <Archive className="size-3.5" aria-hidden />
              )}
              {t("applications.archive")}
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={onDelete}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <Loader2 className="size-3.5 animate-spin" aria-hidden />
              ) : (
                <Trash2 className="size-3.5" aria-hidden />
              )}
              {t("applications.delete")}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearSelection}
              disabled={isProcessing}
            >
              {t("applications.clearSelection")}
            </Button>
          </>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={onArchiveAll}
            disabled={isProcessing}
            aria-label={t("applications.archiveAllAria", {
              count: archivableCount,
            })}
          >
            {isProcessing ? (
              <Loader2 className="size-3.5 animate-spin" aria-hidden />
            ) : (
              <Archive className="size-3.5" aria-hidden />
            )}
            {t("applications.archiveAll")}
          </Button>
        )}
      </div>
    </div>
  );
}
