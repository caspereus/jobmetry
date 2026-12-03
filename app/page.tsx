import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { LandingFaqJsonLd } from "@/components/landing/landing-faq-json-ld";
import { LandingPage } from "@/components/landing/landing-page";
import { getTranslations, getPublicPath } from "@/lib/i18n";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { createClient } from "@/utils/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getTranslations();

  return createPageMetadata({
    title: siteConfig.name,
    absoluteTitle: t("landing.meta.title"),
    description: t("landing.meta.description"),
    path: getPublicPath("/", locale),
    locale,
    hreflangPath: "/",
  });
}

export default async function Home() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <>
      <LandingFaqJsonLd />
      <LandingPage />
    </>
  );
}
