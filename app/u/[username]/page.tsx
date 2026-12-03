import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PublicProfileView } from "@/components/profile/public-profile-view";
import { getTranslations } from "@/lib/i18n";
import { fetchSharedPublicProfileByUsername } from "@/lib/profile/db";
import { publicProfilePath } from "@/lib/profile/share";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { createClient } from "@/utils/supabase/server";

type PublicProfileRouteProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({
  params,
}: PublicProfileRouteProps): Promise<Metadata> {
  const { username: rawUsername } = await params;
  const username = decodeURIComponent(rawUsername).trim().toLowerCase();
  const path = publicProfilePath(username);

  try {
    const supabase = await createClient();
    const profile = await fetchSharedPublicProfileByUsername(
      supabase,
      username,
    );

    if (!profile) {
      return {
        title: "Profile not found",
        robots: { index: false, follow: false },
      };
    }

    const title = profile.displayName || profile.username;
    const description =
      profile.headline ||
      profile.bio ||
      `${title} — ${siteConfig.name}`;
    const url = absoluteUrl(path);

    return {
      title,
      description,
      robots: { index: false, follow: false },
      openGraph: {
        type: "profile",
        locale: "id_ID",
        siteName: siteConfig.name,
        title,
        description,
        url,
      },
      twitter: {
        card: "summary",
        title,
        description,
      },
    };
  } catch {
    return {
      title: "Profile",
      robots: { index: false, follow: false },
    };
  }
}

export default async function PublicProfileRoute({
  params,
}: PublicProfileRouteProps) {
  const { username: rawUsername } = await params;
  const username = decodeURIComponent(rawUsername).trim().toLowerCase();
  const { t } = await getTranslations();
  const supabase = await createClient();
  const profile = await fetchSharedPublicProfileByUsername(supabase, username);

  if (!profile) {
    notFound();
  }

  return (
    <PublicProfileView
      profile={profile}
      poweredByLabel={t("publicProfile.poweredBy", { name: siteConfig.name })}
      experienceTitle={t("publicProfile.experience")}
      educationTitle={t("publicProfile.education")}
      skillsTitle={t("publicProfile.skills")}
      viewCvLabel={t("publicProfile.viewCv")}
      ctaTitle={t("publicProfile.ctaTitle", { name: siteConfig.name })}
      ctaDescription={t("publicProfile.ctaDescription")}
      ctaLabel={t("publicProfile.ctaLabel")}
    />
  );
}
