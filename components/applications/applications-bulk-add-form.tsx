"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/motion/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/providers/toast-provider";
import { createApplicationSchema, type CreateApplicationInput } from "@/lib/applications/schemas";
import { fieldClassName, selectClassName } from "@/lib/forms/styles";
import { getApplicationStatusLabels } from "@/lib/i18n/labels/applications";
import { importApplications } from "@/lib/query/applications-api";
import { redirectAfterToast } from "@/lib/toast/redirect";
import { useTranslations } from "@/hooks/use-translations";
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
} from "@/types/applications";

type BulkRow = {
  id: string;
  companyName: string;
  position: string;
  currentStatus: ApplicationStatus;
  appliedDate: string;
  jobUrl: string;
};

type BulkRowErrors = Partial<
  Record<"companyName" | "position" | "appliedDate" | "jobUrl", string>
>;

type ApplicationsBulkAddFormProps = {
  companySuggestions: string[];
};

const INITIAL_ROW_COUNT = 3;

function createEmptyRow(): BulkRow {
  return {
    id: crypto.randomUUID(),
    companyName: "",
    position: "",
    currentStatus: "applied",
    appliedDate: "",
    jobUrl: "",
  };
}

function createInitialRows() {
  return Array.from({ length: INITIAL_ROW_COUNT }, () => createEmptyRow());
}

function isRowEmpty(row: BulkRow) {
  return (
    row.companyName.trim().length === 0 &&
    row.position.trim().length === 0 &&
    row.appliedDate.trim().length === 0 &&
    row.jobUrl.trim().length === 0
  );
}

