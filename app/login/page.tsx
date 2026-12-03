import { Suspense } from "react";
import type { Metadata } from "next";

import { LoginPage } from "@/components/login-page";
import { createPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Sign in",
  description: `Sign in to ${siteConfig.name} to track applications, interviews, and your job search pipeline.`,
  path: "/login",
});

export default function Page() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}
