import type { CreateCvInput, UpdateCvInput } from "@/lib/cv/schemas";
import type { UserCv, UserCvSummary } from "@/types/cv";

export type CvShareResponse = {
  item: UserCv;
  shareUrl: string;
};

async function parseError(response: Response, fallback: string): Promise<never> {
  const payload = (await response.json().catch(() => null)) as {
    error?: string;
  } | null;
  throw new Error(payload?.error ?? fallback);
}

export async function fetchCvs(): Promise<UserCvSummary[]> {
  const response = await fetch("/api/cvs");

  if (!response.ok) {
    return parseError(response, "Failed to fetch CVs");
  }

  const data = (await response.json()) as { items: UserCvSummary[] };
  return data.items;
}

export async function fetchCv(id: string): Promise<UserCv> {
  const response = await fetch(`/api/cvs/${id}`);

  if (!response.ok) {
    return parseError(response, "Failed to fetch CV");
  }

  const data = (await response.json()) as { item: UserCv };
  return data.item;
}

export async function createCv(input: CreateCvInput = {}): Promise<UserCv> {
  const response = await fetch("/api/cvs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    return parseError(response, "Failed to create CV");
  }

  const data = (await response.json()) as { item: UserCv };
  return data.item;
}

export async function updateCv(
  id: string,
  input: UpdateCvInput,
): Promise<UserCv> {
  const response = await fetch(`/api/cvs/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    return parseError(response, "Failed to save CV");
  }

  const data = (await response.json()) as { item: UserCv };
  return data.item;
}

export async function deleteCv(id: string): Promise<void> {
  const response = await fetch(`/api/cvs/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    return parseError(response, "Failed to delete CV");
  }
}

export async function enableCvShare(id: string): Promise<CvShareResponse> {
  const response = await fetch(`/api/cvs/${id}/share`, {
    method: "POST",
  });

  if (!response.ok) {
    return parseError(response, "Failed to enable share link");
  }

  return (await response.json()) as CvShareResponse;
}

export async function disableCvShare(id: string): Promise<UserCv> {
  const response = await fetch(`/api/cvs/${id}/share`, {
    method: "DELETE",
  });

  if (!response.ok) {
    return parseError(response, "Failed to disable share link");
  }

  const data = (await response.json()) as { item: UserCv };
  return data.item;
}
