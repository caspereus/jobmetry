import { Suspense } from "react";
import type { Metadata } from "next";

import { RegisterPage } from "@/components/register-page";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Create account",
  description: `Create a free ${siteConfig.name} account to organize your job search in one place.`,
  path: "/register",
});

export default function Page() {
  return (
    <Suspense>
      <RegisterPage />
    </Suspense>
  );
}
