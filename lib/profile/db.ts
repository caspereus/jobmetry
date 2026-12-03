import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  ProfileEducationInput,
  ProfileExperienceInput,
  UpsertPublicProfileInput,
} from "@/lib/profile/schemas";
import type {
  OwnerPublicProfile,
  ProfileEducation,
  ProfileExperience,
  ProfileLink,
  SharedPublicProfile,
} from "@/types/profile";

type PublicProfileRow = {
  user_id: string;
  username: string;
  display_name: string;
  headline: string;
  bio: string;
  avatar_url: string | null;
  links: unknown;
  skills: string[] | null;
  featured_cv_id: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

type ExperienceRow = {
  id: string;
  user_id: string;
  company: string;
  title: string;
  location: string;
  start_date: string;
  end_date: string;
  description: string;
  sort_order: number;
};

type EducationRow = {
  id: string;
  user_id: string;
  school: string;
  degree: string;
  location: string;
  start_date: string;
  end_date: string;
  description: string;
  sort_order: number;
};

type SharedProfileRow = {
  username: string;
  display_name: string;
  headline: string;
  bio: string;
  avatar_url: string | null;
  links: unknown;
  skills: string[] | null;
  featured_cv_share_token: string | null;
  featured_cv_title: string | null;
  experience: unknown;
  education: unknown;
  updated_at: string;
};

function parseLinks(value: unknown): ProfileLink[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }
      const record = item as Record<string, unknown>;
      const label = typeof record.label === "string" ? record.label : "";
      const url = typeof record.url === "string" ? record.url : "";
      if (!label || !url) {
        return null;
      }
      return { label, url };
    })
    .filter((item): item is ProfileLink => item !== null);
}

function mapExperience(row: ExperienceRow): ProfileExperience {
  return {
    id: row.id,
    company: row.company,
    title: row.title,
    location: row.location,
    startDate: row.start_date,
    endDate: row.end_date,
    description: row.description,
    sortOrder: row.sort_order,
  };
}

function mapEducation(row: EducationRow): ProfileEducation {
  return {
    id: row.id,
    school: row.school,
    degree: row.degree,
    location: row.location,
    startDate: row.start_date,
    endDate: row.end_date,
    description: row.description,
    sortOrder: row.sort_order,
  };
}

function parseExperienceList(value: unknown): ProfileExperience[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }
      const record = item as Record<string, unknown>;
      const id = typeof record.id === "string" ? record.id : null;
      if (!id) {
        return null;
      }
      return {
        id,
        company: typeof record.company === "string" ? record.company : "",
        title: typeof record.title === "string" ? record.title : "",
        location: typeof record.location === "string" ? record.location : "",
        startDate: typeof record.startDate === "string" ? record.startDate : "",
        endDate: typeof record.endDate === "string" ? record.endDate : "",
        description:
          typeof record.description === "string" ? record.description : "",
        sortOrder:
          typeof record.sortOrder === "number" ? record.sortOrder : 0,
      };
    })
    .filter((item): item is ProfileExperience => item !== null);
}

function parseEducationList(value: unknown): ProfileEducation[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== "object") {
        return null;
      }
      const record = item as Record<string, unknown>;
      const id = typeof record.id === "string" ? record.id : null;
      if (!id) {
        return null;
      }
      return {
        id,
        school: typeof record.school === "string" ? record.school : "",
        degree: typeof record.degree === "string" ? record.degree : "",
        location: typeof record.location === "string" ? record.location : "",
        startDate: typeof record.startDate === "string" ? record.startDate : "",
        endDate: typeof record.endDate === "string" ? record.endDate : "",
        description:
          typeof record.description === "string" ? record.description : "",
        sortOrder:
          typeof record.sortOrder === "number" ? record.sortOrder : 0,
      };
    })
    .filter((item): item is ProfileEducation => item !== null);
}

