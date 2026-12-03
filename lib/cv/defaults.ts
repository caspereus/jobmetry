import type { JSONContent } from "@tiptap/react";

import {
  heading,
  paragraph,
  textNode,
} from "@/lib/cv/doc-builders";
import {
  createCvContentFromTemplate,
  DEFAULT_CV_TEMPLATE_SLUG,
} from "@/lib/cv/templates";
import type { CvContent, CvContentV1 } from "@/types/cv";

export function createDefaultCvDoc(): JSONContent {
  return createCvContentFromTemplate(DEFAULT_CV_TEMPLATE_SLUG).doc;
}

export function createDefaultCvContent(): CvContent {
  return createCvContentFromTemplate(DEFAULT_CV_TEMPLATE_SLUG);
}

function isTipTapDoc(value: unknown): value is JSONContent {
  return (
    !!value &&
    typeof value === "object" &&
    (value as JSONContent).type === "doc" &&
    Array.isArray((value as JSONContent).content)
  );
}

function isCvContentV2(value: unknown): value is CvContent {
  return (
    !!value &&
    typeof value === "object" &&
    (value as CvContent).version === 2 &&
    isTipTapDoc((value as CvContent).doc)
  );
}

function isCvContentV1(value: unknown): value is CvContentV1 {
  return (
    !!value &&
    typeof value === "object" &&
    "fullName" in value &&
    !("doc" in value)
  );
}

function paragraphLines(text: string): JSONContent[] {
  const parts = text.split(/\n+/).map((part) => part.trim()).filter(Boolean);
  if (parts.length === 0) return [paragraph("")];
  return parts.map((part) => paragraph(part));
}

export function convertV1ToDoc(v1: CvContentV1): JSONContent {
  const contact = [v1.email, v1.phone, v1.location, v1.website]
    .map((part) => part.trim())
    .filter(Boolean)
    .join("  ·  ");

  const content: JSONContent[] = [
    heading(1, v1.fullName || "YOUR NAME"),
    {
      type: "paragraph",
      attrs: { textAlign: "center" },
      content: contact ? [textNode(contact)] : [],
    },
    paragraph(""),
  ];

  if (v1.summary.trim()) {
    content.push(heading(2, "Summary"), ...paragraphLines(v1.summary), paragraph(""));
  }

  content.push(heading(2, "Education"));
  if (v1.education.length === 0) {
    content.push(paragraph(""));
  }
  for (const item of v1.education) {
    content.push({
      type: "paragraph",
      content: item.school
        ? [textNode(item.school, [{ type: "bold" }])]
        : [],
    });
    const meta = [
      item.degree,
      [item.startDate, item.endDate].filter(Boolean).join(" – "),
      item.location,
    ]
      .map((part) => part.trim())
      .filter(Boolean)
      .join("  ·  ");
    if (meta) content.push(paragraph(meta));
    if (item.description.trim()) {
      content.push({
        type: "bulletList",
        content: paragraphLines(item.description).map((p) => ({
          type: "listItem",
          content: [p],
        })),
      });
    }
    content.push(paragraph(""));
  }

  content.push(heading(2, "Experience"));
  for (const item of v1.experience) {
    const orgLine = [item.company, item.location]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(", ");
    content.push({
      type: "paragraph",
      content: orgLine
        ? [textNode(orgLine, [{ type: "bold" }])]
        : item.title
          ? [textNode(item.title, [{ type: "bold" }])]
          : [],
    });
    const roleMeta = [
      item.title,
      [item.startDate, item.endDate].filter(Boolean).join(" – "),
    ]
      .map((part) => part.trim())
      .filter(Boolean)
      .join("  ·  ");
    if (roleMeta) content.push(paragraph(roleMeta));
    if (item.description.trim()) {
      content.push({
        type: "bulletList",
        content: paragraphLines(item.description).map((p) => ({
          type: "listItem",
          content: [p],
        })),
      });
    }
    content.push(paragraph(""));
  }

  content.push(heading(2, "Skills"), ...paragraphLines(v1.skills));

  return { type: "doc", content };
}

export function normalizeCvContent(raw: unknown): CvContent {
  if (isCvContentV2(raw)) {
    return {
      version: 2,
      doc: raw.doc,
      ...(typeof raw.templateSlug === "string"
        ? { templateSlug: raw.templateSlug }
        : {}),
    };
  }

  if (isTipTapDoc(raw)) {
    return { version: 2, doc: raw };
  }

  if (isCvContentV1(raw)) {
    return { version: 2, doc: convertV1ToDoc(raw) };
  }

  return createDefaultCvContent();
}

function collectText(node: JSONContent | undefined, parts: string[]) {
  if (!node) return;
  if (typeof node.text === "string" && node.text.trim()) {
    parts.push(node.text.trim());
  }
  if (Array.isArray(node.content)) {
    for (const child of node.content) {
      collectText(child, parts);
    }
  }
}

export function extractCvPreview(content: CvContent, fallback = ""): string {
  const parts: string[] = [];
  collectText(content.doc, parts);
  return parts.slice(0, 2).join(" · ") || fallback;
}
