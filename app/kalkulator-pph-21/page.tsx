import type { Metadata } from "next";

import { Pph21JsonLd } from "@/components/landing/pph21-json-ld";
import { Pph21Page } from "@/components/landing/pph21-page";
import { getPublicPath, getTranslations } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getTranslations();

  return createPageMetadata({
    title: t("landing.pph21Page.meta.title"),
    description: t("landing.pph21Page.meta.description"),
    path: getPublicPath("/kalkulator-pph-21", locale),
    locale,
    hreflangPath: "/kalkulator-pph-21",
    keywords:
      locale === "id"
        ? [
            "kalkulator pph 21",
            "kalkulator gaji",
            "gaji bersih",
            "take home pay",
            "TER PPh 21",
            "PP 58 2023",
            "BPJS",
          ]
        : [
            "PPh 21 calculator",
            "Indonesia take-home pay",
            "salary calculator Indonesia",
            "TER PPh 21",
            "PP 58 2023",
            "BPJS",
          ],
  });
}

export default function Pph21Route() {
  return (
    <>
      <Pph21JsonLd />
      <Pph21Page />
    </>
  );
}
