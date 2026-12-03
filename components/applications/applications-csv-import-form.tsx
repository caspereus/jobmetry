"use client";

import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Download, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/providers/toast-provider";
import {
  CSV_FIELD_HINTS,
  CSV_TEMPLATE,
  parseApplicationsCsv,
  type ParsedCsvRow,
} from "@/lib/applications/csv";
import { importApplications } from "@/lib/query/applications-api";
import { redirectAfterToast } from "@/lib/toast/redirect";
import { useTranslations } from "@/hooks/use-translations";

function downloadTemplate() {
  const blob = new Blob([CSV_TEMPLATE], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "jobmetry-applications-template.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}

export function ApplicationsCsvImportForm() {
  const router = useRouter();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslations();
  const [fileName, setFileName] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [rows, setRows] = useState<ParsedCsvRow[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [importSummary, setImportSummary] = useState<{
    importedCount: number;
    failedCount: number;
  } | null>(null);

  const validRows = useMemo(
    () => rows.filter((row) => row.input != null),
    [rows],
  );
  const invalidRows = useMemo(
    () => rows.filter((row) => row.input == null),
    [rows],
  );

  async function handleFileChange(file: File | null) {
    setParseError(null);
    setImportSummary(null);
    setRows([]);

    if (!file) {
      setFileName(null);
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      toast.error(t("applications.import.invalidFileType"));
      setFileName(file.name);
      return;
    }

    const text = await file.text();
    const parsed = parseApplicationsCsv(text);

    if (parsed.error) {
      setParseError(parsed.error);
      setFileName(file.name);
      return;
    }

    setFileName(file.name);
    setRows(parsed.rows);
  }

  async function handleImport() {
    if (validRows.length === 0) {
      return;
    }

    setIsImporting(true);
    setImportSummary(null);

    try {
      const result = await importApplications(
        validRows.map((row) => row.input!),
      );

      setImportSummary({
        importedCount: result.importedCount,
        failedCount: result.failedCount,
      });

      if (result.importedCount > 0 && result.failedCount === 0) {
        redirectAfterToast(toast, router, {
          title: t("applications.toast.imported"),
          description: t("applications.toast.importedDescription"),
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
      setIsImporting(false);
    }
  }

  return (
    <section className="space-y-4 rounded-xl border border-border/60 bg-muted/20 p-4 sm:p-5">
      <div className="space-y-1">
        <h2 className="text-sm font-medium">{t("applications.import.howItWorksTitle")}</h2>
        <p className="text-sm text-muted-foreground">
          {t("applications.import.howItWorksDescription")}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" onClick={downloadTemplate}>
          <Download className="size-4" />
          {t("applications.import.downloadTemplate")}
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="applications-csv-file" className="text-xs">
          {t("applications.import.fileLabel")}
        </Label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            ref={fileInputRef}
            id="applications-csv-file"
            type="file"
            accept=".csv,text/csv"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              void handleFileChange(file);
            }}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="size-4" />
            {t("applications.import.chooseFile")}
          </Button>
          {fileName ? (
            <p className="text-sm text-muted-foreground">{fileName}</p>
          ) : null}
        </div>
      </div>

      <div className="rounded-lg border border-border/50 bg-background/60 p-3 text-xs text-muted-foreground">
        <p className="font-medium text-foreground">
          {t("applications.import.columnsTitle")}
        </p>
        <p className="mt-1">
          {t("applications.import.requiredColumns", {
            columns: CSV_FIELD_HINTS.required.join(", "),
          })}
        </p>
        <p className="mt-1">{t("applications.import.optionalColumns")}</p>
      </div>

      {parseError ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {parseError}
        </p>
      ) : null}

      {importSummary ? (
        <div className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-sm">
          <p>
            {t("applications.import.importedCount", {
              count: importSummary.importedCount,
            })}
          </p>
          {importSummary.failedCount > 0 ? (
            <p className="text-destructive">
              {t("applications.import.failedCount", {
                count: importSummary.failedCount,
              })}
            </p>
          ) : null}
        </div>
      ) : null}

      {rows.length > 0 ? (
        <div className="space-y-3">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-medium">
                {t("applications.import.previewTitle")}
              </h3>
              <p className="text-sm text-muted-foreground">
                {t("applications.import.previewDescription", {
                  total: rows.length,
                  valid: validRows.length,
                  invalid: invalidRows.length,
                })}
              </p>
            </div>
            <Button
              type="button"
              onClick={handleImport}
              disabled={validRows.length === 0 || isImporting}
            >
              {isImporting
                ? t("applications.import.importing")
                : t("applications.import.importValid", {
                    count: validRows.length,
                  })}
            </Button>
          </div>

          <div className="min-w-0 overflow-x-auto rounded-xl border border-border/60">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-muted/30 text-xs font-medium text-muted-foreground">
                <tr>
                  <th className="px-3 py-2">{t("applications.import.row")}</th>
                  <th className="px-3 py-2">{t("applications.table.company")}</th>
                  <th className="px-3 py-2">{t("applications.table.position")}</th>
                  <th className="px-3 py-2">{t("applications.table.status")}</th>
                  <th className="px-3 py-2">{t("applications.import.validation")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr
                    key={row.rowNumber}
                    className={
                      row.errors.length > 0
                        ? "border-t border-destructive/20 bg-destructive/5"
                        : "border-t border-border/40"
                    }
                  >
                    <td className="px-3 py-2">{row.rowNumber}</td>
                    <td className="px-3 py-2">
                      {row.preview.companyName ?? "—"}
                    </td>
                    <td className="px-3 py-2">{row.preview.position ?? "—"}</td>
                    <td className="px-3 py-2">
                      {row.preview.currentStatus ?? "—"}
                    </td>
                    <td className="px-3 py-2 text-xs text-destructive">
                      {row.errors.length > 0 ? row.errors.join("; ") : "OK"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  );
}
