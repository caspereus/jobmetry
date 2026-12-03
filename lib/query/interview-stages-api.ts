import type {
  CreateInterviewReminderInput,
  CreateInterviewStageInput,
  UpdateInterviewStageInput,
} from "@/lib/interviews/schemas";
import type {
  InterviewStageStatus,
  InterviewStageWithReminders,
} from "@/types/interviews";

async function parseError(response: Response, fallback: string): Promise<never> {
  const payload = (await response.json().catch(() => null)) as {
    error?: string;
  } | null;
  throw new Error(payload?.error ?? fallback);
}

export async function fetchInterviewStages(
  applicationId: string,
): Promise<InterviewStageWithReminders[]> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages`,
  );

  if (!response.ok) {
    return parseError(response, "Failed to fetch interview stages");
  }

  const data = (await response.json()) as {
    stages: InterviewStageWithReminders[];
  };
  return data.stages;
}

export async function createInterviewStage(
  applicationId: string,
  input: CreateInterviewStageInput,
): Promise<void> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    },
  );

  if (!response.ok) {
    return parseError(response, "Failed to save stage");
  }
}

export async function updateInterviewStage(
  applicationId: string,
  stageId: string,
  input: UpdateInterviewStageInput,
): Promise<void> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages/${stageId}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    },
  );

  if (!response.ok) {
    return parseError(response, "Failed to save stage");
  }
}

export async function updateInterviewStageStatus(
  applicationId: string,
  stageId: string,
  status: InterviewStageStatus,
): Promise<void> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages/${stageId}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    },
  );

  if (!response.ok) {
    return parseError(response, "Failed to update stage status");
  }
}

export async function deleteInterviewStage(
  applicationId: string,
  stageId: string,
): Promise<void> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages/${stageId}`,
    { method: "DELETE" },
  );

  if (!response.ok) {
    return parseError(response, "Failed to delete interview stage");
  }
}

export async function reorderInterviewStages(
  applicationId: string,
  stageIds: string[],
): Promise<void> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stageIds }),
    },
  );

  if (!response.ok) {
    return parseError(response, "Failed to reorder interview stages");
  }
}

export async function createInterviewReminder(
  applicationId: string,
  stageId: string,
  input: CreateInterviewReminderInput,
): Promise<void> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages/${stageId}/reminders`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    },
  );

  if (!response.ok) {
    return parseError(response, "Failed to schedule reminder");
  }
}

export async function dismissInterviewReminder(reminderId: string): Promise<void> {
  const response = await fetch(`/api/interview-reminders/${reminderId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    return parseError(response, "Failed to dismiss reminder");
  }
}
