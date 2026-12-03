import type { Metadata } from "next";

import { localeToIntl, type Locale } from "@/lib/i18n/config";
import { getPublicPath } from "@/lib/i18n/paths";
import { absoluteUrl, siteConfig } from "@/lib/site";

type CreatePageMetadataOptions = {
  /** Page name only — rendered as `Page - Jobmetry` via the root title template. */
  title: string;
  description: string;
  /** Path for canonical + Open Graph URL, e.g. `/blog`. */
  path: string;
  /** Full document title that bypasses the `Page - Jobmetry` template (landing). */
  absoluteTitle?: string;
  locale?: Locale;
  /** Internal path used to emit `id` / `en` hreflang URLs. */
  hreflangPath?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
};

function formatPageTitle(pageTitle: string): string {
  return `${pageTitle} - ${siteConfig.name}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  locale,
  hreflangPath,
  keywords,
  noIndex = false,
  type = "website",
  publishedTime,
}: CreatePageMetadataOptions): Metadata {
  const displayTitle = absoluteTitle ?? formatPageTitle(title);
  const canonical = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical,
      ...(hreflangPath
        ? {
            languages: {
              id: absoluteUrl(getPublicPath(hreflangPath, "id")),
              en: absoluteUrl(getPublicPath(hreflangPath, "en")),
              "x-default": absoluteUrl(getPublicPath(hreflangPath, "id")),
            },
          }
        : {}),
    },
    openGraph: {
      type,
      locale: locale ? localeToIntl(locale).replace("-", "_") : "id_ID",
      siteName: siteConfig.name,
      title: displayTitle,
      description,
      url: canonical,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: displayTitle,
      description,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
