import type { UpsertPublicProfileInput } from "@/lib/profile/schemas";
import type { OwnerPublicProfile } from "@/types/profile";

export type SavePublicProfileResponse = {
  profile: OwnerPublicProfile;
  shareUrl: string | null;
};

async function parseError(response: Response, fallback: string): Promise<never> {
  const payload = (await response.json().catch(() => null)) as {
    error?: string;
  } | null;
  throw new Error(payload?.error ?? fallback);
}

export async function fetchOwnerProfile(): Promise<OwnerPublicProfile | null> {
  const response = await fetch("/api/profile");

  if (!response.ok) {
    return parseError(response, "Failed to fetch profile");
  }

  const data = (await response.json()) as {
    profile: OwnerPublicProfile | null;
  };
  return data.profile;
}

export async function saveOwnerProfile(
  input: UpsertPublicProfileInput,
): Promise<SavePublicProfileResponse> {
  const response = await fetch("/api/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    return parseError(response, "Failed to save profile");
  }

  return (await response.json()) as SavePublicProfileResponse;
}
