"use client";

import { createElement } from "react";
import { createRoot } from "react-dom/client";
import type { JSONContent } from "@tiptap/react";

import { CvDocumentStatic } from "@/components/cv/cv-document-static";
import {
  CV_PAGE,
  CV_PDF_CAPTURE_SCALE,
  getCvPageCount,
} from "@/lib/cv/page";

export function sanitizeCvPdfFilename(title: string): string {
  const cleaned = title
    .trim()
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "")
    .replace(/\s+/g, " ")
    .slice(0, 120);

  return cleaned || "CV";
}

/**
 * Keep real layout/paint (opacity must stay 1). Shift off-viewport so the user
 * never sees the capture mount.
 */
function createCaptureHost(): HTMLElement {
  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.cssText = [
    "position: fixed",
    "left: 0",
    "top: 0",
    `width: ${CV_PAGE.widthPx}px`,
    "transform: translateX(-120%)",
    "pointer-events: none",
    "z-index: -1",
    "background: #ffffff",
  ].join(";");
  return host;
}

function waitForNextPaint(): Promise<void> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => resolve());
    });
  });
}

function prepareSourceForCapture(source: HTMLElement): () => void {
  const previous = {
    width: source.style.width,
    maxWidth: source.style.maxWidth,
    minHeight: source.style.minHeight,
    margin: source.style.margin,
    boxShadow: source.style.boxShadow,
    background: source.style.background,
    color: source.style.color,
  };

  source.style.width = `${CV_PAGE.widthPx}px`;
  source.style.maxWidth = `${CV_PAGE.widthPx}px`;
  source.style.margin = "0";
  source.style.boxShadow = "none";
  source.style.background = "#ffffff";
  source.style.color = "#000000";

  const guides = Array.from(
    source.querySelectorAll<HTMLElement>(".cv-page-break"),
  );
  const previousGuideDisplay = guides.map((element) => element.style.display);
  guides.forEach((element) => {
    element.style.display = "none";
  });

  const prose = source.querySelector<HTMLElement>(".cv-prose");
  const previousProseMinHeight = prose?.style.minHeight ?? "";
  const previousProseColor = prose?.style.color ?? "";
  if (prose) {
    // Keep natural content height for capture — empty trailing page chrome
    // should not force blank PDF pages beyond content.
    prose.style.minHeight = "0";
    prose.style.color = "#000000";
  }

  // Snap document min-height to whole pages so the last page isn’t clipped,
  // without inventing an extra blank page when content fits exactly.
  const contentHeight = Math.max(
    source.scrollHeight,
    prose?.scrollHeight ?? 0,
  );
  const pageCount = getCvPageCount(contentHeight);
  source.style.minHeight = `${pageCount * CV_PAGE.heightPx}px`;

  const editable = Array.from(
    source.querySelectorAll<HTMLElement>("[contenteditable]"),
  );
  const previousEditable = editable.map((element) => ({
    element,
    value: element.getAttribute("contenteditable"),
  }));
  editable.forEach((element) => {
    element.removeAttribute("contenteditable");
    element.classList.remove("ProseMirror-focused");
  });

  return () => {
    source.style.width = previous.width;
    source.style.maxWidth = previous.maxWidth;
    source.style.minHeight = previous.minHeight;
    source.style.margin = previous.margin;
    source.style.boxShadow = previous.boxShadow;
    source.style.background = previous.background;
    source.style.color = previous.color;

    guides.forEach((element, index) => {
      element.style.display = previousGuideDisplay[index] ?? "";
    });

    if (prose) {
      prose.style.minHeight = previousProseMinHeight;
      prose.style.color = previousProseColor;
    }

    previousEditable.forEach(({ element, value }) => {
      if (value == null) {
        element.removeAttribute("contenteditable");
      } else {
        element.setAttribute("contenteditable", value);
      }
    });
  };
}

