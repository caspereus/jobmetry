"use client";

import type { JSONContent } from "@tiptap/react";
import {
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  renderCvDoc,
  resolveCvTemplateSlug,
} from "@/components/cv/cv-document-static";
import { CV_PAGE, getCvPageCount } from "@/lib/cv/page";
import { cn } from "@/lib/utils";

type CvListPreviewProps = {
  doc: JSONContent | null | undefined;
  templateSlug?: string;
  emptyLabel: string;
  pageCountLabel?: (count: number) => string;
  className?: string;
};

export function CvListPreview({
  doc,
  templateSlug,
  emptyLabel,
  pageCountLabel,
  className,
}: CvListPreviewProps) {
  const slug = resolveCvTemplateSlug(templateSlug);

  const frameRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [pageCount, setPageCount] = useState(1);
  const content = renderCvDoc(doc);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const updateScale = () => {
      const width = frame.clientWidth;
      if (width > 0) {
        setScale(width / CV_PAGE.widthPx);
      }
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const measure = measureRef.current;
    if (!measure || !content) {
      setPageCount(1);
      return;
    }

    const update = () => {
      setPageCount(getCvPageCount(measure.scrollHeight));
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(measure);
    return () => observer.disconnect();
  }, [content]);

  return (
    <div
      ref={frameRef}
      className={cn(
        "cv-thumb relative aspect-[8.5/11] overflow-hidden bg-white",
        `cv-template-${slug}`,
        className,
      )}
      aria-hidden
    >
      {content ? (
        <>
          <div
            className="cv-prose cv-thumb-page pointer-events-none absolute top-0 left-0 origin-top-left select-none"
            style={{
              width: CV_PAGE.widthPx,
              height: CV_PAGE.heightPx,
              transform: scale > 0 ? `scale(${scale})` : "scale(0)",
              opacity: scale > 0 ? 1 : 0,
            }}
          >
            {content}
          </div>
          {/* Offscreen full-height measure for page count (same typography). */}
          <div
            ref={measureRef}
            className="cv-prose cv-thumb-page pointer-events-none absolute top-0 left-0 -z-10 opacity-0"
            style={{
              width: CV_PAGE.widthPx,
              height: "auto",
              overflow: "visible",
            }}
          >
            {content}
          </div>
        </>
      ) : (
        <div className="flex h-full items-center justify-center px-4 text-center text-xs text-neutral-500">
          {emptyLabel}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-white to-transparent" />
      {content && pageCount > 1 && pageCountLabel ? (
        <span className="absolute right-2 bottom-2 z-10 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium tracking-wide text-white">
          {pageCountLabel(pageCount)}
        </span>
      ) : null}
    </div>
  );
}
