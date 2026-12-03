import type { SupabaseClient } from "@supabase/supabase-js";

import { insertApplication } from "@/lib/applications/db";
import type { CreateApplicationInput } from "@/lib/applications/schemas";
import type { JobApplicationWithCompany } from "@/types/applications";

export type ImportApplicationResult = {
  imported: JobApplicationWithCompany[];
  failed: { index: number; message: string }[];
};

export async function importApplications(
  supabase: SupabaseClient,
  userId: string,
  inputs: CreateApplicationInput[],
): Promise<ImportApplicationResult> {
  const imported: JobApplicationWithCompany[] = [];
  const failed: { index: number; message: string }[] = [];

  for (const [index, input] of inputs.entries()) {
    try {
      const application = await insertApplication(supabase, userId, input);
      imported.push(application);
    } catch (error) {
      failed.push({
        index,
        message: error instanceof Error ? error.message : "Failed to import row",
      });
    }
  }

  return { imported, failed };
}
