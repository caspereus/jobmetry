"use client";

import Link from "next/link";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import {
  CalendarDays,
  Clock3,
  Flag,
  GripVertical,
  MoreHorizontal,
} from "lucide-react";

import { ApplicationStatusBadge } from "@/components/applications/application-status-badge";
import { TableMenu } from "@/components/motion/table/table-menu";
import {
  KANBAN_COLUMN_DEFINITIONS,
  getKanbanColumn,
  getKanbanColumnForStatus,
  type KanbanColumnId,
} from "@/lib/applications/kanban";
import {
  formatAppliedDate,
  formatNextActivity,
  formatPriority,
} from "@/lib/applications/search";
import type { ApplicationTableRow } from "@/types/applications";
import { cn } from "@/lib/utils";

export function getKanbanCardId(applicationId: string) {
  return `card:${applicationId}`;
}

export function getKanbanColumnDroppableId(columnId: KanbanColumnId) {
  return `column:${columnId}`;
}

export function parseKanbanDragId(id: string | number) {
  const value = String(id);

  if (value.startsWith("card:")) {
    return { type: "card" as const, applicationId: value.slice(5) };
  }

  if (value.startsWith("column:")) {
    return { type: "column" as const, columnId: value.slice(7) as KanbanColumnId };
  }

  return null;
}

type KanbanCardProps = {
  row: ApplicationTableRow;
  isDragging?: boolean;
  isPending?: boolean;
  onMoveToColumn: (applicationId: string, columnId: KanbanColumnId) => void;
};

export function KanbanCard({
  row,
  isDragging = false,
  isPending = false,
  onMoveToColumn,
}: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging: isDraggingLocal } =
    useDraggable({
      id: getKanbanCardId(row.id),
      data: {
        type: "card",
        applicationId: row.id,
        columnId: getKanbanColumnForStatus(row.currentStatus),
      },
    });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  const currentColumnId = getKanbanColumnForStatus(row.currentStatus);
  const currentColumn = getKanbanColumn(currentColumnId);
  const nextActivity = formatNextActivity(row.nextActivity);
  const appliedDate = formatAppliedDate(row.appliedDate);
  const priority = formatPriority(row.priority);
  const showStatusBadge =
    row.currentStatus !== currentColumn.ingressStatus;
  const moveMenuItems = KANBAN_COLUMN_DEFINITIONS.filter(
    (column) => column.id !== currentColumnId,
  ).map((column) => ({
    label: column.label,
    onSelect: () => onMoveToColumn(row.id, column.id),
  }));

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={cn(
        "group rounded-lg border border-border/60 bg-background p-3 shadow-xs transition-opacity hover:border-border",
        (isDragging || isDraggingLocal) && "opacity-40",
        isPending && "opacity-70",
      )}
      aria-busy={isPending}
    >
      <div className="flex items-start gap-1.5">
        <button
          type="button"
          className="mt-0.5 shrink-0 rounded-md p-0.5 text-muted-foreground/40 opacity-0 transition-opacity hover:bg-muted hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 group-hover:opacity-100"
          aria-label={`Drag ${row.position} at ${row.companyName}`}
          {...listeners}
          {...attributes}
        >
          <GripVertical className="size-3.5" aria-hidden />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 space-y-0.5">
              <Link
                href={row.href}
                className="block text-lg font-semibold leading-snug text-foreground hover:text-primary hover:underline"
              >
                {row.position}
              </Link>
              <p className="truncate text-xs text-muted-foreground">
                {row.companyName}
              </p>
            </div>

            {moveMenuItems.length > 0 ? (
              <TableMenu
                ariaLabel={`Move ${row.position} at ${row.companyName} to another column`}
                trigger={<MoreHorizontal className="size-3.5" aria-hidden />}
                triggerClassName="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-md text-muted-foreground/50 opacity-100 transition-opacity hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 sm:size-8 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                items={moveMenuItems}
              />
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            {row.priority != null ? (
              <span className="inline-flex items-center gap-1">
                <Flag className="size-3 shrink-0" aria-hidden />
                <span className="text-foreground">{priority}</span>
              </span>
            ) : null}
            {row.appliedDate ? (
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="size-3 shrink-0" aria-hidden />
                <span className="text-foreground">{appliedDate}</span>
              </span>
            ) : null}
            {row.nextActivity ? (
              <span className="inline-flex min-w-0 items-center gap-1">
                <Clock3 className="size-3 shrink-0" aria-hidden />
                <span className="truncate text-foreground">{nextActivity}</span>
              </span>
            ) : null}
          </div>

          {showStatusBadge ? (
            <div className="mt-2">
              <ApplicationStatusBadge status={row.currentStatus} />
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

type KanbanCardPreviewProps = {
  row: ApplicationTableRow;
};

export function KanbanCardPreview({ row }: KanbanCardPreviewProps) {
  return (
    <article className="w-64 max-w-[calc(100%-2rem)] rounded-lg border border-primary/30 bg-background p-3 shadow-md">
      <div className="space-y-0.5">
        <p className="truncate text-lg font-semibold text-foreground">
          {row.position}
        </p>
        <p className="truncate text-xs text-muted-foreground">{row.companyName}</p>
      </div>
    </article>
  );
}
