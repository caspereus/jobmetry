import Link from "next/link";

import { getTranslations } from "@/lib/i18n";

export default async function PublicProfileNotFound() {
  const { t } = await getTranslations();

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-xl font-semibold">
        {t("publicProfile.notFoundTitle")}
      </h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        {t("publicProfile.notFoundDescription")}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/register?utm_source=profile_share&utm_medium=referral&utm_campaign=shared_profile_404"
          className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          {t("publicProfile.ctaLabel")}
        </Link>
        <Link
          href="/"
          className="text-sm text-muted-foreground underline underline-offset-4"
        >
          {t("publicProfile.goHome")}
        </Link>
      </div>
    </div>
  );
}
