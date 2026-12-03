import type { JSONContent } from "@tiptap/react";

export function textNode(
  text: string,
  marks?: JSONContent["marks"],
): JSONContent {
  return marks?.length ? { type: "text", text, marks } : { type: "text", text };
}

export function paragraph(
  text = "",
  attrs?: Record<string, unknown>,
  marks?: JSONContent["marks"],
): JSONContent {
  return {
    type: "paragraph",
    attrs,
    content: text ? [textNode(text, marks)] : [],
  };
}

export function heading(level: 1 | 2 | 3, text: string): JSONContent {
  return {
    type: "heading",
    attrs: { level },
    content: text ? [textNode(text)] : [],
  };
}

export function boldParagraph(
  text: string,
  attrs?: Record<string, unknown>,
): JSONContent {
  return paragraph(text, attrs, [{ type: "bold" }]);
}

export function bulletList(...items: string[]): JSONContent {
  return {
    type: "bulletList",
    content: items.map((item) => ({
      type: "listItem",
      content: [paragraph(item)],
    })),
  };
}

export function contactLine(
  line: string,
  align: "left" | "center" = "center",
): JSONContent {
  return {
    type: "paragraph",
    attrs: { textAlign: align },
    content: [textNode(line)],
  };
}

export function nameHeading(
  name = "YOUR NAME",
  align?: "left" | "center",
): JSONContent {
  return {
    type: "heading",
    attrs: {
      level: 1,
      ...(align ? { textAlign: align } : {}),
    },
    content: name ? [textNode(name)] : [],
  };
}
