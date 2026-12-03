import type { Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import { Color, FontFamily, FontSize, TextStyle } from "@tiptap/extension-text-style";

export const CV_FONT_FAMILIES = [
  { label: "Times New Roman", value: '"Times New Roman", Times, serif' },
  { label: "Garamond", value: "Garamond, Baskerville, serif" },
  { label: "Georgia", value: "Georgia, serif" },
  { label: "Arial", value: "Arial, Helvetica, sans-serif" },
  { label: "Verdana", value: "Verdana, Geneva, sans-serif" },
  { label: "Courier New", value: '"Courier New", Courier, monospace' },
] as const;

export const CV_FONT_SIZES = [
  "10px",
  "11px",
  "12px",
  "14px",
  "16px",
  "18px",
  "20px",
  "24px",
  "28px",
  "32px",
  "36px",
] as const;

export const CV_TEXT_COLORS = [
  "#000000",
  "#434343",
  "#666666",
  "#999999",
  "#b45f06",
  "#980000",
  "#0b5394",
  "#38761d",
  "#741b47",
] as const;

export const CV_HIGHLIGHT_COLORS = [
  "#fff2cc",
  "#fce5cd",
  "#f4cccc",
  "#d9ead3",
  "#cfe2f3",
  "#d9d2e9",
  "#eeeeee",
] as const;

function createCvBaseExtensions() {
  return [
    StarterKit.configure({
      heading: { levels: [1, 2, 3] },
      link: false,
    }),
    Underline,
    TextStyle,
    Color,
    FontFamily,
    FontSize,
    Highlight.configure({ multicolor: true }),
    TextAlign.configure({
      types: ["heading", "paragraph"],
    }),
    Link.configure({
      openOnClick: false,
      HTMLAttributes: {
        class: "cv-editor-link",
      },
    }),
  ];
}

export function createCvEditorExtensions(placeholder: string) {
  return [
    ...createCvBaseExtensions(),
    Placeholder.configure({
      placeholder,
    }),
  ];
}

export function getCurrentFontSize(editor: Editor): string {
  const value = editor.getAttributes("textStyle").fontSize;
  return typeof value === "string" && value.length > 0 ? value : "11px";
}

export function getCurrentFontFamily(editor: Editor): string {
  const value = editor.getAttributes("textStyle").fontFamily;
  return typeof value === "string" && value.length > 0
    ? value
    : CV_FONT_FAMILIES[0].value;
}

export function getActiveHeading(editor: Editor): "paragraph" | "1" | "2" | "3" {
  if (editor.isActive("heading", { level: 1 })) return "1";
  if (editor.isActive("heading", { level: 2 })) return "2";
  if (editor.isActive("heading", { level: 3 })) return "3";
  return "paragraph";
}
