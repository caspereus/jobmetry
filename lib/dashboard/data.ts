import type { SupabaseClient } from "@supabase/supabase-js";

import { buildDashboardMetrics } from "@/lib/dashboard/metrics";
import { addDays } from "@/lib/dashboard/dates";
import { fetchUserApplications } from "@/lib/applications/db";
import { fetchUpcomingInterviewStages } from "@/lib/interviews/db";
import type { Translator } from "@/lib/i18n";
import type { DashboardData } from "@/types/dashboard";
import type {
  InterviewReminderWithStage,
  InterviewStage,
  UpcomingInterviewStage,
} from "@/types/interviews";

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

type InterviewReminderWithStageRow = {
  id: string;
  user_id: string;
  stage_id: string;
  remind_at: string;
  message: string | null;
  dismissed_at: string | null;
  created_at: string;
  interview_stages: {
    id: string;
    name: string;
    stage_type: InterviewStage["stageType"];
    custom_type_label: string | null;
    application_id: string;
    job_applications: {
      id: string;
      position: string;
      companies: {
        name: string;
      };
    };
  };
};

type UpcomingInterviewStageRow = InterviewStageRow & {
  job_applications: {
    id: string;
    position: string;
    companies: {
      name: string;
    };
  };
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

function mapUpcomingStage(row: UpcomingInterviewStageRow): UpcomingInterviewStage {
  return {
    ...mapInterviewStage(row),
    application: {
      id: row.job_applications.id,
      position: row.job_applications.position,
      companyName: row.job_applications.companies.name,
    },
  };
}

function mapOverdueReminder(row: InterviewReminderWithStageRow): InterviewReminderWithStage {
  return {
    id: row.id,
    userId: row.user_id,
    stageId: row.stage_id,
    remindAt: row.remind_at,
    message: row.message,
    dismissedAt: row.dismissed_at,
    createdAt: row.created_at,
    stage: {
      id: row.interview_stages.id,
      name: row.interview_stages.name,
      stageType: row.interview_stages.stage_type,
      customTypeLabel: row.interview_stages.custom_type_label,
      applicationId: row.interview_stages.application_id,
      application: {
        id: row.interview_stages.job_applications.id,
        position: row.interview_stages.job_applications.position,
        companyName: row.interview_stages.job_applications.companies.name,
      },
    },
  };
}

async function fetchActiveInterviewStages(
  supabase: SupabaseClient,
  userId: string,
): Promise<InterviewStage[]> {
  const { data, error } = await supabase
    .from("interview_stages")
    .select("*")
    .eq("user_id", userId)
    .in("status", ["scheduled", "pending"]);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as InterviewStageRow[]).map(mapInterviewStage);
}

async function fetchRecentInterviewStages(
  supabase: SupabaseClient,
  userId: string,
  limit = 12,
): Promise<InterviewStage[]> {
  const { data, error } = await supabase
    .from("interview_stages")
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as InterviewStageRow[]).map(mapInterviewStage);
}

async function fetchPrepInterviewStages(
  supabase: SupabaseClient,
  userId: string,
  now: Date,
): Promise<UpcomingInterviewStage[]> {
  const to = addDays(now, 7).toISOString();

  const { data, error } = await supabase
    .from("interview_stages")
    .select(
      `
      *,
      job_applications!inner (
        id,
        position,
        companies (
          name
        )
      )
    `,
    )
    .eq("user_id", userId)
    .in("status", ["scheduled", "pending"])
    .not("scheduled_at", "is", null)
    .gte("scheduled_at", now.toISOString())
    .lte("scheduled_at", to)
    .order("scheduled_at", { ascending: true })
    .limit(10);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as UpcomingInterviewStageRow[]).map(mapUpcomingStage);
}

async function fetchOverdueInterviewReminders(
  supabase: SupabaseClient,
  userId: string,
  now: Date,
): Promise<InterviewReminderWithStage[]> {
  const { data, error } = await supabase
    .from("interview_reminders")
    .select(
      `
      *,
      interview_stages!inner (
        id,
        name,
        stage_type,
        custom_type_label,
        application_id,
        job_applications!inner (
          id,
          position,
          companies (
            name
          )
        )
      )
    `,
    )
    .eq("user_id", userId)
    .is("dismissed_at", null)
    .lt("remind_at", now.toISOString())
    .order("remind_at", { ascending: true })
    .limit(20);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as InterviewReminderWithStageRow[]).map(mapOverdueReminder);
}

export async function fetchDashboardData(
  supabase: SupabaseClient,
  userId: string,
  t: Translator,
): Promise<DashboardData> {
  const now = new Date();

  const [
    applications,
    upcomingInterviews,
    overdueReminders,
    activeInterviewStages,
    prepInterviewStages,
    recentStages,
  ] = await Promise.all([
    fetchUserApplications(supabase, userId),
    fetchUpcomingInterviewStages(supabase, userId, { limit: 5 }),
    fetchOverdueInterviewReminders(supabase, userId, now),
    fetchActiveInterviewStages(supabase, userId),
    fetchPrepInterviewStages(supabase, userId, now),
    fetchRecentInterviewStages(supabase, userId),
  ]);

  return buildDashboardMetrics({
    applications,
    upcomingInterviews,
    overdueReminders,
    activeInterviewStages,
    prepInterviewStages,
    recentStages,
    t,
    now,
  });
}
