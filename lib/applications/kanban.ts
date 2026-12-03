import type { ApplicationStatus } from "@/types/applications";

export const KANBAN_COLUMNS = [
  "wishlist",
  "applied",
  "screening",
  "assessment",
  "interview",
  "waiting",
  "offer",
  "closed",
] as const;

export type KanbanColumnId = (typeof KANBAN_COLUMNS)[number];

export type KanbanColumn = {
  id: KanbanColumnId;
  label: string;
  ingressStatus: ApplicationStatus;
};

export const KANBAN_COLUMN_DEFINITIONS: KanbanColumn[] = [
  { id: "wishlist", label: "Wishlist", ingressStatus: "wishlist" },
  { id: "applied", label: "Applied", ingressStatus: "applied" },
  { id: "screening", label: "Screening", ingressStatus: "screening" },
  { id: "assessment", label: "Assessment", ingressStatus: "assessment" },
  { id: "interview", label: "Interview", ingressStatus: "interviewing" },
  { id: "waiting", label: "Waiting", ingressStatus: "waiting" },
  { id: "offer", label: "Offer", ingressStatus: "offer" },
  { id: "closed", label: "Closed", ingressStatus: "withdrawn" },
];

const STATUS_TO_COLUMN: Record<ApplicationStatus, KanbanColumnId> = {
  wishlist: "wishlist",
  preparing: "wishlist",
  applied: "applied",
  screening: "screening",
  assessment: "assessment",
  interviewing: "interview",
  waiting: "waiting",
  offer: "offer",
  accepted: "closed",
  rejected: "closed",
  ghosted: "closed",
  withdrawn: "closed",
  archived: "closed",
};

const COLUMN_BY_ID = new Map(
  KANBAN_COLUMN_DEFINITIONS.map((column) => [column.id, column]),
);

export function getKanbanColumnForStatus(
  status: ApplicationStatus,
): KanbanColumnId {
  return STATUS_TO_COLUMN[status];
}

export function getKanbanColumn(columnId: KanbanColumnId): KanbanColumn {
  const column = COLUMN_BY_ID.get(columnId);
  if (!column) {
    throw new Error(`Unknown kanban column: ${columnId}`);
  }
  return column;
}

export function resolveStatusForColumnMove(
  currentStatus: ApplicationStatus,
  targetColumnId: KanbanColumnId,
): ApplicationStatus {
  const currentColumnId = getKanbanColumnForStatus(currentStatus);

  if (currentColumnId === targetColumnId) {
    return currentStatus;
  }

  return getKanbanColumn(targetColumnId).ingressStatus;
}
