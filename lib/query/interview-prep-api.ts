import type { UpdateInterviewPrepInput } from "@/lib/interview-prep/schemas";
import type { InterviewPrepPageData } from "@/types/interview-prep";

async function parseError(response: Response, fallback: string): Promise<never> {
  const payload = (await response.json().catch(() => null)) as {
    error?: string;
  } | null;
  throw new Error(payload?.error ?? fallback);
}

export async function fetchInterviewPrep(
  applicationId: string,
  stageId: string,
): Promise<InterviewPrepPageData> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages/${stageId}/prep`,
  );

  if (!response.ok) {
    return parseError(response, "Failed to fetch interview prep");
  }

  const payload = (await response.json()) as { data: InterviewPrepPageData };
  return payload.data;
}

export async function updateInterviewPrep(
  applicationId: string,
  stageId: string,
  input: UpdateInterviewPrepInput,
): Promise<InterviewPrepPageData> {
  const response = await fetch(
    `/api/applications/${applicationId}/interview-stages/${stageId}/prep`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    },
  );

  if (!response.ok) {
    return parseError(response, "Failed to save interview prep");
  }

  const payload = (await response.json()) as { data: InterviewPrepPageData };
  return payload.data;
}