function addImagePagesToPdf(
  pdf: InstanceType<typeof import("jspdf").jsPDF>,
  dataUrl: string,
  pixelWidth: number,
  pixelHeight: number,
) {
  const pageWidth = CV_PAGE.widthIn;
  const pageHeight = CV_PAGE.heightIn;
  const imgWidth = pageWidth;
  const imgHeight = (pixelHeight * imgWidth) / pixelWidth;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(dataUrl, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
  heightLeft -= pageHeight;

  while (heightLeft > 0.01) {
    position -= pageHeight;
    pdf.addPage();
    pdf.addImage(
      dataUrl,
      "JPEG",
      0,
      position,
      imgWidth,
      imgHeight,
      undefined,
      "FAST",
    );
    heightLeft -= pageHeight;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Failed to load captured image"));
    image.src = src;
  });
}

async function captureElementToPdf(
  source: HTMLElement,
  filename: string,
): Promise<void> {
  const restore = prepareSourceForCapture(source);

  try {
    await waitForNextPaint();

    const [{ domToJpeg }, { jsPDF }] = await Promise.all([
      import("modern-screenshot"),
      import("jspdf"),
    ]);

    const dataUrl = await domToJpeg(source, {
      quality: 0.92,
      scale: CV_PDF_CAPTURE_SCALE,
      backgroundColor: "#ffffff",
      width: CV_PAGE.widthPx,
      style: {
        color: "#000000",
        backgroundColor: "#ffffff",
      },
    });

    if (!dataUrl || dataUrl === "data:,") {
      throw new Error("Empty capture result");
    }

    const image = await loadImage(dataUrl);

    if (image.naturalWidth < 2 || image.naturalHeight < 2) {
      throw new Error("Capture produced an empty image");
    }

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "in",
      format: CV_PAGE.format,
      compress: true,
    });

    addImagePagesToPdf(pdf, dataUrl, image.naturalWidth, image.naturalHeight);
    pdf.save(`${filename}.pdf`);
  } finally {
    restore();
  }
}

export type ExportCvPdfResult =
  | { ok: true }
  | { ok: false; reason: "missing-document" | "export-failed" };

/**
 * Renders the live CV editor document to a PDF and triggers an automatic download.
 */
export async function exportCvDocumentToPdf(options: {
  title: string;
  source?: HTMLElement | null;
}): Promise<ExportCvPdfResult> {
  const source =
    options.source ??
    (document.querySelector(".cv-document") as HTMLElement | null);

  if (!source) {
    return { ok: false, reason: "missing-document" };
  }

  try {
    await captureElementToPdf(source, sanitizeCvPdfFilename(options.title));
    return { ok: true };
  } catch (error) {
    console.error("[cv-export] document export failed", error);
    return { ok: false, reason: "export-failed" };
  }
}

/**
 * Mounts TipTap JSON off-screen, then downloads a letter-sized PDF.
 * Used from the CV list where there is no live editor DOM.
 */
export async function exportCvContentToPdf(options: {
  title: string;
  doc: JSONContent;
  templateSlug?: string;
}): Promise<ExportCvPdfResult> {
  if (typeof document === "undefined") {
    return { ok: false, reason: "export-failed" };
  }

  const host = createCaptureHost();
  document.body.appendChild(host);
  const root = createRoot(host);

  try {
    root.render(
      createElement(CvDocumentStatic, {
        doc: options.doc,
        templateSlug: options.templateSlug,
      }),
    );

    await waitForNextPaint();
    await new Promise((resolve) => window.setTimeout(resolve, 80));

    const source = host.querySelector(".cv-document") as HTMLElement | null;
    if (!source) {
      return { ok: false, reason: "missing-document" };
    }

    await captureElementToPdf(source, sanitizeCvPdfFilename(options.title));
    return { ok: true };
  } catch (error) {
    console.error("[cv-export] content export failed", error);
    return { ok: false, reason: "export-failed" };
  } finally {
    root.unmount();
    host.remove();
  }
}
