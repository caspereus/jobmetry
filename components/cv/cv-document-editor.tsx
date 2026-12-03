"use client";

import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import {
  Bold,
  Italic,
  Link2,
  Underline as UnderlineIcon,
} from "lucide-react";
import { useEffect, useRef } from "react";

import { CvDocumentShell } from "@/components/cv/cv-document-shell";
import { createCvEditorExtensions } from "@/lib/cv/editor";
import {
  DEFAULT_CV_TEMPLATE_SLUG,
  isCvTemplateSlug,
  type CvTemplateSlug,
} from "@/lib/cv/templates";
import { useTranslations } from "@/hooks/use-translations";
import type { CvContent } from "@/types/cv";
import { cn } from "@/lib/utils";

type CvDocumentEditorProps = {
  content: CvContent;
  onChange: (content: CvContent) => void;
  onEditorChange?: (editor: Editor | null) => void;
};

function resolveTemplateSlug(value: string | undefined): CvTemplateSlug {
  return isCvTemplateSlug(value) ? value : DEFAULT_CV_TEMPLATE_SLUG;
}

export function CvDocumentEditor({
  content,
  onChange,
  onEditorChange,
}: CvDocumentEditorProps) {
  const { t } = useTranslations();
  const templateSlug = resolveTemplateSlug(content.templateSlug);
  const templateSlugRef = useRef(templateSlug);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: createCvEditorExtensions(t("cv.editor.placeholder")),
    content: content.doc,
    editorProps: {
      attributes: {
        class: cn("cv-prose outline-none text-black"),
      },
    },
    onUpdate: ({ editor: current }) => {
      onChange({
        version: 2,
        templateSlug: templateSlugRef.current,
        doc: current.getJSON(),
      });
    },
  });

  useEffect(() => {
    templateSlugRef.current = templateSlug;
  }, [templateSlug]);

  useEffect(() => {
    onEditorChange?.(editor);
    return () => onEditorChange?.(null);
  }, [editor, onEditorChange]);

  if (!editor) {
    return (
      <div className="mx-auto h-[70vh] w-full max-w-[816px] animate-pulse bg-white shadow-sm" />
    );
  }

  return (
    <>
      <CvDocumentShell
        templateSlug={templateSlug}
        pageLabel={(page, total) => t("cv.pageLabel", { page, total })}
      >
        <EditorContent editor={editor} />
      </CvDocumentShell>

      <BubbleMenu
        editor={editor}
        options={{ placement: "top" }}
        className="flex items-center gap-0.5 rounded-lg border border-black/10 bg-white p-1 shadow-lg"
      >
        <button
          type="button"
          aria-label={t("cv.toolbar.bold")}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-md",
            editor.isActive("bold") ? "bg-black/10" : "hover:bg-black/5",
          )}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-3.5" />
        </button>
        <button
          type="button"
          aria-label={t("cv.toolbar.italic")}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-md",
            editor.isActive("italic") ? "bg-black/10" : "hover:bg-black/5",
          )}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-3.5" />
        </button>
        <button
          type="button"
          aria-label={t("cv.toolbar.underline")}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-md",
            editor.isActive("underline") ? "bg-black/10" : "hover:bg-black/5",
          )}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="size-3.5" />
        </button>
        <button
          type="button"
          aria-label={t("cv.toolbar.link")}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-md",
            editor.isActive("link") ? "bg-black/10" : "hover:bg-black/5",
          )}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            const previous = editor.getAttributes("link").href as
              | string
              | undefined;
            const next = window.prompt(
              t("cv.toolbar.linkPrompt"),
              previous ?? "https://",
            );
            if (next === null) return;
            const trimmed = next.trim();
            if (!trimmed) {
              editor.chain().focus().extendMarkRange("link").unsetLink().run();
              return;
            }
            editor
              .chain()
              .focus()
              .extendMarkRange("link")
              .setLink({ href: trimmed })
              .run();
          }}
        >
          <Link2 className="size-3.5" />
        </button>
      </BubbleMenu>
    </>
  );
}
