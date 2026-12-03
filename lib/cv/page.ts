/** US Letter page geometry shared by editor, preview, and PDF export (96dpi CSS px). */
export const CV_PAGE = {
  format: "letter" as const,
  widthIn: 8.5,
  heightIn: 11,
  widthPx: 816,
  heightPx: 1056,
  /** Vertical padding inside the page (0.9in). */
  paddingYIn: 0.9,
  /** Horizontal padding inside the page (1in). */
  paddingXIn: 1,
} as const;

export const CV_PAGE_PADDING_Y_PX = Math.round(CV_PAGE.paddingYIn * 96);
export const CV_PAGE_PADDING_X_PX = Math.round(CV_PAGE.paddingXIn * 96);

/** Capture scale used when rasterizing a CV for PDF. */
export const CV_PDF_CAPTURE_SCALE = 2;

export function getCvPageCount(documentHeightPx: number): number {
  if (!Number.isFinite(documentHeightPx) || documentHeightPx <= 0) {
    return 1;
  }

  return Math.max(1, Math.ceil(documentHeightPx / CV_PAGE.heightPx));
}
