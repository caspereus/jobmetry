import type { SupabaseClient } from "@supabase/supabase-js";

import type { CreateCompanyInput } from "@/lib/applications/schemas";
import type { Company } from "@/types/applications";

type CompanyRow = {
  id: string;
  user_id: string;
  name: string;
  website: string | null;
  logo_url: string | null;
  research_notes: string | null;
  created_at: string;
  updated_at: string;
};

function mapCompany(row: CompanyRow): Company {
  return {
    id: row.id,
    userId: row.user_id,
    name: row.name,
    website: row.website,
    logoUrl: row.logo_url,
    researchNotes: row.research_notes ?? null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchUserCompanies(
  supabase: SupabaseClient,
  userId: string,
): Promise<Company[]> {
  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("user_id", userId)
    .order("name", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data as CompanyRow[]).map(mapCompany);
}

export async function findCompanyByName(
  supabase: SupabaseClient,
  userId: string,
  name: string,
): Promise<Company | null> {
  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("user_id", userId)
    .ilike("name", name)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? mapCompany(data as CompanyRow) : null;
}

export async function createCompany(
  supabase: SupabaseClient,
  userId: string,
  input: CreateCompanyInput,
): Promise<Company> {
  const { data, error } = await supabase
    .from("companies")
    .insert({
      user_id: userId,
      name: input.name,
      website: input.website ?? null,
      logo_url: input.logoUrl ?? null,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapCompany(data as CompanyRow);
}

export async function getOrCreateCompany(
  supabase: SupabaseClient,
  userId: string,
  input: { companyId?: string; companyName?: string },
): Promise<Company> {
  if (input.companyId) {
    const { data, error } = await supabase
      .from("companies")
      .select("*")
      .eq("id", input.companyId)
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      throw new Error(error.message);
    }

    if (!data) {
      throw new Error("Company not found");
    }

    return mapCompany(data as CompanyRow);
  }

  if (!input.companyName) {
    throw new Error("Company name is required");
  }

  const existing = await findCompanyByName(supabase, userId, input.companyName);
  if (existing) {
    return existing;
  }

  return createCompany(supabase, userId, { name: input.companyName });
}
