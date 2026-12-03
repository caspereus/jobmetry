"use client";

import { Button } from "@/components/ui/button";
import { PageErrorState } from "@/components/layout/page-error-state";

type ApplicationsErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export function ApplicationsErrorState({
  message = "We couldn't load your applications. Please try again.",
  onRetry,
}: ApplicationsErrorStateProps) {
  return (
    <PageErrorState
      description={message}
      action={
        onRetry ? (
          <Button variant="outline" onClick={onRetry}>
            Try again
          </Button>
        ) : undefined
      }
    />
  );
}
