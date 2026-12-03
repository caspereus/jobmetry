import { Button } from "@/components/ui/button";
import { PageEmptyState } from "@/components/layout/page-empty-state";

type ApplicationsEmptyStateProps = {
  onReset?: () => void;
};

export function ApplicationsEmptyState({ onReset }: ApplicationsEmptyStateProps) {
  return (
    <PageEmptyState
      title="No applications match your filters"
      description="Try adjusting your search or filters to see more results."
      action={
        onReset ? (
          <Button variant="outline" onClick={onReset}>
            Reset filters
          </Button>
        ) : undefined
      }
      className="py-12"
    />
  );
}
