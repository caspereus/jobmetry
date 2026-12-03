"use client";

import { ApplicationsErrorState } from "@/components/applications/applications-error-state";
import { PageContainer } from "@/components/layout/page-container";

type ApplicationsErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ApplicationsError({ error, reset }: ApplicationsErrorProps) {
  return (
    <PageContainer>
      <ApplicationsErrorState message={error.message} onRetry={reset} />
    </PageContainer>
  );
}
