"use client";

import { EditorContent, useEditor } from "@tiptap/react";

import { CvDocumentShell } from "@/components/cv/cv-document-shell";
import { createCvEditorExtensions } from "@/lib/cv/editor";
import {
  DEFAULT_CV_TEMPLATE_SLUG,
  isCvTemplateSlug,
} from "@/lib/cv/templates";
import { useTranslations } from "@/hooks/use-translations";
import type { CvContent } from "@/types/cv";
import { cn } from "@/lib/utils";

type CvDocumentViewProps = {
  content: CvContent;
  className?: string;
};

export function CvDocumentView({ content, className }: CvDocumentViewProps) {
  const { t } = useTranslations();
  const templateSlug = isCvTemplateSlug(content.templateSlug)
    ? content.templateSlug
    : DEFAULT_CV_TEMPLATE_SLUG;

  const editor = useEditor({
    immediatelyRender: false,
    editable: false,
    extensions: createCvEditorExtensions(""),
    content: content.doc,
    editorProps: {
      attributes: {
        class: cn("cv-prose outline-none text-black"),
      },
    },
  });

  if (!editor) {
    return (
      <div className="mx-auto h-[70vh] w-full max-w-[816px] animate-pulse bg-white shadow-sm" />
    );
  }

  return (
    <CvDocumentShell
      templateSlug={templateSlug}
      className={className}
      pageLabel={(page, total) => t("cv.pageLabel", { page, total })}
    >
      <EditorContent editor={editor} />
    </CvDocumentShell>
  );
}
