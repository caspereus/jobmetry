import type { ApplicationStatus, JobApplicationWithCompany } from "@/types/applications";

type UpdateApplicationStatusResponse = {
  application: JobApplicationWithCompany;
};

export async function updateApplicationStatus(
  applicationId: string,
  currentStatus: ApplicationStatus,
): Promise<JobApplicationWithCompany> {
  const response = await fetch(`/api/applications/${applicationId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ currentStatus }),
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to update application status");
  }

  const data = (await response.json()) as UpdateApplicationStatusResponse;
  return data.application;
}
