import type { SupabaseClient } from "@supabase/supabase-js";

import { buildAnalyticsMetrics } from "@/lib/analytics/metrics";
import type { AnalyticsParams } from "@/lib/analytics/params";
import { fetchUserApplications } from "@/lib/applications/db";
import { createTranslator, getMessages, type Translator } from "@/lib/i18n";
import type { AnalyticsData } from "@/types/analytics";
import type { InterviewStage } from "@/types/interviews";

type InterviewStageRow = {
  id: string;
  user_id: string;
  application_id: string;
  name: string;
  stage_type: InterviewStage["stageType"];
  custom_type_label: string | null;
  status: InterviewStage["status"];
  scheduled_at: string | null;
  timezone: string | null;
  duration_minutes: number | null;
  interview_format: InterviewStage["interviewFormat"];
  meeting_link: string | null;
  interviewers: string[];
  preparation_notes: string | null;
  prep_data: InterviewStage["prepData"] | null;
  post_interview_notes: string | null;
  result: string | null;
  next_step: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

function mapInterviewStage(row: InterviewStageRow): InterviewStage {
  return {
    id: row.id,
    userId: row.user_id,
    applicationId: row.application_id,
    name: row.name,
    stageType: row.stage_type,
    customTypeLabel: row.custom_type_label,
    status: row.status,
    scheduledAt: row.scheduled_at,
    timezone: row.timezone,
    durationMinutes: row.duration_minutes,
    interviewFormat: row.interview_format,
    meetingLink: row.meeting_link,
    interviewers: row.interviewers ?? [],
    preparationNotes: row.preparation_notes,
    prepData: row.prep_data ?? {},
    postInterviewNotes: row.post_interview_notes,
    result: row.result,
    nextStep: row.next_step,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function fetchUserInterviewStages(
  supabase: SupabaseClient,
  userId: string,
): Promise<InterviewStage[]> {
  const { data, error } = await supabase
    .from("interview_stages")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as InterviewStageRow[]).map(mapInterviewStage);
}

export function createEmptyAnalyticsData(
  params: AnalyticsParams,
  t: Translator = createTranslator(getMessages("en")),
): AnalyticsData {
  return buildAnalyticsMetrics({
    applications: [],
    interviewStages: [],
    params,
    t,
  });
}

export async function fetchAnalyticsData(
  supabase: SupabaseClient,
  userId: string,
  params: AnalyticsParams,
  t: Translator,
): Promise<AnalyticsData> {
  const [applications, interviewStages] = await Promise.all([
    fetchUserApplications(supabase, userId),
    fetchUserInterviewStages(supabase, userId),
  ]);

  return buildAnalyticsMetrics({
    applications,
    interviewStages,
    params,
    t,
  });
}
