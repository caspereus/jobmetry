import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CvPublicView } from "@/components/cv/cv-public-view";
import { fetchSharedCvByToken } from "@/lib/cv/db";
import { getTranslations, localeToIntl } from "@/lib/i18n";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { createClient } from "@/utils/supabase/server";

type SharedCvRouteProps = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata({
  params,
}: SharedCvRouteProps): Promise<Metadata> {
  const { token } = await params;
  const path = `/r/${token}`;

  try {
    const supabase = await createClient();
    const cv = await fetchSharedCvByToken(supabase, token);

    if (!cv) {
      return {
        title: "CV not found",
        robots: { index: false, follow: false },
      };
    }

    const title = cv.title;
    const description = `${cv.title} — dibagikan lewat ${siteConfig.name}`;
    const url = absoluteUrl(path);

    return {
      title,
      description,
      robots: { index: false, follow: false },
      openGraph: {
        type: "website",
        locale: "id_ID",
        siteName: siteConfig.name,
        title,
        description,
        url,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };
  } catch {
    return {
      title: "Shared CV",
      robots: { index: false, follow: false },
    };
  }
}

export default async function SharedCvRoute({ params }: SharedCvRouteProps) {
  const { token } = await params;
  const { t, locale } = await getTranslations();
  const supabase = await createClient();
  const cv = await fetchSharedCvByToken(supabase, token);

  if (!cv) {
    notFound();
  }

  const updatedLabel = t("cv.updatedAt", {
    date: new Intl.DateTimeFormat(localeToIntl(locale), {
      dateStyle: "medium",
    }).format(new Date(cv.updatedAt)),
  });

  return (
    <CvPublicView
      cv={cv}
      poweredByLabel={t("cv.share.poweredBy", { name: siteConfig.name })}
      updatedLabel={updatedLabel}
      ctaTitle={t("cv.share.ctaTitle", { name: siteConfig.name })}
      ctaDescription={t("cv.share.ctaDescription")}
      ctaLabel={t("cv.share.ctaLabel")}
    />
  );
}
