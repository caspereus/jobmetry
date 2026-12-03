"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

import { ApplicationsBulkActions } from "@/components/applications/applications-bulk-actions";
import { ApplicationsEmptyState } from "@/components/applications/applications-empty-state";
import { ApplicationsFilterBar } from "@/components/applications/applications-filter-bar";
import { ApplicationsKanban } from "@/components/applications/applications-kanban";
import { ApplicationsPagination } from "@/components/applications/applications-pagination";
import { ApplicationsTable } from "@/components/applications/applications-table";
import { QuickAddApplicationForm } from "@/components/applications/quick-add-application-form";
import { SearchInput } from "@/components/applications/search-input";
import {
  ViewToggle,
  storeApplicationsView,
  useApplicationsViewMode,
} from "@/components/applications/view-toggle";
import { PageHeader } from "@/components/layout/page-header";
import { PageEmptyState } from "@/components/layout/page-empty-state";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useTranslations } from "@/hooks/use-translations";
import { getPageMetaForRoute } from "@/lib/navigation";
import { useApplicationStatusUpdates } from "@/hooks/use-application-status-updates";
import {
  resolveStatusForColumnMove,
  type KanbanColumnId,
} from "@/lib/applications/kanban";
import {
  buildApplicationTableRows,
  collectUniqueSources,
  filterApplicationRows,
  paginateApplicationRows,
  sortApplicationRows,
} from "@/lib/applications/search";
import {
  DEFAULT_TABLE_PARAMS,
  parseApplicationTableParams,
  serializeApplicationTableParams,
  type ApplicationTableParams,
} from "@/lib/applications/table-params";
import { replaceUrlSearchParams } from "@/lib/navigation/url-state";
import type { JobApplicationWithCompany } from "@/types/applications";

type ApplicationsBrowserProps = {
  applications: JobApplicationWithCompany[];
};

