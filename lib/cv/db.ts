import { randomBytes } from "node:crypto";

import type { SupabaseClient } from "@supabase/supabase-js";

import {
  extractCvPreview,
  normalizeCvContent,
} from "@/lib/cv/defaults";
import type { CreateCvInput, UpdateCvInput } from "@/lib/cv/schemas";
import {
  createCvContentFromTemplate,
  DEFAULT_CV_TEMPLATE_SLUG,
  isCvTemplateSlug,
} from "@/lib/cv/templates";
import type { SharedCv, UserCv, UserCvSummary } from "@/types/cv";

type UserCvRow = {
  id: string;
  user_id: string;
  title: string;
  content: unknown;
  share_token: string | null;
  created_at: string;
  updated_at: string;
};

type SharedCvRow = {
  title: string;
  content: unknown;
  updated_at: string;
};

function mapUserCv(row: UserCvRow): UserCv {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    content: normalizeCvContent(row.content),
    shareToken: row.share_token ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapUserCvSummary(row: UserCvRow): UserCvSummary {
  const content = normalizeCvContent(row.content);
  return {
    id: row.id,
    title: row.title,
    preview: extractCvPreview(content),
    doc: content.doc,
    ...(content.templateSlug ? { templateSlug: content.templateSlug } : {}),
    shareToken: row.share_token ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function createShareToken() {
  return randomBytes(18).toString("base64url");
}

export async function fetchUserCvs(
  supabase: SupabaseClient,
  userId: string,
): Promise<UserCvSummary[]> {
  const { data, error } = await supabase
    .from("user_cvs")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as UserCvRow[]).map(mapUserCvSummary);
}

export async function fetchUserCvById(
  supabase: SupabaseClient,
  userId: string,
  cvId: string,
): Promise<UserCv | null> {
  const { data, error } = await supabase
    .from("user_cvs")
    .select("*")
    .eq("id", cvId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return null;
  }

  return mapUserCv(data as UserCvRow);
}

export async function createUserCv(
  supabase: SupabaseClient,
  userId: string,
  input: CreateCvInput,
): Promise<UserCv> {
  const content = input.content
    ? normalizeCvContent(input.content)
    : createCvContentFromTemplate(
        isCvTemplateSlug(input.templateSlug)
          ? input.templateSlug
          : DEFAULT_CV_TEMPLATE_SLUG,
      );

  const { data, error } = await supabase
    .from("user_cvs")
    .insert({
      user_id: userId,
      title: input.title?.trim() || "Untitled CV",
      content,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapUserCv(data as UserCvRow);
}

export async function updateUserCv(
  supabase: SupabaseClient,
  userId: string,
  cvId: string,
  input: UpdateCvInput,
): Promise<UserCv> {
  const payload: Record<string, unknown> = {};

  if (input.title !== undefined) {
    payload.title = input.title.trim();
  }

  if (input.content !== undefined) {
    payload.content = normalizeCvContent(input.content);
  }

  const { data, error } = await supabase
    .from("user_cvs")
    .update(payload)
    .eq("id", cvId)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("CV not found");
  }

  return mapUserCv(data as UserCvRow);
}

export async function deleteUserCv(
  supabase: SupabaseClient,
  userId: string,
  cvId: string,
): Promise<void> {
  const { error } = await supabase
    .from("user_cvs")
    .delete()
    .eq("id", cvId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function enableCvShare(
  supabase: SupabaseClient,
  userId: string,
  cvId: string,
): Promise<UserCv> {
  const existing = await fetchUserCvById(supabase, userId, cvId);

  if (!existing) {
    throw new Error("CV not found");
  }

  if (existing.shareToken) {
    return existing;
  }

  const { data, error } = await supabase
    .from("user_cvs")
    .update({ share_token: createShareToken() })
    .eq("id", cvId)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("CV not found");
  }

  return mapUserCv(data as UserCvRow);
}

export async function disableCvShare(
  supabase: SupabaseClient,
  userId: string,
  cvId: string,
): Promise<UserCv> {
  const { data, error } = await supabase
    .from("user_cvs")
    .update({ share_token: null })
    .eq("id", cvId)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("CV not found");
  }

  return mapUserCv(data as UserCvRow);
}

/**
 * Look up a shared CV by opaque token via RPC (works with the publishable key).
 */
export async function fetchSharedCvByToken(
  supabase: SupabaseClient,
  token: string,
): Promise<SharedCv | null> {
  const normalized = token.trim();
  if (!normalized) {
    return null;
  }

  const { data, error } = await supabase.rpc("get_shared_cv_by_token", {
    p_token: normalized,
  });

  if (error) {
    throw new Error(error.message);
  }

  const row = Array.isArray(data)
    ? (data[0] as SharedCvRow | undefined)
    : (data as SharedCvRow | null);

  if (!row) {
    return null;
  }

  return {
    title: row.title,
    content: normalizeCvContent(row.content),
    updatedAt: row.updated_at,
  };
}
