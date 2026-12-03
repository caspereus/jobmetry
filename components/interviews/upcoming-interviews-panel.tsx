import Link from "next/link";
import { CalendarClock } from "lucide-react";

import { UpcomingInterviewCard } from "@/components/interviews/interview-timeline";
import { Button } from "@/components/ui/button";
import type { UpcomingInterviewStage } from "@/types/interviews";

type UpcomingInterviewsPanelProps = {
  stages: UpcomingInterviewStage[];
  title?: string;
  description?: string;
  showViewAll?: boolean;
};

export function UpcomingInterviewsPanel({
  stages,
  title = "Upcoming interviews",
  description = "Your next scheduled conversations across all applications.",
  showViewAll = true,
}: UpcomingInterviewsPanelProps) {
  if (stages.length === 0) {
    return (
      <section className="rounded-xl border border-dashed border-border/60 bg-muted/10 px-5 py-8">
        <div className="flex items-start gap-3">
          <CalendarClock className="mt-0.5 size-5 text-muted-foreground" />
          <div>
            <h2 className="text-base font-semibold text-foreground">{title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              No interviews scheduled. Add stages on an application to see them here.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              nativeButton={false}
              render={<Link href="/applications" />}
            >
              View applications
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
        {showViewAll ? (
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href="/calendar" />}
          >
            View calendar
          </Button>
        ) : null}
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        {stages.map((stage) => (
          <UpcomingInterviewCard key={stage.id} stage={stage} />
        ))}
      </div>
    </section>
  );
}
