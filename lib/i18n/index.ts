export { createTranslator, type Translator } from "@/lib/i18n/translate";
export {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_COOKIE,
  LOCALE_LABELS,
  LOCALE_SHORT_LABELS,
  LOCALES,
  localeToIntl,
  type Locale,
} from "@/lib/i18n/config";
export { getMessages, type Messages } from "@/lib/i18n/messages";
export { getLocale, setLocale } from "@/lib/i18n/locale";
export {
  getPublicPath,
  localizePathname,
} from "@/lib/i18n/paths";

import { createTranslator } from "@/lib/i18n/translate";
import { getMessages } from "@/lib/i18n/messages";
import { getLocale } from "@/lib/i18n/locale";

export async function getTranslations() {
  const locale = await getLocale();
  const t = createTranslator(getMessages(locale));

  return { locale, t };
}
