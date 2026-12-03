"use client";

import Link from "next/link";
import {
  FileDown,
  FileText,
  LoaderCircle,
  Plus,
  Share2,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { CvListPreview } from "@/components/cv/cv-list-preview";
import { CvShareSheet } from "@/components/cv/cv-share-sheet";
import { CvTemplatePickerSheet } from "@/components/cv/cv-template-picker-sheet";
import { PageEmptyState } from "@/components/layout/page-empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { useCvMutations, useCvs } from "@/hooks/use-cvs";
import { useTranslations } from "@/hooks/use-translations";
import { exportCvContentToPdf } from "@/lib/cv/export-pdf";
import { sharedCvPath } from "@/lib/cv/share";
import type { CvTemplateSlug } from "@/lib/cv/templates";
import { getPageMetaForRoute } from "@/lib/navigation";
import type { UserCvSummary } from "@/types/cv";

type CvListViewProps = {
  initialItems: UserCvSummary[];
};

function formatUpdatedAt(value: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "medium",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

function buildShareUrl(token: string | null | undefined) {
  if (!token || typeof window === "undefined") {
    return null;
  }

  return `${window.location.origin}${sharedCvPath(token)}`;
}

export function CvListView({ initialItems }: CvListViewProps) {
  const { t, locale } = useTranslations();
  const toast = useToast();
  const meta = getPageMetaForRoute(t, "/cv");
  const { data: items = initialItems } = useCvs(initialItems);
  const {
    createMutation,
    deleteMutation,
    enableShareMutation,
    disableShareMutation,
  } = useCvMutations();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [shareId, setShareId] = useState<string | null>(null);
  const [templatePickerOpen, setTemplatePickerOpen] = useState(false);
  const [exportingId, setExportingId] = useState<string | null>(null);

  const shareItem = shareId
    ? (items.find((item) => item.id === shareId) ?? null)
    : null;

  function openTemplatePicker() {
    setTemplatePickerOpen(true);
  }

  function handleSelectTemplate(slug: CvTemplateSlug) {
    createMutation.mutate(
      { templateSlug: slug },
      {
        onSuccess: () => setTemplatePickerOpen(false),
      },
    );
  }

  async function handleExportPdf(item: UserCvSummary) {
    if (exportingId) return;

    setExportingId(item.id);
    try {
      const result = await exportCvContentToPdf({
        title: item.title || t("cv.untitled"),
        doc: item.doc,
        templateSlug: item.templateSlug,
      });

      if (!result.ok) {
        toast.error(
          t("cv.toast.exportFailed"),
          t("cv.toast.exportFailedDescription"),
        );
      }
    } catch {
      toast.error(
        t("cv.toast.exportFailed"),
        t("cv.toast.exportFailedDescription"),
      );
    } finally {
      setExportingId(null);
    }
  }

  const headerAction = (
    <Button
      type="button"
      size="sm"
      onClick={openTemplatePicker}
      disabled={createMutation.isPending}
    >
      <Plus className="size-4" aria-hidden />
      {t("cv.create")}
    </Button>
  );

  return (
    <>
      <PageHeader
        title={meta.title}
        action={items.length === 0 ? undefined : headerAction}
        showOnMobile
      />

      {items.length === 0 ? (
        <PageEmptyState
          icon={FileText}
          title={meta.emptyState.title}
          description={meta.emptyState.description}
          action={
            <Button
              type="button"
              onClick={openTemplatePicker}
              disabled={createMutation.isPending}
            >
              <Plus className="size-4" aria-hidden />
              {t("cv.create")}
            </Button>
          }
        />
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((item) => {
            const isExporting = exportingId === item.id;
            const isShared = Boolean(item.shareToken);

            return (
              <li key={item.id} className="group relative min-w-0">
                <Link
                  href={`/cv/${item.id}`}
                  className="flex flex-col gap-2 rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="overflow-hidden rounded-lg border border-border/50 bg-white shadow-sm transition-[box-shadow,border-color] group-hover:border-border group-hover:shadow-md">
                    <CvListPreview
                      doc={item.doc}
                      templateSlug={item.templateSlug}
                      emptyLabel={t("cv.emptyPreview")}
                      pageCountLabel={(count) =>
                        t("cv.pageCount", { count })
                      }
                    />
                  </div>
                  <span className="min-w-0 px-0.5">
                    <span className="block truncate text-lg font-semibold text-foreground">
                      {item.title || t("cv.untitled")}
                    </span>
                    <time
                      dateTime={item.updatedAt}
                      className="mt-0.5 block truncate text-xs text-muted-foreground"
                    >
                      {formatUpdatedAt(item.updatedAt, locale)}
                    </time>
                  </span>
                </Link>
                <div className="absolute right-1.5 top-1.5 z-10 flex flex-col gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label={t("cv.share.button")}
                    className="shadow-sm"
                    onClick={() => setShareId(item.id)}
                  >
                    <Share2
                      className={
                        isShared ? "size-3.5 text-primary" : "size-3.5"
                      }
                    />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label={t("cv.exportPdf")}
                    disabled={exportingId != null}
                    className="shadow-sm"
                    onClick={() => void handleExportPdf(item)}
                  >
                    {isExporting ? (
                      <LoaderCircle className="size-3.5 animate-spin" />
                    ) : (
                      <FileDown className="size-3.5" />
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon-sm"
                    aria-label={t("cv.delete")}
                    className="shadow-sm"
                    onClick={() => setDeleteId(item.id)}
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <CvTemplatePickerSheet
        open={templatePickerOpen}
        onOpenChange={setTemplatePickerOpen}
        onSelect={handleSelectTemplate}
        isLoading={createMutation.isPending}
      />

      <CvShareSheet
        open={shareId != null}
        onOpenChange={(open) => {
          if (!open) setShareId(null);
        }}
        shareUrl={buildShareUrl(shareItem?.shareToken)}
        isEnabling={enableShareMutation.isPending}
        isDisabling={disableShareMutation.isPending}
        onEnable={() => {
          if (!shareId) return;
          enableShareMutation.mutate(shareId);
        }}
        onDisable={() => {
          if (!shareId) return;
          disableShareMutation.mutate(shareId);
        }}
      />

      <ConfirmDialog
        open={deleteId != null}
        title={t("cv.deleteConfirmTitle")}
        description={t("cv.deleteConfirmDescription")}
        confirmLabel={t("cv.delete")}
        cancelLabel={t("common.cancel")}
        variant="destructive"
        isLoading={deleteMutation.isPending}
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (!deleteId) return;
          deleteMutation.mutate(deleteId, {
            onSettled: () => setDeleteId(null),
          });
        }}
      />
    </>
  );
}
