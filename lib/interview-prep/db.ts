import type { SupabaseClient } from "@supabase/supabase-js";

import { resolvePrepData } from "@/lib/interview-prep/defaults";
import type { UpdateInterviewPrepInput } from "@/lib/interview-prep/schemas";
import { fetchUserApplicationById } from "@/lib/applications/db";
import { fetchInterviewStageById, updateInterviewStage } from "@/lib/interviews/db";
import { fetchAnswerBankItems } from "@/lib/prep/db";
import type { InterviewPrepData, InterviewPrepPageData } from "@/types/interview-prep";
import type { Translator } from "@/lib/i18n";

function parsePrepData(value: unknown): InterviewPrepData | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }

  return value as InterviewPrepData;
}

export async function fetchInterviewPrepPageData(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
  stageId: string,
  t: Translator,
): Promise<InterviewPrepPageData | null> {
  const [application, stage, answerBankItems] = await Promise.all([
    fetchUserApplicationById(supabase, userId, applicationId),
    fetchInterviewStageById(supabase, userId, stageId),
    fetchAnswerBankItems(supabase, userId).catch(() => []),
  ]);

  if (!application || !stage || stage.applicationId !== applicationId) {
    return null;
  }

  const { data: companyRow, error: companyError } = await supabase
    .from("companies")
    .select("research_notes")
    .eq("id", application.companyId)
    .eq("user_id", userId)
    .maybeSingle();

  if (companyError) {
    throw new Error(companyError.message);
  }

  const storedPrepData = parsePrepData(stage.prepData);

  return {
    stage,
    application,
    answerBankItems,
    prepData: resolvePrepData(storedPrepData, stage.stageType, t),
    companyResearchNotes:
      (companyRow?.research_notes as string | null | undefined) ?? null,
  };
}

export async function updateInterviewPrep(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
  stageId: string,
  input: UpdateInterviewPrepInput,
  t: Translator,
): Promise<InterviewPrepPageData> {
  const stage = await fetchInterviewStageById(supabase, userId, stageId);
  if (!stage || stage.applicationId !== applicationId) {
    throw new Error("Interview stage not found");
  }

  if (input.prepData !== undefined) {
    await updateInterviewStage(supabase, userId, stageId, {
      prepData: input.prepData,
    });
  }

  if (input.companyResearchNotes !== undefined) {
    const application = await fetchUserApplicationById(
      supabase,
      userId,
      applicationId,
    );

    if (!application) {
      throw new Error("Application not found");
    }

    const { error } = await supabase
      .from("companies")
      .update({ research_notes: input.companyResearchNotes })
      .eq("id", application.companyId)
      .eq("user_id", userId);

    if (error) {
      throw new Error(error.message);
    }
  }

  const refreshed = await fetchInterviewPrepPageData(
    supabase,
    userId,
    applicationId,
    stageId,
    t,
  );

  if (!refreshed) {
    throw new Error("Interview stage not found");
  }

  return refreshed;
}
