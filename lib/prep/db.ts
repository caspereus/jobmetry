import type { SupabaseClient } from "@supabase/supabase-js";

import type { InterviewQuestionSlug } from "@/data/interview-questions";
import type {
  CreateAnswerBankItemInput,
  UpdateAnswerBankItemInput,
} from "@/lib/prep/schemas";
import type { AnswerBankItem } from "@/types/prep";

type AnswerBankItemRow = {
  id: string;
  user_id: string;
  question_en: string;
  question_id: string;
  content_en: string;
  content_id: string;
  template_slug: InterviewQuestionSlug | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

function mapAnswerBankItem(row: AnswerBankItemRow): AnswerBankItem {
  return {
    id: row.id,
    userId: row.user_id,
    questionEn: row.question_en,
    questionId: row.question_id,
    contentEn: row.content_en,
    contentId: row.content_id,
    templateSlug: row.template_slug,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function getNextSortOrder(
  supabase: SupabaseClient,
  userId: string,
): Promise<number> {
  const { data, error } = await supabase
    .from("user_answer_bank_items")
    .select("sort_order")
    .eq("user_id", userId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? data.sort_order + 1 : 0;
}

export async function fetchAnswerBankItems(
  supabase: SupabaseClient,
  userId: string,
): Promise<AnswerBankItem[]> {
  const { data, error } = await supabase
    .from("user_answer_bank_items")
    .select("*")
    .eq("user_id", userId)
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as AnswerBankItemRow[]).map(mapAnswerBankItem);
}

export async function createAnswerBankItem(
  supabase: SupabaseClient,
  userId: string,
  input: CreateAnswerBankItemInput,
): Promise<AnswerBankItem> {
  const sortOrder = await getNextSortOrder(supabase, userId);

  const { data, error } = await supabase
    .from("user_answer_bank_items")
    .insert({
      user_id: userId,
      question_en: input.questionEn ?? "",
      question_id: input.questionId ?? "",
      content_en: input.contentEn ?? "",
      content_id: input.contentId ?? "",
      template_slug: input.templateSlug ?? null,
      sort_order: sortOrder,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapAnswerBankItem(data as AnswerBankItemRow);
}

export async function updateAnswerBankItem(
  supabase: SupabaseClient,
  userId: string,
  itemId: string,
  input: UpdateAnswerBankItemInput,
): Promise<AnswerBankItem> {
  const payload: Record<string, string> = {};

  if (input.questionEn !== undefined) payload.question_en = input.questionEn;
  if (input.questionId !== undefined) payload.question_id = input.questionId;
  if (input.contentEn !== undefined) payload.content_en = input.contentEn;
  if (input.contentId !== undefined) payload.content_id = input.contentId;

  const { data, error } = await supabase
    .from("user_answer_bank_items")
    .update(payload)
    .eq("id", itemId)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Answer not found");
  }

  return mapAnswerBankItem(data as AnswerBankItemRow);
}

export async function deleteAnswerBankItem(
  supabase: SupabaseClient,
  userId: string,
  itemId: string,
): Promise<void> {
  const { error } = await supabase
    .from("user_answer_bank_items")
    .delete()
    .eq("id", itemId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}
