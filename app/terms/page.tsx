import type { Metadata } from "next";

import { LegalDocumentPage } from "@/components/legal/legal-document-page";
import { termsOfService } from "@/data/legal-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service",
  description: termsOfService.description,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalDocumentPage
      document={termsOfService}
      relatedHref="/privacy"
      relatedLabel="Privacy Policy"
    />
  );
}
