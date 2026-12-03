"use client";

import {
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { CV_PAGE, getCvPageCount } from "@/lib/cv/page";
import { cn } from "@/lib/utils";

type CvDocumentShellProps = {
  templateSlug: string;
  children: ReactNode;
  className?: string;
  /** Show page-break guides and page labels (editor / public view). */
  showPageGuides?: boolean;
  pageLabel?: (page: number, total: number) => string;
  onPageCountChange?: (pageCount: number) => void;
};

export function CvDocumentShell({
  templateSlug,
  children,
  className,
  showPageGuides = true,
  pageLabel,
  onPageCountChange,
}: CvDocumentShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(1);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const update = () => {
      const prose = root.querySelector<HTMLElement>(".cv-prose");
      // Measure content, not the shell min-height, so shrinking text drops pages.
      const height = prose?.scrollHeight ?? root.scrollHeight;
      const next = getCvPageCount(height);
      setPageCount((current) => (current === next ? current : next));
      onPageCountChange?.(next);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(root);
    const prose = root.querySelector(".cv-prose");
    if (prose) {
      observer.observe(prose);
    }
    return () => observer.disconnect();
  }, [onPageCountChange]);

  const minHeight = Math.max(CV_PAGE.heightPx, pageCount * CV_PAGE.heightPx);

  return (
    <div
      ref={rootRef}
      className={cn(
        "cv-document relative mx-auto w-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_24px_rgba(0,0,0,0.06)]",
        `cv-template-${templateSlug}`,
        className,
      )}
      style={{
        maxWidth: CV_PAGE.widthPx,
        minHeight,
      }}
      data-cv-page-count={pageCount}
    >
      {showPageGuides && pageCount > 1
        ? Array.from({ length: pageCount - 1 }, (_, index) => {
            const page = index + 2;
            return (
              <div
                key={page}
                className="cv-page-break pointer-events-none absolute inset-x-0 z-10"
                style={{ top: (index + 1) * CV_PAGE.heightPx }}
                aria-hidden
              >
                <div className="cv-page-break-edge" />
                <span className="cv-page-break-label">
                  {pageLabel?.(page, pageCount) ?? `Page ${page}`}
                </span>
              </div>
            );
          })
        : null}
      {children}
    </div>
  );
}
