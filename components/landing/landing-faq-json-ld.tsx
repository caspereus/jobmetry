import { getTranslations } from "@/lib/i18n";
import { localeToIntl } from "@/lib/i18n/config";
import { getPublicPath } from "@/lib/i18n/paths";
import { landingFaqKeys } from "@/lib/landing-faq";
import { absoluteUrl } from "@/lib/site";

export async function LandingFaqJsonLd() {
  const { locale, t } = await getTranslations();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: localeToIntl(locale),
    url: absoluteUrl(getPublicPath("/", locale)),
    mainEntity: landingFaqKeys.map((key) => ({
      "@type": "Question",
      name: t(`landing.faq.${key}.question`),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(`landing.faq.${key}.answer`),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
