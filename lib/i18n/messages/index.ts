import type { Locale } from "@/lib/i18n/config";
import { en, type Messages } from "@/lib/i18n/messages/en";
import { id } from "@/lib/i18n/messages/id";

const messagesByLocale: Record<Locale, Messages> = {
  en,
  id,
};

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale];
}

export { en, id };
export type { Messages };
