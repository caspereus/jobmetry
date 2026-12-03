"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  closestCorners,
  type DragEndEvent,
  type DragStartEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { KanbanColumn } from "@/components/applications/kanban-column";
import {
  KanbanCardPreview,
  parseKanbanDragId,
} from "@/components/applications/kanban-card";
import {
  KANBAN_COLUMN_DEFINITIONS,
  getKanbanColumnForStatus,
  resolveStatusForColumnMove,
  type KanbanColumnId,
} from "@/lib/applications/kanban";
import type { ApplicationTableRow } from "@/types/applications";

type ApplicationsKanbanProps = {
  rows: ApplicationTableRow[];
  pendingIds: ReadonlySet<string>;
  onStatusChange: (
    applicationId: string,
    columnId: KanbanColumnId,
  ) => Promise<void>;
};

export function ApplicationsKanban({
  rows,
  pendingIds,
  onStatusChange,
}: ApplicationsKanbanProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 6 },
    }),
    useSensor(KeyboardSensor),
  );

  const rowsByColumn = useMemo(() => {
    const grouped = new Map<KanbanColumnId, ApplicationTableRow[]>(
      KANBAN_COLUMN_DEFINITIONS.map((column) => [column.id, []]),
    );

    for (const row of rows) {
      const columnId = getKanbanColumnForStatus(row.currentStatus);
      grouped.get(columnId)?.push(row);
    }

    return grouped;
  }, [rows]);

  const activeRow = activeCardId
    ? rows.find((row) => row.id === activeCardId) ?? null
    : null;

  const resolveTargetColumnId = (
    overId: string | number,
    rowsList: ApplicationTableRow[],
  ): KanbanColumnId | null => {
    const parsed = parseKanbanDragId(overId);

    if (!parsed) {
      return null;
    }

    if (parsed.type === "column") {
      return parsed.columnId;
    }

    const targetRow = rowsList.find((row) => row.id === parsed.applicationId);
    return targetRow ? getKanbanColumnForStatus(targetRow.currentStatus) : null;
  };

  const handleMoveToColumn = async (
    applicationId: string,
    columnId: KanbanColumnId,
  ) => {
    await onStatusChange(applicationId, columnId);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const parsed = parseKanbanDragId(event.active.id);
    if (parsed?.type === "card") {
      setActiveCardId(parsed.applicationId);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveCardId(null);

    const { active, over } = event;
    if (!over) {
      return;
    }

    const activeParsed = parseKanbanDragId(active.id);
    if (activeParsed?.type !== "card") {
      return;
    }

    const targetColumnId = resolveTargetColumnId(over.id, rows);
    if (!targetColumnId) {
      return;
    }

    const activeRowData = rows.find((row) => row.id === activeParsed.applicationId);
    if (!activeRowData) {
      return;
    }

    const nextStatus = resolveStatusForColumnMove(
      activeRowData.currentStatus,
      targetColumnId,
    );

    if (nextStatus === activeRowData.currentStatus) {
      return;
    }

    await onStatusChange(activeParsed.applicationId, targetColumnId);
  };

  const handleDragCancel = () => {
    setActiveCardId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="min-w-0 max-w-full overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1.5">
        <div className="flex w-max min-w-full gap-3">
          {KANBAN_COLUMN_DEFINITIONS.map((column) => (
            <KanbanColumn
              key={column.id}
              column={column}
              rows={rowsByColumn.get(column.id) ?? []}
              pendingIds={pendingIds}
              onMoveToColumn={handleMoveToColumn}
            />
          ))}
        </div>
      </div>

      <DragOverlay dropAnimation={null}>
        {activeRow ? <KanbanCardPreview row={activeRow} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
