"use client";

import { useDroppable } from "@dnd-kit/core";

import {
  KanbanCard,
  getKanbanColumnDroppableId,
} from "@/components/applications/kanban-card";
import type { KanbanColumn } from "@/lib/applications/kanban";
import type { ApplicationTableRow } from "@/types/applications";
import { cn } from "@/lib/utils";
import type { KanbanColumnId } from "@/lib/applications/kanban";

type KanbanColumnProps = {
  column: KanbanColumn;
  rows: ApplicationTableRow[];
  pendingIds: ReadonlySet<string>;
  onMoveToColumn: (applicationId: string, columnId: KanbanColumnId) => void;
};

export function KanbanColumn({
  column,
  rows,
  pendingIds,
  onMoveToColumn,
}: KanbanColumnProps) {
  const { isOver, setNodeRef } = useDroppable({
    id: getKanbanColumnDroppableId(column.id),
    data: {
      type: "column",
      columnId: column.id,
    },
  });

  return (
    <section
      ref={setNodeRef}
      aria-label={`${column.label} column`}
      className={cn(
        "flex min-w-[10rem] flex-1 flex-col rounded-xl border border-border/60 bg-card/70 sm:min-w-[12rem] lg:min-w-[14rem]",
        isOver && "border-primary/40 bg-primary/5",
      )}
    >
      <header className="flex items-center justify-between gap-2 border-b border-border/50 px-3 py-2.5">
        <h3 className="text-base font-semibold text-foreground">{column.label}</h3>
        <span
          className="inline-flex min-w-6 items-center justify-center rounded-full bg-muted px-2 py-0.5 text-xs font-medium tabular-nums text-foreground"
          aria-label={`${rows.length} applications`}
        >
          {rows.length}
        </span>
      </header>

      <div className="flex min-h-28 flex-1 flex-col gap-1.5 p-2">
        {rows.length === 0 ? (
          <p className="px-1 py-6 text-center text-xs text-muted-foreground">
            Drop applications here
          </p>
        ) : (
          rows.map((row) => (
            <KanbanCard
              key={row.id}
              row={row}
              isPending={pendingIds.has(row.id)}
              onMoveToColumn={onMoveToColumn}
            />
          ))
        )}
      </div>
    </section>
  );
}
