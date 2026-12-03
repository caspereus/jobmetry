"use client";

import type { JSONContent } from "@tiptap/react";
import type { CSSProperties, ReactNode } from "react";

import {
  DEFAULT_CV_TEMPLATE_SLUG,
  isCvTemplateSlug,
} from "@/lib/cv/templates";
import {
  CV_PAGE,
  CV_PAGE_PADDING_X_PX,
  CV_PAGE_PADDING_Y_PX,
} from "@/lib/cv/page";
import { cn } from "@/lib/utils";

type Mark = NonNullable<JSONContent["marks"]>[number];

function styleFromMarks(marks: Mark[] | undefined): CSSProperties | undefined {
  if (!marks?.length) return undefined;

  const style: CSSProperties = {};
  for (const mark of marks) {
    if (mark.type === "textStyle" && mark.attrs) {
      if (typeof mark.attrs.fontSize === "string") {
        style.fontSize = mark.attrs.fontSize;
      }
      if (typeof mark.attrs.fontFamily === "string") {
        style.fontFamily = mark.attrs.fontFamily;
      }
      if (typeof mark.attrs.color === "string") {
        style.color = mark.attrs.color;
      }
    }
  }
  return Object.keys(style).length > 0 ? style : undefined;
}

function renderInline(
  nodes: JSONContent[] | undefined,
  keyPrefix: string,
): ReactNode {
  if (!nodes?.length) return null;

  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;

    if (node.type === "hardBreak") {
      return <br key={key} />;
    }

    if (node.type === "text" && typeof node.text === "string") {
      let content: ReactNode = node.text;
      const marks = node.marks ?? [];

      for (const mark of marks) {
        if (mark.type === "bold") {
          content = <strong>{content}</strong>;
        } else if (mark.type === "italic") {
          content = <em>{content}</em>;
        } else if (mark.type === "underline") {
          content = <u>{content}</u>;
        } else if (mark.type === "strike") {
          content = <s>{content}</s>;
        } else if (mark.type === "highlight") {
          const color =
            typeof mark.attrs?.color === "string" ? mark.attrs.color : undefined;
          content = (
            <mark style={color ? { backgroundColor: color } : undefined}>
              {content}
            </mark>
          );
        } else if (mark.type === "link") {
          const href =
            typeof mark.attrs?.href === "string" ? mark.attrs.href : "#";
          content = (
            <a href={href} className="cv-editor-link">
              {content}
            </a>
          );
        }
      }

      return (
        <span key={key} style={styleFromMarks(marks)}>
          {content}
        </span>
      );
    }

    return null;
  });
}

function textAlignStyle(
  attrs: JSONContent["attrs"],
): CSSProperties | undefined {
  const align = attrs?.textAlign;
  if (
    align === "center" ||
    align === "right" ||
    align === "justify" ||
    align === "left"
  ) {
    return { textAlign: align };
  }
  return undefined;
}

function renderBlock(node: JSONContent, key: string): ReactNode {
  const alignStyle = textAlignStyle(node.attrs);

  switch (node.type) {
    case "heading": {
      const level = Math.min(Math.max(Number(node.attrs?.level) || 1, 1), 3);
      const Tag = `h${level}` as "h1" | "h2" | "h3";
      return (
        <Tag key={key} style={alignStyle}>
          {renderInline(node.content, key)}
        </Tag>
      );
    }
    case "paragraph":
      return (
        <p key={key} style={alignStyle}>
          {renderInline(node.content, key)}
        </p>
      );
    case "bulletList":
      return (
        <ul key={key}>
          {(node.content ?? []).map((item, index) =>
            renderBlock(item, `${key}-li-${index}`),
          )}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key}>
          {(node.content ?? []).map((item, index) =>
            renderBlock(item, `${key}-li-${index}`),
          )}
        </ol>
      );
    case "listItem":
      return (
        <li key={key}>
          {(node.content ?? []).map((child, index) =>
            renderBlock(child, `${key}-c-${index}`),
          )}
        </li>
      );
    case "blockquote":
      return (
        <blockquote key={key}>
          {(node.content ?? []).map((child, index) =>
            renderBlock(child, `${key}-c-${index}`),
          )}
        </blockquote>
      );
    default:
      if (node.content?.length) {
        return (
          <div key={key}>
            {node.content.map((child, index) =>
              renderBlock(child, `${key}-c-${index}`),
            )}
          </div>
        );
      }
      return null;
  }
}

export function renderCvDoc(doc: JSONContent | null | undefined): ReactNode {
  if (!doc?.content?.length) return null;
  return doc.content.map((node, index) => renderBlock(node, `n-${index}`));
}

export function resolveCvTemplateSlug(value: string | undefined) {
  return isCvTemplateSlug(value) ? value : DEFAULT_CV_TEMPLATE_SLUG;
}

type CvDocumentStaticProps = {
  doc: JSONContent | null | undefined;
  templateSlug?: string;
  className?: string;
};

/** Full-size static CV page used for PDF export (matches editor letter width). */
export function CvDocumentStatic({
  doc,
  templateSlug,
  className,
}: CvDocumentStaticProps) {
  const slug = resolveCvTemplateSlug(templateSlug);
  const content = renderCvDoc(doc);

  return (
    <div
      className={cn(
        "cv-document w-full bg-white",
        `cv-template-${slug}`,
        className,
      )}
      style={{
        width: CV_PAGE.widthPx,
        maxWidth: CV_PAGE.widthPx,
        minHeight: CV_PAGE.heightPx,
      }}
    >
      <div
        className="cv-prose text-black"
        style={{
          // Fixed letter padding — avoid responsive Tailwind breakpoints that
          // key off the viewport instead of the capture host.
          boxSizing: "border-box",
          padding: `${CV_PAGE_PADDING_Y_PX}px ${CV_PAGE_PADDING_X_PX}px`,
          minHeight: CV_PAGE.heightPx,
          color: "#000000",
        }}
      >
        {content}
      </div>
    </div>
  );
}
