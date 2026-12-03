import type { AnalyticsParams } from "@/lib/analytics/params";

export const queryKeys = {
  dashboard: {
    all: ["dashboard"] as const,
  },
  admin: {
    metrics: ["admin", "metrics"] as const,
  },
  analytics: {
    byParams: (params: AnalyticsParams) => ["analytics", params] as const,
  },
  calendar: {
    byMonth: (month: string) => ["calendar", month] as const,
  },
  applications: {
    all: ["applications"] as const,
    detail: (id: string) => ["applications", id] as const,
  },
  interviewStages: {
    byApplication: (applicationId: string) =>
      ["interview-stages", applicationId] as const,
  },
  cvs: {
    all: ["cvs"] as const,
    detail: (id: string) => ["cvs", id] as const,
  },
  publicProfile: {
    owner: ["public-profile", "owner"] as const,
  },
  prep: {
    answers: ["prep", "answers"] as const,
  },
  interviewPrep: {
    detail: (applicationId: string, stageId: string) =>
      ["interview-prep", applicationId, stageId] as const,
  },
} as const;

export const applicationMutations = {
  create: ["applications", "create"] as const,
  updateStatus: ["applications", "update-status"] as const,
  archive: ["applications", "archive"] as const,
  delete: ["applications", "delete"] as const,
} as const;

export function interviewStageMutations(applicationId: string) {
  const base = queryKeys.interviewStages.byApplication(applicationId);

  return {
    all: base,
    updateStatus: [...base, "update-status"] as const,
    delete: [...base, "delete"] as const,
    reorder: [...base, "reorder"] as const,
    create: [...base, "create"] as const,
    update: [...base, "update"] as const,
    createReminder: [...base, "create-reminder"] as const,
  };
}
