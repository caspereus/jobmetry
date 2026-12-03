"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

import { InterviewStageForm } from "@/components/interviews/interview-stage-form";
import { InterviewTimeline } from "@/components/interviews/interview-timeline";
import { Button } from "@/components/ui/button";
import { useInterviewStages } from "@/hooks/use-interview-stages";
import type { InterviewStageWithReminders } from "@/types/interviews";

type InterviewPipelineProps = {
  applicationId: string;
  initialStages: InterviewStageWithReminders[];
};

export function InterviewPipeline({
  applicationId,
  initialStages,
}: InterviewPipelineProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingStageId, setEditingStageId] = useState<string | null>(null);

  const { data: stages = [], isFetching } = useInterviewStages(
    applicationId,
    initialStages,
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            Interview pipeline
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Track every round from screening through offer discussion.
          </p>
        </div>
        {!isAdding && editingStageId === null ? (
          <Button type="button" size="sm" onClick={() => setIsAdding(true)}>
            <Plus className="size-4" />
            Add stage
          </Button>
        ) : null}
      </div>

      {isAdding ? (
        <InterviewStageForm
          applicationId={applicationId}
          onSaved={() => setIsAdding(false)}
          onCancel={() => setIsAdding(false)}
        />
      ) : null}

      <InterviewTimeline
        applicationId={applicationId}
        stages={stages}
        editingStageId={editingStageId}
        onEditStage={setEditingStageId}
      />

      {isFetching ? (
        <p className="text-xs text-muted-foreground" aria-live="polite">
          Updating pipeline...
        </p>
      ) : null}
    </section>
  );
}
