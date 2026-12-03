import type { SupabaseClient } from "@supabase/supabase-js";

import type {
  CreateInterviewReminderInput,
  CreateInterviewStageInput,
  UpdateInterviewStageInput,
} from "@/lib/interviews/schemas";
import type { InterviewPrepData } from "@/types/interview-prep";
import type {
  InterviewFormat,
  InterviewReminder,
  InterviewReminderWithStage,
  InterviewStage,
  InterviewStageStatus,
  InterviewStageType,
  InterviewStageWithReminders,
  UpcomingInterviewStage,
} from "@/types/interviews";

type InterviewStageRow = {
  id: string;
  user_id: string;
  application_id: string;
  name: string;
  stage_type: InterviewStageType;
  custom_type_label: string | null;
  status: InterviewStageStatus;
  scheduled_at: string | null;
  timezone: string | null;
  duration_minutes: number | null;
  interview_format: InterviewFormat | null;
  meeting_link: string | null;
  interviewers: string[];
  preparation_notes: string | null;
  prep_data: InterviewPrepData | null;
  post_interview_notes: string | null;
  result: string | null;
  next_step: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

type InterviewReminderRow = {
  id: string;
  user_id: string;
  stage_id: string;
  remind_at: string;
  message: string | null;
  dismissed_at: string | null;
  created_at: string;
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

type InterviewReminderWithStageRow = InterviewReminderRow & {
  interview_stages: {
    id: string;
    name: string;
    stage_type: InterviewStageType;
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

function mapInterviewReminder(row: InterviewReminderRow): InterviewReminder {
  return {
    id: row.id,
    userId: row.user_id,
    stageId: row.stage_id,
    remindAt: row.remind_at,
    message: row.message,
    dismissedAt: row.dismissed_at,
    createdAt: row.created_at,
  };
}

function toInsertPayload(
  userId: string,
  applicationId: string,
  sortOrder: number,
  input: CreateInterviewStageInput,
) {
  return {
    user_id: userId,
    application_id: applicationId,
    name: input.name,
    stage_type: input.stageType,
    custom_type_label:
      input.stageType === "custom" ? (input.customTypeLabel ?? null) : null,
    status: input.status ?? "pending",
    scheduled_at: input.scheduledAt ?? null,
    timezone: input.timezone ?? null,
    duration_minutes: input.durationMinutes ?? null,
    interview_format: input.interviewFormat ?? null,
    meeting_link: input.meetingLink ?? null,
    interviewers: input.interviewers ?? [],
    preparation_notes: input.preparationNotes ?? null,
    post_interview_notes: input.postInterviewNotes ?? null,
    result: input.result ?? null,
    next_step: input.nextStep ?? null,
    sort_order: sortOrder,
  };
}

function toUpdatePayload(input: UpdateInterviewStageInput) {
  const payload: Record<string, unknown> = {};

  if (input.name !== undefined) payload.name = input.name;
  if (input.stageType !== undefined) {
    payload.stage_type = input.stageType;
    payload.custom_type_label =
      input.stageType === "custom"
        ? (input.customTypeLabel ?? null)
        : input.customTypeLabel === undefined
          ? null
          : input.customTypeLabel;
  } else if (input.customTypeLabel !== undefined) {
    payload.custom_type_label = input.customTypeLabel;
  }
  if (input.status !== undefined) payload.status = input.status;
  if (input.scheduledAt !== undefined) payload.scheduled_at = input.scheduledAt;
  if (input.timezone !== undefined) payload.timezone = input.timezone;
  if (input.durationMinutes !== undefined) {
    payload.duration_minutes = input.durationMinutes;
  }
  if (input.interviewFormat !== undefined) {
    payload.interview_format = input.interviewFormat;
  }
  if (input.meetingLink !== undefined) payload.meeting_link = input.meetingLink;
  if (input.interviewers !== undefined) payload.interviewers = input.interviewers;
  if (input.preparationNotes !== undefined) {
    payload.preparation_notes = input.preparationNotes;
  }
  if (input.prepData !== undefined) {
    payload.prep_data = input.prepData;
  }
  if (input.postInterviewNotes !== undefined) {
    payload.post_interview_notes = input.postInterviewNotes;
  }
  if (input.result !== undefined) payload.result = input.result;
  if (input.nextStep !== undefined) payload.next_step = input.nextStep;

  return payload;
}

async function getNextSortOrder(
  supabase: SupabaseClient,
  applicationId: string,
): Promise<number> {
  const { data, error } = await supabase
    .from("interview_stages")
    .select("sort_order")
    .eq("application_id", applicationId)
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? data.sort_order + 1 : 0;
}

async function assertApplicationOwnership(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
) {
  const { data, error } = await supabase
    .from("job_applications")
    .select("id")
    .eq("id", applicationId)
    .eq("user_id", userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error("Application not found");
  }
}

export async function fetchInterviewStagesByApplicationId(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
): Promise<InterviewStageWithReminders[]> {
  await assertApplicationOwnership(supabase, userId, applicationId);

  const { data: stages, error: stagesError } = await supabase
    .from("interview_stages")
    .select("*")
    .eq("user_id", userId)
    .eq("application_id", applicationId)
    .order("sort_order", { ascending: true });

  if (stagesError) {
    throw new Error(stagesError.message);
  }

  const stageRows = (stages ?? []) as InterviewStageRow[];

  if (stageRows.length === 0) {
    return [];
  }

  const stageIds = stageRows.map((stage) => stage.id);
  const { data: reminders, error: remindersError } = await supabase
    .from("interview_reminders")
    .select("*")
    .eq("user_id", userId)
    .in("stage_id", stageIds)
    .is("dismissed_at", null)
    .order("remind_at", { ascending: true });

  if (remindersError) {
    throw new Error(remindersError.message);
  }

  const remindersByStage = new Map<string, InterviewReminder[]>();

  for (const row of (reminders ?? []) as InterviewReminderRow[]) {
    const mapped = mapInterviewReminder(row);
    const existing = remindersByStage.get(mapped.stageId) ?? [];
    existing.push(mapped);
    remindersByStage.set(mapped.stageId, existing);
  }

  return stageRows.map((row) => ({
    ...mapInterviewStage(row),
    reminders: remindersByStage.get(row.id) ?? [],
  }));
}

export async function fetchInterviewStageById(
  supabase: SupabaseClient,
  userId: string,
  stageId: string,
): Promise<InterviewStage | null> {
  const { data, error } = await supabase
    .from("interview_stages")
    .select("*")
    .eq("user_id", userId)
    .eq("id", stageId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? mapInterviewStage(data as InterviewStageRow) : null;
}

export async function insertInterviewStage(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
  input: CreateInterviewStageInput,
): Promise<InterviewStage> {
  await assertApplicationOwnership(supabase, userId, applicationId);
  const sortOrder = await getNextSortOrder(supabase, applicationId);

  const { data, error } = await supabase
    .from("interview_stages")
    .insert(toInsertPayload(userId, applicationId, sortOrder, input))
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapInterviewStage(data as InterviewStageRow);
}

export async function updateInterviewStage(
  supabase: SupabaseClient,
  userId: string,
  stageId: string,
  input: UpdateInterviewStageInput,
): Promise<InterviewStage> {
  const existing = await fetchInterviewStageById(supabase, userId, stageId);
  if (!existing) {
    throw new Error("Interview stage not found");
  }

  const { data, error } = await supabase
    .from("interview_stages")
    .update(toUpdatePayload(input))
    .eq("id", stageId)
    .eq("user_id", userId)
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapInterviewStage(data as InterviewStageRow);
}

export async function deleteInterviewStage(
  supabase: SupabaseClient,
  userId: string,
  stageId: string,
): Promise<void> {
  const { error } = await supabase
    .from("interview_stages")
    .delete()
    .eq("id", stageId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function reorderInterviewStages(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
  stageIds: string[],
): Promise<InterviewStageWithReminders[]> {
  await assertApplicationOwnership(supabase, userId, applicationId);

  const { data: existingStages, error: fetchError } = await supabase
    .from("interview_stages")
    .select("id")
    .eq("user_id", userId)
    .eq("application_id", applicationId);

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  const existingIds = new Set(
    (existingStages ?? []).map((stage) => stage.id as string),
  );

  if (
    existingIds.size !== stageIds.length ||
    stageIds.some((id) => !existingIds.has(id))
  ) {
    throw new Error("Stage order must include every stage for this application");
  }

  const updates = stageIds.map((id, index) =>
    supabase
      .from("interview_stages")
      .update({ sort_order: index })
      .eq("id", id)
      .eq("user_id", userId),
  );

  const results = await Promise.all(updates);
  const failed = results.find((result) => result.error);

  if (failed?.error) {
    throw new Error(failed.error.message);
  }

  return fetchInterviewStagesByApplicationId(supabase, userId, applicationId);
}

export async function fetchUpcomingInterviewStages(
  supabase: SupabaseClient,
  userId: string,
  options?: { limit?: number; from?: string },
): Promise<UpcomingInterviewStage[]> {
  const limit = options?.limit ?? 10;
  const from = options?.from ?? new Date().toISOString();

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
    .gte("scheduled_at", from)
    .order("scheduled_at", { ascending: true })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as UpcomingInterviewStageRow[]).map((row) => ({
    ...mapInterviewStage(row),
    application: {
      id: row.job_applications.id,
      position: row.job_applications.position,
      companyName: row.job_applications.companies.name,
    },
  }));
}

export async function insertInterviewReminder(
  supabase: SupabaseClient,
  userId: string,
  stageId: string,
  input: CreateInterviewReminderInput,
): Promise<InterviewReminder> {
  const stage = await fetchInterviewStageById(supabase, userId, stageId);
  if (!stage) {
    throw new Error("Interview stage not found");
  }

  const { data, error } = await supabase
    .from("interview_reminders")
    .insert({
      user_id: userId,
      stage_id: stageId,
      remind_at: input.remindAt,
      message: input.message ?? null,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapInterviewReminder(data as InterviewReminderRow);
}

export async function fetchUpcomingInterviewReminders(
  supabase: SupabaseClient,
  userId: string,
  options?: { limit?: number; from?: string },
): Promise<InterviewReminderWithStage[]> {
  const limit = options?.limit ?? 20;
  const from = options?.from ?? new Date().toISOString();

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
    .gte("remind_at", from)
    .order("remind_at", { ascending: true })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as InterviewReminderWithStageRow[]).map((row) => ({
    ...mapInterviewReminder(row),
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
  }));
}

export async function dismissInterviewReminder(
  supabase: SupabaseClient,
  userId: string,
  reminderId: string,
): Promise<void> {
  const { error } = await supabase
    .from("interview_reminders")
    .update({ dismissed_at: new Date().toISOString() })
    .eq("id", reminderId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function fetchScheduledInterviewStagesInRange(
  supabase: SupabaseClient,
  userId: string,
  from: string,
  to: string,
): Promise<UpcomingInterviewStage[]> {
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
    .not("scheduled_at", "is", null)
    .gte("scheduled_at", from)
    .lte("scheduled_at", to)
    .order("scheduled_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as UpcomingInterviewStageRow[]).map((row) => ({
    ...mapInterviewStage(row),
    application: {
      id: row.job_applications.id,
      position: row.job_applications.position,
      companyName: row.job_applications.companies.name,
    },
  }));
}

export async function fetchInterviewRemindersInRange(
  supabase: SupabaseClient,
  userId: string,
  from: string,
  to: string,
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
    .gte("remind_at", from)
    .lte("remind_at", to)
    .order("remind_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return ((data ?? []) as InterviewReminderWithStageRow[]).map((row) => ({
    ...mapInterviewReminder(row),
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
  }));
}
