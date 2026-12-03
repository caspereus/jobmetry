import type { SupabaseClient } from "@supabase/supabase-js";

import { getOrCreateCompany } from "@/lib/companies/db";
import { fetchUserCvById } from "@/lib/cv/db";
import type {
  CreateApplicationInput,
  UpdateApplicationInput,
} from "@/lib/applications/schemas";
import type {
  ApplicationStatus,
  EmploymentType,
  JobApplication,
  JobApplicationWithCompany,
  WorkplaceType,
} from "@/types/applications";

type JobApplicationRow = {
  id: string;
  user_id: string;
  company_id: string;
  cv_id: string | null;
  position: string;
  job_url: string | null;
  location: string | null;
  workplace_type: WorkplaceType | null;
  employment_type: EmploymentType | null;
  source: string | null;
  applied_date: string | null;
  current_status: ApplicationStatus;
  salary_minimum: number | null;
  salary_maximum: number | null;
  salary_currency: string;
  priority: number | null;
  job_description: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
  archived_at: string | null;
};

type JobApplicationWithCompanyRow = JobApplicationRow & {
  companies: {
    id: string;
    name: string;
    website: string | null;
    logo_url: string | null;
  };
  user_cvs: {
    id: string;
    title: string;
  } | null;
};

const applicationSelect = `
  *,
  companies (
    id,
    name,
    website,
    logo_url
  ),
  user_cvs (
    id,
    title
  )
`;

function mapApplication(row: JobApplicationRow): JobApplication {
  return {
    id: row.id,
    userId: row.user_id,
    companyId: row.company_id,
    cvId: row.cv_id ?? null,
    position: row.position,
    jobUrl: row.job_url,
    location: row.location,
    workplaceType: row.workplace_type,
    employmentType: row.employment_type,
    source: row.source,
    appliedDate: row.applied_date,
    currentStatus: row.current_status,
    salaryMinimum: row.salary_minimum,
    salaryMaximum: row.salary_maximum,
    salaryCurrency: row.salary_currency,
    priority: row.priority,
    jobDescription: row.job_description,
    notes: row.notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    archivedAt: row.archived_at,
  };
}

function mapApplicationWithCompany(
  row: JobApplicationWithCompanyRow,
): JobApplicationWithCompany {
  return {
    ...mapApplication(row),
    company: {
      id: row.companies.id,
      name: row.companies.name,
      website: row.companies.website,
      logoUrl: row.companies.logo_url,
    },
    cv: row.user_cvs
      ? {
          id: row.user_cvs.id,
          title: row.user_cvs.title,
        }
      : null,
  };
}

async function resolveCvId(
  supabase: SupabaseClient,
  userId: string,
  cvId: string | null | undefined,
): Promise<string | null | undefined> {
  if (cvId === undefined) {
    return undefined;
  }

  if (cvId === null) {
    return null;
  }

  const cv = await fetchUserCvById(supabase, userId, cvId);
  if (!cv) {
    throw new Error("CV not found");
  }

  return cv.id;
}

function toInsertPayload(
  userId: string,
  companyId: string,
  input: CreateApplicationInput,
  cvId: string | null,
) {
  return {
    user_id: userId,
    company_id: companyId,
    cv_id: cvId,
    position: input.position,
    job_url: input.jobUrl ?? null,
    location: input.location ?? null,
    workplace_type: input.workplaceType ?? null,
    employment_type: input.employmentType ?? null,
    source: input.source ?? null,
    applied_date: input.appliedDate ?? null,
    current_status: input.currentStatus,
    salary_minimum: input.salaryMinimum ?? null,
    salary_maximum: input.salaryMaximum ?? null,
    salary_currency: input.salaryCurrency ?? "USD",
    priority: input.priority ?? null,
    job_description: input.jobDescription ?? null,
    notes: input.notes ?? null,
    archived_at: input.currentStatus === "archived" ? new Date().toISOString() : null,
  };
}