export function ApplicationsBrowser({ applications }: ApplicationsBrowserProps) {
  const pathname = usePathname();
  const { t } = useTranslations();
  const searchParams = useSearchParams();

  const [params, setParams] = useState<ApplicationTableParams>(() =>
    parseApplicationTableParams(searchParams),
  );

  useEffect(() => {
    const handlePopState = () => {
      setParams(
        parseApplicationTableParams(
          new URLSearchParams(window.location.search),
        ),
      );
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const {
    applications: liveApplications,
    pendingIds,
    updateStatus,
    archiveApplications,
    deleteApplications,
    createApplication,
    isCreating,
    isBulkProcessing,
  } = useApplicationStatusUpdates({ initialApplications: applications });

  const rows = useMemo(
    () => buildApplicationTableRows(liveApplications),
    [liveApplications],
  );

  const sourceOptions = useMemo(() => collectUniqueSources(rows), [rows]);

  const filteredRows = useMemo(
    () =>
      filterApplicationRows(rows, {
        q: params.q,
        status: params.status,
        source: params.source,
        workplace: params.workplace,
        priority: params.priority,
      }),
    [rows, params],
  );

  const sortedRows = useMemo(
    () => sortApplicationRows(filteredRows, params.sort, params.dir),
    [filteredRows, params.sort, params.dir],
  );

  const pagination = useMemo(
    () => paginateApplicationRows(sortedRows, params.page),
    [sortedRows, params.page],
  );

  const viewMode = useApplicationsViewMode();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showArchiveDialog, setShowArchiveDialog] = useState<
    null | "selected" | "all"
  >(null);

  const archivableCount = useMemo(
    () =>
      liveApplications.filter(
        (application) => application.currentStatus !== "archived",
      ).length,
    [liveApplications],
  );

  const companySuggestions = useMemo(() => {
    const names = new Set<string>();
    for (const application of liveApplications) {
      names.add(application.company.name);
    }
    return [...names].sort((a, b) => a.localeCompare(b));
  }, [liveApplications]);

  const updateParams = useCallback(
    (patch: Partial<ApplicationTableParams>) => {
      setParams((current) => {
        const next = { ...current, ...patch };
        replaceUrlSearchParams(
          pathname,
          serializeApplicationTableParams(next),
        );
        return next;
      });
    },
    [pathname],
  );

  const handleResetFilters = () => {
    setParams(DEFAULT_TABLE_PARAMS);
    replaceUrlSearchParams(
      pathname,
      serializeApplicationTableParams(DEFAULT_TABLE_PARAMS),
    );
  };

  const handleViewChange = (nextView: typeof viewMode) => {
    storeApplicationsView(nextView);
  };

  const handleSortChange = (field: ApplicationTableParams["sort"]) => {
    const nextDirection =
      params.sort === field && params.dir === "desc" ? "asc" : "desc";
    updateParams({ sort: field, dir: nextDirection, page: 1 });
  };

  const handleToggleRow = (id: string) => {
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleKanbanStatusChange = async (
    applicationId: string,
    targetColumnId: KanbanColumnId,
  ) => {
    const application = liveApplications.find((item) => item.id === applicationId);
    if (!application) {
      return;
    }

    const nextStatus = resolveStatusForColumnMove(
      application.currentStatus,
      targetColumnId,
    );

    await updateStatus(applicationId, nextStatus);
  };

  const handleBulkArchive = () => {
    if (selectedIds.size === 0) {
      return;
    }

    setShowArchiveDialog("selected");
  };

  const handleArchiveAll = () => {
    if (archivableCount === 0) {
      return;
    }

    setShowArchiveDialog("all");
  };

  const confirmArchive = async () => {
    if (showArchiveDialog === null) {
      return;
    }

    const succeeded =
      showArchiveDialog === "all"
        ? await archiveApplications({ all: true })
        : await archiveApplications({ ids: [...selectedIds] });

    if (succeeded) {
      setSelectedIds(new Set());
      setShowArchiveDialog(null);
    }
  };

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) {
      return;
    }

    setShowDeleteDialog(true);
  };

  const confirmBulkDelete = async () => {
    const ids = [...selectedIds];
    const succeeded = await deleteApplications(ids, { silent: true });

    if (succeeded) {
      setSelectedIds(new Set());
      setShowDeleteDialog(false);
    }
  };

  const visibleRows = viewMode === "table" ? pagination.rows : sortedRows;

  const meta = getPageMetaForRoute(t, "/applications");

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={meta.title}
        action={
          liveApplications.length === 0 ? undefined : (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/applications/import" />}
                aria-label={t("applications.import.importCsvAria")}
              >
                {t("applications.import.importCsv")}
              </Button>
              <Button
                onClick={() => setIsQuickAddOpen((current) => !current)}
                aria-label={meta.primaryAction.ariaLabel}
                aria-expanded={isQuickAddOpen}
              >
                {meta.primaryAction.label}
              </Button>
            </div>
          )
        }
      />

      {isQuickAddOpen ? (
        <QuickAddApplicationForm
          companySuggestions={companySuggestions}
          isSubmitting={isCreating}
          onCreate={createApplication}
          onSaved={() => setIsQuickAddOpen(false)}
          onCancel={() => setIsQuickAddOpen(false)}
        />
      ) : null}

      <div className="space-y-2.5">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <SearchInput
            value={params.q}
            onChange={(value) => updateParams({ q: value, page: 1 })}
            placeholder="Search company or position…"
            ariaLabel="Search applications"
            className="min-w-0 max-w-xl flex-1"
            size="sm"
          />

          <div className="flex items-center justify-between gap-2 lg:justify-end">
            {liveApplications.length > 0 ? (
              <Button
                variant="outline"
                size="sm"
                className="lg:hidden"
                nativeButton={false}
                render={<Link href="/applications/import" />}
                aria-label={t("applications.import.importCsvAria")}
              >
                {t("applications.import.importCsv")}
              </Button>
            ) : null}
            <ViewToggle value={viewMode} onChange={handleViewChange} />
          </div>
        </div>

        <ApplicationsFilterBar
          params={params}
          sourceOptions={sourceOptions}
          onChange={updateParams}
          onReset={handleResetFilters}
        />

        {filteredRows.length === 0 ? (
          applications.length === 0 ? (
            <PageEmptyState
              title={meta.emptyState.title}
              description={meta.emptyState.description}
              action={
                <Button
                  onClick={() => setIsQuickAddOpen(true)}
                  aria-label={meta.primaryAction.ariaLabel}
                >
                  Add your first application
                </Button>
              }
            />
          ) : (
            <ApplicationsEmptyState onReset={handleResetFilters} />
          )
        ) : (
          <>
            {viewMode === "table" ? (
              <>
                {filteredRows.length !== rows.length ? (
                  <p className="text-xs text-muted-foreground sm:text-sm">
                    {`${filteredRows.length} of ${rows.length} applications match your filters`}
                  </p>
                ) : null}
                <ApplicationsBulkActions
                  selectedCount={selectedIds.size}
                  archivableCount={archivableCount}
                  isProcessing={isBulkProcessing}
                  onArchive={handleBulkArchive}
                  onArchiveAll={handleArchiveAll}
                  onDelete={handleBulkDelete}
                  onClearSelection={() => setSelectedIds(new Set())}
                />
                <ApplicationsPagination
                  currentPage={pagination.currentPage}
                  totalPages={pagination.totalPages}
                  totalCount={pagination.totalCount}
                  pageSize={pagination.pageSize}
                  onPageChange={(page) => updateParams({ page })}
                />
                <ApplicationsTable
                  rows={pagination.rows}
                  selectedIds={selectedIds}
                  sort={params.sort}
                  direction={params.dir}
                  onToggleRow={handleToggleRow}
                  onSelectionChange={setSelectedIds}
                  onSortChange={handleSortChange}
                />
                <ApplicationsPagination
                  currentPage={pagination.currentPage}
                  totalPages={pagination.totalPages}
                  totalCount={pagination.totalCount}
                  pageSize={pagination.pageSize}
                  onPageChange={(page) => updateParams({ page })}
                />
              </>
            ) : (
              <>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  {`Showing ${visibleRows.length} of ${rows.length} applications`}
                </p>
                <ApplicationsBulkActions
                  selectedCount={0}
                  archivableCount={archivableCount}
                  isProcessing={isBulkProcessing}
                  onArchive={handleBulkArchive}
                  onArchiveAll={handleArchiveAll}
                  onDelete={handleBulkDelete}
                  onClearSelection={() => setSelectedIds(new Set())}
                />
              </>
            )}

            {viewMode === "kanban" ? (
              <ApplicationsKanban
                rows={sortedRows}
                pendingIds={pendingIds}
                onStatusChange={handleKanbanStatusChange}
              />
            ) : null}
          </>
        )}
      </div>

      <ConfirmDialog
        open={showArchiveDialog !== null}
        title={
          showArchiveDialog === "all"
            ? t("applications.archiveAllConfirmTitle", {
                count: archivableCount,
              })
            : t("applications.archiveConfirmTitle", {
                count: selectedIds.size,
              })
        }
        description={
          showArchiveDialog === "all"
            ? t("applications.archiveAllConfirmDescription")
            : t("applications.archiveConfirmDescription")
        }
        confirmLabel={
          showArchiveDialog === "all"
            ? t("applications.archiveAll")
            : t("applications.archive")
        }
        cancelLabel={t("common.cancel")}
        isLoading={isBulkProcessing}
        onConfirm={confirmArchive}
        onCancel={() => setShowArchiveDialog(null)}
      />

      <ConfirmDialog
        open={showDeleteDialog}
        title={t("applications.deleteConfirmTitle", { count: selectedIds.size })}
        description={t("applications.deleteConfirmDescription")}
        confirmLabel={t("applications.delete")}
        cancelLabel={t("common.cancel")}
        variant="destructive"
        isLoading={isBulkProcessing}
        onConfirm={confirmBulkDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  );
}
