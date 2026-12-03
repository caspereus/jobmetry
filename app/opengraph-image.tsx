import {
  createOgImage,
  ogImageContentType,
  ogImageSize,
} from "@/lib/og-image";
import { getTranslations } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.name;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image() {
  const { t } = await getTranslations();

  return createOgImage({
    title: t("landing.hero.title"),
    description: t("landing.hero.description"),
  });
}
