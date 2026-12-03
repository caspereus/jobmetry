import { z } from "zod";

import { createApplicationSchema, type CreateApplicationInput } from "@/lib/applications/schemas";
import {
  APPLICATION_STATUSES,
  EMPLOYMENT_TYPES,
  WORKPLACE_TYPES,
} from "@/types/applications";

export const CSV_HEADERS = [
  "company_name",
  "position",
  "current_status",
  "job_url",
  "location",
  "workplace_type",
  "employment_type",
  "source",
  "applied_date",
  "salary_minimum",
  "salary_maximum",
  "salary_currency",
  "priority",
  "job_description",
  "notes",
] as const;

export const CSV_TEMPLATE = [
  CSV_HEADERS.join(","),
  'Acme Corp,Marketing Coordinator,applied,https://example.com/jobs/1,San Francisco,remote,full_time,LinkedIn,2026-01-15,120000,150000,USD,3,,',
].join("\n");

type FieldKey = keyof CreateApplicationInput;

const HEADER_ALIASES: Record<string, FieldKey> = {
  company_name: "companyName",
  company: "companyName",
  position: "position",
  role: "position",
  current_status: "currentStatus",
  status: "currentStatus",
  job_url: "jobUrl",
  "job url": "jobUrl",
  location: "location",
  workplace_type: "workplaceType",
  workplace: "workplaceType",
  employment_type: "employmentType",
  employment: "employmentType",
  source: "source",
  applied_date: "appliedDate",
  "applied date": "appliedDate",
  salary_minimum: "salaryMinimum",
  "salary min": "salaryMinimum",
  salary_maximum: "salaryMaximum",
  "salary max": "salaryMaximum",
  salary_currency: "salaryCurrency",
  currency: "salaryCurrency",
  priority: "priority",
  job_description: "jobDescription",
  description: "jobDescription",
  notes: "notes",
};

const FIELD_GETTERS: Record<string, (value: string) => unknown> = {
  companyName: (value) => value,
  position: (value) => value,
  currentStatus: (value) => value,
  jobUrl: (value) => value,
  location: (value) => value,
  workplaceType: (value) => value,
  employmentType: (value) => value,
  source: (value) => value,
  appliedDate: (value) => value,
  salaryMinimum: (value) => Number(value),
  salaryMaximum: (value) => Number(value),
  salaryCurrency: (value) => value.toUpperCase(),
  priority: (value) => Number(value),
  jobDescription: (value) => value,
  notes: (value) => value,
};

export type ParsedCsvRow = {
  rowNumber: number;
  input: CreateApplicationInput | null;
  preview: {
    companyName: string | null;
    position: string | null;
    currentStatus: string | null;
  };
  errors: string[];
};

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    const nextChar = text[index + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        index += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
      continue;
    }

    if (char === ",") {
      currentRow.push(currentField);
      currentField = "";
      continue;
    }

    if (char === "\n" || (char === "\r" && nextChar === "\n")) {
      currentRow.push(currentField);
      currentField = "";
      if (currentRow.some((field) => field.trim().length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      if (char === "\r") {
        index += 1;
      }
      continue;
    }

    if (char === "\r") {
      currentRow.push(currentField);
      currentField = "";
      if (currentRow.some((field) => field.trim().length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      continue;
    }

    currentField += char;
  }

  currentRow.push(currentField);
  if (currentRow.some((field) => field.trim().length > 0)) {
    rows.push(currentRow);
  }

  return rows;
}

function normalizeHeader(header: string) {
  return header.trim().toLowerCase().replace(/\s+/g, " ");
}

function emptyToNull(value: string) {
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed;
}

function mapRowToPayload(
  headerMap: Map<number, FieldKey>,
  row: string[],
): Record<string, unknown> {
  const payload: Record<string, unknown> = {};

  for (const [columnIndex, field] of headerMap.entries()) {
    const rawValue = row[columnIndex] ?? "";
    const getter = FIELD_GETTERS[field];
    if (!getter) {
      continue;
    }

    const normalized = emptyToNull(rawValue);
    if (normalized == null) {
      continue;
    }

    payload[field] = getter(normalized);
  }

  return payload;
}

export function parseApplicationsCsv(text: string): {
  rows: ParsedCsvRow[];
  error: string | null;
} {
  const table = parseCsv(text.trim());
  if (table.length === 0) {
    return { rows: [], error: "CSV file is empty." };
  }

  const [headerRow, ...dataRows] = table;
  const headerMap = new Map<number, FieldKey>();

  headerRow.forEach((header, index) => {
    const alias = HEADER_ALIASES[normalizeHeader(header)];
    if (alias) {
      headerMap.set(index, alias);
    }
  });

  if (![...headerMap.values()].includes("companyName")) {
    return {
      rows: [],
      error: 'CSV must include a "company_name" column.',
    };
  }

  if (![...headerMap.values()].includes("position")) {
    return {
      rows: [],
      error: 'CSV must include a "position" column.',
    };
  }

  const rows = dataRows.map((row, index) => {
    const rowNumber = index + 2;
    const payload = mapRowToPayload(headerMap, row);
    const preview = {
      companyName:
        typeof payload.companyName === "string" ? payload.companyName : null,
      position: typeof payload.position === "string" ? payload.position : null,
      currentStatus:
        typeof payload.currentStatus === "string"
          ? payload.currentStatus
          : null,
    };
    const parsed = createApplicationSchema.safeParse(payload);

    if (!parsed.success) {
      const errors = parsed.error.issues.map((issue) => issue.message);
      return { rowNumber, input: null, preview, errors };
    }

    return {
      rowNumber,
      input: parsed.data,
      preview: {
        companyName: parsed.data.companyName ?? null,
        position: parsed.data.position,
        currentStatus: parsed.data.currentStatus,
      },
      errors: [] as string[],
    };
  });

  return { rows, error: null };
}

export const importApplicationsSchema = z.object({
  applications: z
    .array(createApplicationSchema)
    .min(1, "At least one application is required")
    .max(500, "You can import up to 500 applications at once"),
});

export const CSV_FIELD_HINTS = {
  required: ["company_name", "position"],
  enums: {
    current_status: APPLICATION_STATUSES,
    workplace_type: WORKPLACE_TYPES,
    employment_type: EMPLOYMENT_TYPES,
  },
} as const;