export async function fetchOwnerPublicProfile(
  supabase: SupabaseClient,
  userId: string,
): Promise<OwnerPublicProfile | null> {
  const { data: profile, error } = await supabase
    .from("public_profiles")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!profile) {
    return null;
  }

  const row = profile as PublicProfileRow;

  const [experienceResult, educationResult] = await Promise.all([
    supabase
      .from("public_profile_experience")
      .select("*")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
    supabase
      .from("public_profile_education")
      .select("*")
      .eq("user_id", userId)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true }),
  ]);

  if (experienceResult.error) {
    throw new Error(experienceResult.error.message);
  }
  if (educationResult.error) {
    throw new Error(educationResult.error.message);
  }

  return {
    userId: row.user_id,
    username: row.username,
    displayName: row.display_name,
    headline: row.headline,
    bio: row.bio,
    avatarUrl: row.avatar_url,
    links: parseLinks(row.links),
    skills: row.skills ?? [],
    featuredCvId: row.featured_cv_id,
    isPublished: row.is_published,
    experience: ((experienceResult.data ?? []) as ExperienceRow[]).map(
      mapExperience,
    ),
    education: ((educationResult.data ?? []) as EducationRow[]).map(
      mapEducation,
    ),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function assertFeaturedCvOwnedAndShared(
  supabase: SupabaseClient,
  userId: string,
  featuredCvId: string | null,
) {
  if (!featuredCvId) {
    return;
  }

  const { data, error } = await supabase
    .from("user_cvs")
    .select("id, share_token")
    .eq("id", featuredCvId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Featured CV not found");
  }

  if (!data.share_token) {
    throw new Error("Featured CV must have sharing enabled");
  }
}

async function replaceExperience(
  supabase: SupabaseClient,
  userId: string,
  items: ProfileExperienceInput[],
) {
  const { error: deleteError } = await supabase
    .from("public_profile_experience")
    .delete()
    .eq("user_id", userId);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (items.length === 0) {
    return;
  }

  const { error: insertError } = await supabase
    .from("public_profile_experience")
    .insert(
      items.map((item, index) => ({
        ...(item.id ? { id: item.id } : {}),
        user_id: userId,
        company: item.company,
        title: item.title,
        location: item.location,
        start_date: item.startDate,
        end_date: item.endDate,
        description: item.description,
        sort_order: index,
      })),
    );

  if (insertError) {
    throw new Error(insertError.message);
  }
}

async function replaceEducation(
  supabase: SupabaseClient,
  userId: string,
  items: ProfileEducationInput[],
) {
  const { error: deleteError } = await supabase
    .from("public_profile_education")
    .delete()
    .eq("user_id", userId);

  if (deleteError) {
    throw new Error(deleteError.message);
  }

  if (items.length === 0) {
    return;
  }

  const { error: insertError } = await supabase
    .from("public_profile_education")
    .insert(
      items.map((item, index) => ({
        ...(item.id ? { id: item.id } : {}),
        user_id: userId,
        school: item.school,
        degree: item.degree,
        location: item.location,
        start_date: item.startDate,
        end_date: item.endDate,
        description: item.description,
        sort_order: index,
      })),
    );

  if (insertError) {
    throw new Error(insertError.message);
  }
}

export async function upsertOwnerPublicProfile(
  supabase: SupabaseClient,
  userId: string,
  input: UpsertPublicProfileInput,
): Promise<OwnerPublicProfile> {
  await assertFeaturedCvOwnedAndShared(supabase, userId, input.featuredCvId);

  const { error: upsertError } = await supabase.from("public_profiles").upsert(
    {
      user_id: userId,
      username: input.username,
      display_name: input.displayName.trim() || input.username,
      headline: input.headline,
      bio: input.bio,
      avatar_url: input.avatarUrl ?? null,
      links: input.links,
      skills: input.skills,
      featured_cv_id: input.featuredCvId,
      is_published: input.isPublished,
    },
    { onConflict: "user_id" },
  );

  if (upsertError) {
    if (upsertError.code === "23505") {
      throw new Error("Username is already taken");
    }
    throw new Error(upsertError.message);
  }

  await replaceExperience(supabase, userId, input.experience);
  await replaceEducation(supabase, userId, input.education);

  const profile = await fetchOwnerPublicProfile(supabase, userId);
  if (!profile) {
    throw new Error("Failed to load profile after save");
  }

  return profile;
}

/**
 * Look up a published public profile by username via RPC.
 */
export async function fetchSharedPublicProfileByUsername(
  supabase: SupabaseClient,
  username: string,
): Promise<SharedPublicProfile | null> {
  const normalized = username.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  const { data, error } = await supabase.rpc(
    "get_public_profile_by_username",
    { p_username: normalized },
  );

  if (error) {
    console.error("[profile] get_public_profile_by_username failed:", error.message);
    throw new Error(error.message);
  }

  const row = Array.isArray(data)
    ? (data[0] as SharedProfileRow | undefined)
    : (data as SharedProfileRow | null);

  if (!row?.username) {
    return null;
  }

  return {
    username: row.username,
    displayName: row.display_name,
    headline: row.headline,
    bio: row.bio,
    avatarUrl: row.avatar_url,
    links: parseLinks(row.links),
    skills: row.skills ?? [],
    featuredCvShareToken: row.featured_cv_share_token,
    featuredCvTitle: row.featured_cv_title,
    experience: parseExperienceList(row.experience),
    education: parseEducationList(row.education),
    updatedAt: row.updated_at,
  };
}
