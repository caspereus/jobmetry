import type { CreateApplicationInput } from "@/lib/applications/schemas";
import type { JobApplicationWithCompany } from "@/types/applications";

export async function fetchApplications(): Promise<JobApplicationWithCompany[]> {
  const response = await fetch("/api/applications");

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to fetch applications");
  }

  const data = (await response.json()) as {
    applications: JobApplicationWithCompany[];
  };
  return data.applications;
}

export async function createApplication(
  input: CreateApplicationInput,
): Promise<JobApplicationWithCompany> {
  const response = await fetch("/api/applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const payload = (await response.json().catch(() => null)) as {
    application?: JobApplicationWithCompany;
    error?: string;
    issues?: { formErrors?: string[]; fieldErrors?: Record<string, string[]> };
  } | null;

  if (!response.ok) {
    throw new Error(
      payload?.issues?.formErrors?.[0] ??
        payload?.error ??
        "Failed to create application",
    );
  }

  if (!payload?.application) {
    throw new Error("Failed to create application");
  }

  return payload.application;
}

export async function deleteApplication(applicationId: string): Promise<void> {
  const response = await fetch(`/api/applications/${applicationId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    throw new Error(payload?.error ?? "Failed to delete application");
  }
}

export type ArchiveApplicationsResult = {
  archivedIds: string[];
  archivedCount: number;
};

export async function archiveApplications(
  input: { all: true } | { ids: string[] },
): Promise<ArchiveApplicationsResult> {
  const response = await fetch("/api/applications/archive", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  const payload = (await response.json().catch(() => null)) as {
    archivedIds?: string[];
    archivedCount?: number;
    error?: string;
  } | null;

  if (!response.ok) {
    throw new Error(payload?.error ?? "Failed to archive applications");
  }

  return {
    archivedIds: payload?.archivedIds ?? [],
    archivedCount: payload?.archivedCount ?? 0,
  };
}

export type ImportApplicationsResult = {
  imported: JobApplicationWithCompany[];
  failed: { index: number; message: string }[];
  importedCount: number;
  failedCount: number;
};

export async function importApplications(
  inputs: CreateApplicationInput[],
): Promise<ImportApplicationsResult> {
  const response = await fetch("/api/applications/import", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ applications: inputs }),
  });

  const payload = (await response.json().catch(() => null)) as {
    imported?: JobApplicationWithCompany[];
    failed?: { index: number; message: string }[];
    importedCount?: number;
    failedCount?: number;
    error?: string;
    issues?: { formErrors?: string[] };
  } | null;

  if (!response.ok) {
    throw new Error(
      payload?.issues?.formErrors?.[0] ??
        payload?.error ??
        "Failed to import applications",
    );
  }

  return {
    imported: payload?.imported ?? [],
    failed: payload?.failed ?? [],
    importedCount: payload?.importedCount ?? 0,
    failedCount: payload?.failedCount ?? 0,
  };
}
