"use client";

import type { ReactNode } from "react";
import type { Editor } from "@tiptap/react";
import { useEditorState } from "@tiptap/react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Highlighter,
  Italic,
  Link2,
  List,
  ListOrdered,
  Redo2,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
} from "lucide-react";

import {
  CV_FONT_FAMILIES,
  CV_FONT_SIZES,
  CV_HIGHLIGHT_COLORS,
  CV_TEXT_COLORS,
  getActiveHeading,
  getCurrentFontFamily,
  getCurrentFontSize,
} from "@/lib/cv/editor";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

type CvEditorToolbarProps = {
  editor: Editor;
};

function ToolbarDivider() {
  return <div className="mx-0.5 hidden h-5 w-px bg-black/10 sm:block" />;
}

function ToolbarButton({
  active,
  disabled,
  label,
  onClick,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-md text-black/70 transition-colors",
        "hover:bg-black/[0.06] hover:text-black disabled:pointer-events-none disabled:opacity-35",
        active && "bg-black/[0.08] text-black",
      )}
    >
      {children}
    </button>
  );
}

export function CvEditorToolbar({ editor }: CvEditorToolbarProps) {
  const { t } = useTranslations();
  const state = useEditorState({
    editor,
    selector: ({ editor: current }) => {
      if (!current) {
        return null;
      }

      return {
        canUndo: current.can().undo(),
        canRedo: current.can().redo(),
        bold: current.isActive("bold"),
        italic: current.isActive("italic"),
        underline: current.isActive("underline"),
        strike: current.isActive("strike"),
        bulletList: current.isActive("bulletList"),
        orderedList: current.isActive("orderedList"),
        alignLeft: current.isActive({ textAlign: "left" }),
        alignCenter: current.isActive({ textAlign: "center" }),
        alignRight: current.isActive({ textAlign: "right" }),
        link: current.isActive("link"),
        heading: getActiveHeading(current),
        fontFamily: getCurrentFontFamily(current),
        fontSize: getCurrentFontSize(current),
        color: (current.getAttributes("textStyle").color as string | undefined) ?? "#000000",
        highlight:
          (current.getAttributes("highlight").color as string | undefined) ?? "",
      };
    },
  });

  if (!state) {
    return null;
  }

  function setLink() {
    const previous = editor.getAttributes("link").href as string | undefined;
    const next = window.prompt(t("cv.toolbar.linkPrompt"), previous ?? "https://");
    if (next === null) return;
    const trimmed = next.trim();
    if (trimmed.length === 0) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: trimmed })
      .run();
  }

  return (
    <div className="border-t border-black/5 bg-[#edf2fa]">
      <div className="mx-auto flex max-w-[980px] flex-wrap items-center gap-0.5 px-2 py-1.5 sm:px-4">
        <ToolbarButton
          label={t("cv.toolbar.undo")}
          disabled={!state.canUndo}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.redo")}
          disabled={!state.canRedo}
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo2 className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <label className="sr-only" htmlFor="cv-style">
          {t("cv.toolbar.style")}
        </label>
        <select
          id="cv-style"
          value={state.heading}
          onChange={(event) => {
            const value = event.target.value;
            const chain = editor.chain().focus();
            if (value === "paragraph") {
              chain.setParagraph().run();
              return;
            }
            chain.setHeading({ level: Number(value) as 1 | 2 | 3 }).run();
          }}
          className="h-8 max-w-[7.5rem] rounded-md border-0 bg-transparent px-2 text-xs text-black/80 outline-none hover:bg-black/[0.06]"
        >
          <option value="paragraph">{t("cv.toolbar.normalText")}</option>
          <option value="1">{t("cv.toolbar.title")}</option>
          <option value="2">{t("cv.toolbar.heading")}</option>
          <option value="3">{t("cv.toolbar.subheading")}</option>
        </select>

        <label className="sr-only" htmlFor="cv-font">
          {t("cv.toolbar.font")}
        </label>
        <select
          id="cv-font"
          value={state.fontFamily}
          onChange={(event) =>
            editor.chain().focus().setFontFamily(event.target.value).run()
          }
          className="h-8 max-w-[8.5rem] rounded-md border-0 bg-transparent px-2 text-xs text-black/80 outline-none hover:bg-black/[0.06]"
        >
          {CV_FONT_FAMILIES.map((font) => (
            <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
              {font.label}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="cv-size">
          {t("cv.toolbar.fontSize")}
        </label>
        <select
          id="cv-size"
          value={
            CV_FONT_SIZES.includes(state.fontSize as (typeof CV_FONT_SIZES)[number])
              ? state.fontSize
              : "11px"
          }
          onChange={(event) =>
            editor.chain().focus().setFontSize(event.target.value).run()
          }
          className="h-8 w-[4.25rem] rounded-md border-0 bg-transparent px-1 text-xs text-black/80 outline-none hover:bg-black/[0.06]"
        >
          {CV_FONT_SIZES.map((size) => (
            <option key={size} value={size}>
              {size.replace("px", "")}
            </option>
          ))}
        </select>

        <ToolbarDivider />

        <ToolbarButton
          label={t("cv.toolbar.bold")}
          active={state.bold}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.italic")}
          active={state.italic}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.underline")}
          active={state.underline}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.strikethrough")}
          active={state.strike}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="size-4" />
        </ToolbarButton>

        <div className="relative inline-flex items-center">
          <ToolbarButton
            label={t("cv.toolbar.textColor")}
            onClick={() => undefined}
          >
            <span className="flex flex-col items-center gap-0.5">
              <span className="text-[11px] font-semibold leading-none">A</span>
              <span
                className="h-0.5 w-3.5 rounded-full"
                style={{ backgroundColor: state.color }}
              />
            </span>
          </ToolbarButton>
          <input
            type="color"
            aria-label={t("cv.toolbar.textColor")}
            value={CV_TEXT_COLORS.includes(state.color as (typeof CV_TEXT_COLORS)[number]) ? state.color : "#000000"}
            list="cv-text-colors"
            onChange={(event) =>
              editor.chain().focus().setColor(event.target.value).run()
            }
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          <datalist id="cv-text-colors">
            {CV_TEXT_COLORS.map((color) => (
              <option key={color} value={color} />
            ))}
          </datalist>
        </div>

        <div className="relative inline-flex items-center">
          <ToolbarButton label={t("cv.toolbar.highlight")} onClick={() => undefined}>
            <Highlighter className="size-4" />
          </ToolbarButton>
          <input
            type="color"
            aria-label={t("cv.toolbar.highlight")}
            value={state.highlight || "#fff2cc"}
            list="cv-highlight-colors"
            onChange={(event) =>
              editor
                .chain()
                .focus()
                .toggleHighlight({ color: event.target.value })
                .run()
            }
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          <datalist id="cv-highlight-colors">
            {CV_HIGHLIGHT_COLORS.map((color) => (
              <option key={color} value={color} />
            ))}
          </datalist>
        </div>

        <ToolbarDivider />

        <ToolbarButton
          label={t("cv.toolbar.link")}
          active={state.link}
          onClick={setLink}
        >
          <Link2 className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label={t("cv.toolbar.alignLeft")}
          active={state.alignLeft}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          <AlignLeft className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.alignCenter")}
          active={state.alignCenter}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          <AlignCenter className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.alignRight")}
          active={state.alignRight}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          <AlignRight className="size-4" />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          label={t("cv.toolbar.bulletList")}
          active={state.bulletList}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={t("cv.toolbar.numberedList")}
          active={state.orderedList}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="size-4" />
        </ToolbarButton>
      </div>
    </div>
  );
}
