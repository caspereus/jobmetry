"use client";

import Link from "next/link";
import type { Editor } from "@tiptap/react";
import { ArrowLeft, Check, FileDown, LoaderCircle, Share2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { CvDocumentEditor } from "@/components/cv/cv-document-editor";
import { CvEditorToolbar } from "@/components/cv/cv-editor-toolbar";
import { CvShareSheet } from "@/components/cv/cv-share-sheet";
import { useToast } from "@/components/providers/toast-provider";
import { Button } from "@/components/ui/button";
import { useCv, useCvMutations } from "@/hooks/use-cvs";
import { useTranslations } from "@/hooks/use-translations";
import { sharedCvPath } from "@/lib/cv/share";
import { exportCvDocumentToPdf } from "@/lib/cv/export-pdf";
import type { CvContent, UserCv } from "@/types/cv";
import { cn } from "@/lib/utils";

type CvEditorProps = {
  initialCv: UserCv;
};

type SaveState = "idle" | "dirty" | "saving" | "saved" | "error";

function buildShareUrl(token: string | null | undefined) {
  if (!token || typeof window === "undefined") {
    return null;
  }

  return `${window.location.origin}${sharedCvPath(token)}`;
}

export function CvEditor({ initialCv }: CvEditorProps) {
  const { t } = useTranslations();
  const toast = useToast();
  const { data: cv = initialCv } = useCv(initialCv.id, initialCv);
  const { updateMutation, enableShareMutation, disableShareMutation } =
    useCvMutations(initialCv.id);

  const [title, setTitle] = useState(cv.title);
  const [content, setContent] = useState<CvContent>(cv.content);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [editor, setEditor] = useState<Editor | null>(null);
  const [exporting, setExporting] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const saveGeneration = useRef(0);
  const lastSaved = useRef({
    title: cv.title,
    content: JSON.stringify(cv.content),
  });

  const shareUrl = buildShareUrl(cv.shareToken);

  const handleEditorChange = useCallback((next: Editor | null) => {
    setEditor(next);
  }, []);

  async function handleExportPdf() {
    if (exporting || !editor) {
      return;
    }

    setExporting(true);
    try {
      const result = await exportCvDocumentToPdf({
        title: title.trim() || t("cv.untitled"),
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
      setExporting(false);
    }
  }

  useEffect(() => {
    return () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
      }
    };
  }, []);

  function scheduleSave(nextTitle: string, nextContent: CvContent) {
    const serialized = JSON.stringify(nextContent);
    if (
      nextTitle === lastSaved.current.title &&
      serialized === lastSaved.current.content
    ) {
      setSaveState((current) => (current === "dirty" ? "saved" : current));
      return;
    }

    setSaveState("dirty");

    if (saveTimer.current) {
      clearTimeout(saveTimer.current);
    }

    const generation = ++saveGeneration.current;

    saveTimer.current = setTimeout(async () => {
      setSaveState("saving");
      try {
        const item = await updateMutation.mutateAsync({
          id: initialCv.id,
          input: {
            title: nextTitle.trim() || t("cv.untitled"),
            content: nextContent,
          },
        });

        if (generation !== saveGeneration.current) {
          return;
        }

        lastSaved.current = {
          title: item.title,
          content: JSON.stringify(item.content),
        };
        setTitle(item.title);
        setSaveState("saved");
      } catch {
        if (generation === saveGeneration.current) {
          setSaveState("error");
        }
      }
    }, 700);
  }

  function handleTitleChange(value: string) {
    setTitle(value);
    scheduleSave(value, content);
  }

  function handleContentChange(next: CvContent) {
    setContent(next);
    scheduleSave(title, next);
  }

  const saveLabel =
    saveState === "saving"
      ? t("cv.saveStatus.saving")
      : saveState === "saved"
        ? t("cv.saveStatus.saved")
        : saveState === "error"
          ? t("cv.saveStatus.error")
          : saveState === "dirty"
            ? t("cv.saveStatus.unsaved")
            : t("cv.saveStatus.saved");

  return (
    <div className="cv-editor-surface flex h-full min-h-full flex-col bg-[#f0f0f0] text-[#1f1f1f]">
      <div className="cv-no-print sticky top-0 z-20 border-b border-black/5 bg-[#f8f9fa]">
        <div className="mx-auto flex max-w-[980px] items-center gap-3 px-4 py-2.5 sm:px-6">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            render={<Link href="/cv" aria-label={t("cv.backToList")} />}
            className="text-black/60 hover:bg-black/[0.06] hover:text-black"
          >
            <ArrowLeft className="size-4" />
          </Button>

          <input
            value={title}
            onChange={(event) => handleTitleChange(event.target.value)}
            aria-label={t("cv.fields.title")}
            className={cn(
              "min-w-0 flex-1 bg-transparent text-base font-medium text-[#1f1f1f] outline-none",
              "placeholder:text-black/35",
            )}
            placeholder={t("cv.untitled")}
          />

          <div
            className={cn(
              "flex shrink-0 items-center gap-1.5 text-xs text-black/45",
              saveState === "error" && "text-red-600",
            )}
            aria-live="polite"
          >
            {saveState === "saving" ? (
              <LoaderCircle className="size-3.5 animate-spin" aria-hidden />
            ) : saveState === "saved" || saveState === "idle" ? (
              <Check className="size-3.5" aria-hidden />
            ) : null}
            <span className="hidden sm:inline">{saveLabel}</span>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShareOpen(true)}
            className="shrink-0 gap-1.5 text-black/70 hover:bg-black/[0.06] hover:text-black"
            aria-label={t("cv.share.button")}
          >
            <Share2 className="size-3.5" aria-hidden />
            <span className="hidden sm:inline">{t("cv.share.button")}</span>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!editor || exporting}
            onClick={() => void handleExportPdf()}
            className="shrink-0 gap-1.5 text-black/70 hover:bg-black/[0.06] hover:text-black"
            aria-label={t("cv.exportPdf")}
          >
            {exporting ? (
              <LoaderCircle className="size-3.5 animate-spin" aria-hidden />
            ) : (
              <FileDown className="size-3.5" aria-hidden />
            )}
            <span className="hidden sm:inline">{t("cv.exportPdf")}</span>
          </Button>
        </div>

        {editor ? <CvEditorToolbar editor={editor} /> : null}
      </div>

      <div className="flex-1 px-3 py-8 sm:px-6 sm:py-10 md:py-12">
        <CvDocumentEditor
          content={content}
          onChange={handleContentChange}
          onEditorChange={handleEditorChange}
        />
      </div>

      <CvShareSheet
        open={shareOpen}
        onOpenChange={setShareOpen}
        shareUrl={shareUrl}
        isEnabling={enableShareMutation.isPending}
        isDisabling={disableShareMutation.isPending}
        onEnable={() => enableShareMutation.mutate(initialCv.id)}
        onDisable={() => disableShareMutation.mutate(initialCv.id)}
      />
    </div>
  );
}
