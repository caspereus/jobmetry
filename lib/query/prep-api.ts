import type {
  CreateAnswerBankItemInput,
  UpdateAnswerBankItemInput,
} from "@/lib/prep/schemas";
import type { AnswerBankItem } from "@/types/prep";

async function parseError(response: Response, fallback: string): Promise<never> {
  const payload = (await response.json().catch(() => null)) as {
    error?: string;
  } | null;
  throw new Error(payload?.error ?? fallback);
}

export async function fetchAnswerBankItems(): Promise<AnswerBankItem[]> {
  const response = await fetch("/api/prep/answers");

  if (!response.ok) {
    return parseError(response, "Failed to fetch answer bank");
  }

  const data = (await response.json()) as { items: AnswerBankItem[] };
  return data.items;
}

export async function createAnswerBankItem(
  input: CreateAnswerBankItemInput,
): Promise<AnswerBankItem> {
  const response = await fetch("/api/prep/answers", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    return parseError(response, "Failed to create answer");
  }

  const data = (await response.json()) as { item: AnswerBankItem };
  return data.item;
}

export async function updateAnswerBankItem(
  id: string,
  input: UpdateAnswerBankItemInput,
): Promise<AnswerBankItem> {
  const response = await fetch(`/api/prep/answers/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    return parseError(response, "Failed to save answer");
  }

  const data = (await response.json()) as { item: AnswerBankItem };
  return data.item;
}

export async function deleteAnswerBankItem(id: string): Promise<void> {
  const response = await fetch(`/api/prep/answers/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    return parseError(response, "Failed to delete answer");
  }
}