function toUpdatePayload(input: UpdateApplicationInput) {
  const payload: Record<string, unknown> = {};

  if (input.companyId !== undefined) payload.company_id = input.companyId;
  if (input.cvId !== undefined) payload.cv_id = input.cvId;
  if (input.position !== undefined) payload.position = input.position;
  if (input.jobUrl !== undefined) payload.job_url = input.jobUrl;
  if (input.location !== undefined) payload.location = input.location;
  if (input.workplaceType !== undefined) payload.workplace_type = input.workplaceType;
  if (input.employmentType !== undefined) payload.employment_type = input.employmentType;
  if (input.source !== undefined) payload.source = input.source;
  if (input.appliedDate !== undefined) payload.applied_date = input.appliedDate;
  if (input.currentStatus !== undefined) {
    payload.current_status = input.currentStatus;
    if (input.currentStatus === "archived" && input.archivedAt === undefined) {
      payload.archived_at = new Date().toISOString();
    }
    if (input.currentStatus !== "archived" && input.archivedAt === undefined) {
      payload.archived_at = null;
    }
  }
  if (input.salaryMinimum !== undefined) payload.salary_minimum = input.salaryMinimum;
  if (input.salaryMaximum !== undefined) payload.salary_maximum = input.salaryMaximum;
  if (input.salaryCurrency !== undefined) payload.salary_currency = input.salaryCurrency;
  if (input.priority !== undefined) payload.priority = input.priority;
  if (input.jobDescription !== undefined) payload.job_description = input.jobDescription;
  if (input.notes !== undefined) payload.notes = input.notes;
  if (input.archivedAt !== undefined) payload.archived_at = input.archivedAt;

  return payload;
}

export async function fetchUserApplications(
  supabase: SupabaseClient,
  userId: string,
): Promise<JobApplicationWithCompany[]> {
  const { data, error } = await supabase
    .from("job_applications")
    .select(applicationSelect)
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data as JobApplicationWithCompanyRow[]).map(mapApplicationWithCompany);
}

export async function fetchUserApplicationById(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
): Promise<JobApplicationWithCompany | null> {
  const { data, error } = await supabase
    .from("job_applications")
    .select(applicationSelect)
    .eq("user_id", userId)
    .eq("id", applicationId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? mapApplicationWithCompany(data as JobApplicationWithCompanyRow) : null;
}

export async function insertApplication(
  supabase: SupabaseClient,
  userId: string,
  input: CreateApplicationInput,
): Promise<JobApplicationWithCompany> {
  const company = await getOrCreateCompany(supabase, userId, {
    companyId: input.companyId,
    companyName: input.companyName,
  });
  const cvId = (await resolveCvId(supabase, userId, input.cvId)) ?? null;

  const { data, error } = await supabase
    .from("job_applications")
    .insert(toInsertPayload(userId, company.id, input, cvId))
    .select(applicationSelect)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapApplicationWithCompany(data as JobApplicationWithCompanyRow);
}

export async function updateApplication(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
  input: UpdateApplicationInput,
): Promise<JobApplicationWithCompany> {
  const existing = await fetchUserApplicationById(supabase, userId, applicationId);
  if (!existing) {
    throw new Error("Application not found");
  }

  if (input.companyId || input.companyName) {
    const company = await getOrCreateCompany(supabase, userId, {
      companyId: input.companyId,
      companyName: input.companyName,
    });
    input = { ...input, companyId: company.id, companyName: undefined };
  }

  const resolvedCvId = await resolveCvId(supabase, userId, input.cvId);
  if (resolvedCvId !== undefined) {
    input = { ...input, cvId: resolvedCvId };
  }

  const { data, error } = await supabase
    .from("job_applications")
    .update(toUpdatePayload(input))
    .eq("id", applicationId)
    .eq("user_id", userId)
    .select(applicationSelect)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapApplicationWithCompany(data as JobApplicationWithCompanyRow);
}

export async function deleteApplication(
  supabase: SupabaseClient,
  userId: string,
  applicationId: string,
): Promise<void> {
  const { error } = await supabase
    .from("job_applications")
    .delete()
    .eq("id", applicationId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }
}

export async function archiveApplications(
  supabase: SupabaseClient,
  userId: string,
  options: { all: true } | { ids: string[] },
): Promise<{ archivedIds: string[] }> {
  const archivedAt = new Date().toISOString();

  let query = supabase
    .from("job_applications")
    .update({
      current_status: "archived",
      archived_at: archivedAt,
    })
    .eq("user_id", userId)
    .neq("current_status", "archived");

  if ("ids" in options) {
    query = query.in("id", options.ids);
  }

  const { data, error } = await query.select("id");

  if (error) {
    throw new Error(error.message);
  }

  return {
    archivedIds: (data ?? []).map((row) => row.id as string),
  };
}
