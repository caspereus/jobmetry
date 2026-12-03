import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { privacyPolicy } from "@/data/legal-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: privacyPolicy.description,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalDocumentPage
      document={privacyPolicy}
      relatedHref="/terms"
      relatedLabel="Terms of Service"
    />
  );
}
