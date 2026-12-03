import { getTranslations } from "@/lib/i18n";
import { localeToIntl } from "@/lib/i18n/config";
import { getPublicPath } from "@/lib/i18n/paths";
import { pph21FaqKeys } from "@/lib/pph21-faq";
import { absoluteUrl, siteConfig } from "@/lib/site";

const PPH21_PATH = "/kalkulator-pph-21";

export async function Pph21JsonLd() {
  const { locale, t } = await getTranslations();
  const url = absoluteUrl(getPublicPath(PPH21_PATH, locale));
  const homeUrl = absoluteUrl(getPublicPath("/", locale));
  const name = t("landing.pph21Page.meta.title");
  const description = t("landing.pph21Page.meta.description");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: siteConfig.name,
          item: homeUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name,
          item: url,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${name} · ${siteConfig.name}`,
      url,
      description,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Any",
      inLanguage: localeToIntl(locale),
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IDR",
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: homeUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: localeToIntl(locale),
      url,
      mainEntity: pph21FaqKeys.map((key) => ({
        "@type": "Question",
        name: t(`landing.pph21Page.faq.${key}.question`),
        acceptedAnswer: {
          "@type": "Answer",
          text: t(`landing.pph21Page.faq.${key}.answer`),
        },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