export function ApplicationsBulkAddForm({
  companySuggestions,
}: ApplicationsBulkAddFormProps) {
  const router = useRouter();
  const toast = useToast();
  const datalistId = useId();
  const { t } = useTranslations();
  const statusLabels = getApplicationStatusLabels(t);
  const [rows, setRows] = useState<BulkRow[]>(createInitialRows);
  const [rowErrors, setRowErrors] = useState<Record<string, BulkRowErrors>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filledRowCount = useMemo(
    () => rows.filter((row) => !isRowEmpty(row)).length,
    [rows],
  );

  function updateRow<K extends keyof BulkRow>(
    id: string,
    key: K,
    value: BulkRow[K],
  ) {
    setRowErrors((current) => {
      const next = { ...current };
      if (next[id]) {
        const fieldKey = key as keyof BulkRowErrors;
        if (fieldKey in next[id]) {
          const { [fieldKey]: removed, ...rest } = next[id];
          void removed;
          next[id] = rest;
        }
      }
      return next;
    });
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, [key]: value } : row)),
    );
  }

  function addRow() {
    setRows((current) => [...current, createEmptyRow()]);
  }

  function removeRow(id: string) {
    setRows((current) => {
      if (current.length === 1) {
        return [createEmptyRow()];
      }
      return current.filter((row) => row.id !== id);
    });
    setRowErrors((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }

  function validateRows() {
    const nextErrors: Record<string, BulkRowErrors> = {};
    const validInputs: CreateApplicationInput[] = [];

    for (const row of rows) {
      if (isRowEmpty(row)) {
        continue;
      }

      const payload = {
        companyName: row.companyName.trim(),
        position: row.position.trim(),
        currentStatus: row.currentStatus,
        appliedDate: row.appliedDate || null,
        jobUrl: row.jobUrl.trim() || null,
      };

      const parsed = createApplicationSchema.safeParse(payload);
      if (!parsed.success) {
        const errors: BulkRowErrors = {};
        for (const issue of parsed.error.issues) {
          const field = issue.path[0];
          if (
            field === "companyName" ||
            field === "position" ||
            field === "appliedDate" ||
            field === "jobUrl"
          ) {
            errors[field] = issue.message;
          }
        }
        nextErrors[row.id] = errors;
        continue;
      }

      validInputs.push(parsed.data);
    }

    return { validInputs, nextErrors };
  }

  async function handleSubmit() {
    const { validInputs, nextErrors } = validateRows();
    setRowErrors(nextErrors);

    if (validInputs.length === 0) {
      toast.error(t("applications.bulkAdd.noRows"));
      return;
    }

    if (Object.keys(nextErrors).length > 0) {
      toast.error(t("applications.bulkAdd.fixErrors"));
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await importApplications(validInputs);

      if (result.importedCount > 0 && result.failedCount === 0) {
        redirectAfterToast(toast, router, {
          title: t("applications.toast.bulkAdded"),
          description: t("applications.toast.bulkAddedDescription"),
          href: "/applications",
        });
        return;
      }

      if (result.importedCount > 0) {
        toast.error(
          t("applications.import.failedCount", { count: result.failedCount }),
        );
        return;
      }

      toast.error(t("applications.import.importFailed"));
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : t("applications.import.importFailed"),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="space-y-4 rounded-xl border border-border/60 bg-muted/20 p-4 sm:p-5">
      <div className="space-y-1">
        <h2 className="text-sm font-medium">{t("applications.bulkAdd.title")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("applications.bulkAdd.description")}
        </p>
      </div>

      <div className="space-y-3">
        {rows.map((row, index) => {
          const errors = rowErrors[row.id] ?? {};

          return (
            <div
              key={row.id}
              className="grid gap-3 rounded-lg border border-border/50 bg-background/60 p-3 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_auto] sm:items-end"
            >
              <div className="space-y-1.5">
                <Label htmlFor={`bulk-company-${row.id}`} className="text-xs">
                  {t("applications.quickAdd.company")}
                </Label>
                <Input
                  id={`bulk-company-${row.id}`}
                  list={companySuggestions.length > 0 ? datalistId : undefined}
                  className={fieldClassName}
                  value={row.companyName}
                  onChange={(event) =>
                    updateRow(row.id, "companyName", event.target.value)
                  }
                  placeholder="Acme Inc."
                  disabled={isSubmitting}
                  aria-invalid={!!errors.companyName}
                />
                {errors.companyName ? (
                  <p className="text-xs text-destructive">{errors.companyName}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`bulk-position-${row.id}`} className="text-xs">
                  {t("applications.quickAdd.role")}
                </Label>
                <Input
                  id={`bulk-position-${row.id}`}
                  className={fieldClassName}
                  value={row.position}
                  onChange={(event) =>
                    updateRow(row.id, "position", event.target.value)
                  }
                  placeholder="Account Manager"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.position}
                />
                {errors.position ? (
                  <p className="text-xs text-destructive">{errors.position}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`bulk-status-${row.id}`} className="text-xs">
                  {t("applications.quickAdd.status")}
                </Label>
                <Select
                  triggerId={`bulk-status-${row.id}`}
                  value={row.currentStatus}
                  onValueChange={(value) =>
                    updateRow(row.id, "currentStatus", value as ApplicationStatus)
                  }
                  disabled={isSubmitting}
                >
                  <SelectTrigger className={selectClassName}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {APPLICATION_STATUSES.filter(
                      (status) => status !== "archived",
                    ).map((status) => (
                      <SelectItem key={status} value={status}>
                        {statusLabels[status]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`bulk-applied-${row.id}`} className="text-xs">
                  {t("applications.quickAdd.appliedDate")}
                </Label>
                <Input
                  id={`bulk-applied-${row.id}`}
                  type="date"
                  className={fieldClassName}
                  value={row.appliedDate}
                  onChange={(event) =>
                    updateRow(row.id, "appliedDate", event.target.value)
                  }
                  disabled={isSubmitting}
                  aria-invalid={!!errors.appliedDate}
                />
                {errors.appliedDate ? (
                  <p className="text-xs text-destructive">{errors.appliedDate}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor={`bulk-url-${row.id}`} className="text-xs">
                  {t("applications.quickAdd.jobUrl")}
                </Label>
                <Input
                  id={`bulk-url-${row.id}`}
                  type="url"
                  className={fieldClassName}
                  value={row.jobUrl}
                  onChange={(event) =>
                    updateRow(row.id, "jobUrl", event.target.value)
                  }
                  placeholder="https://..."
                  disabled={isSubmitting}
                  aria-invalid={!!errors.jobUrl}
                />
                {errors.jobUrl ? (
                  <p className="text-xs text-destructive">{errors.jobUrl}</p>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-2 sm:flex-col sm:items-stretch">
                <span className="text-xs text-muted-foreground sm:sr-only">
                  {t("applications.bulkAdd.rowLabel", { number: index + 1 })}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeRow(row.id)}
                  disabled={isSubmitting}
                  aria-label={t("applications.bulkAdd.removeRow", {
                    number: index + 1,
                  })}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {companySuggestions.length > 0 ? (
        <datalist id={datalistId}>
          {companySuggestions.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={addRow}
          disabled={isSubmitting}
        >
          <Plus className="size-4" />
          {t("applications.bulkAdd.addRow")}
        </Button>
        <Button
          type="button"
          onClick={handleSubmit}
          disabled={filledRowCount === 0 || isSubmitting}
          aria-busy={isSubmitting || undefined}
        >
          {isSubmitting
            ? t("applications.bulkAdd.saving")
            : t("applications.bulkAdd.submit", { count: filledRowCount })}
        </Button>
      </div>
    </section>
  );
}
