import type { Messages } from "@/lib/i18n/messages/en";

export type Translator = (
  key: string,
  params?: Record<string, string | number>,
) => string;

function resolvePath(messages: Messages, key: string): string | undefined {
  const parts = key.split(".");
  let current: unknown = messages;

  for (const part of parts) {
    if (current == null || typeof current !== "object" || !(part in current)) {
      return undefined;
    }

    current = (current as Record<string, unknown>)[part];
  }

  return typeof current === "string" ? current : undefined;
}

function interpolate(
  template: string,
  params?: Record<string, string | number>,
): string {
  if (!params) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = params[name];
    return value == null ? `{${name}}` : String(value);
  });
}

export function createTranslator(messages: Messages): Translator {
  return function t(key, params) {
    const value = resolvePath(messages, key);

    if (value == null) {
      return key;
    }

    return interpolate(value, params);
  };
}
