type FlattenableError = {
  flatten: () => {
    fieldErrors: Record<string, string[] | undefined>;
    formErrors: string[];
  };
};

export function flattenZodFieldErrors<T extends string>(
  error: FlattenableError,
): Partial<Record<T, string>> {
  const { fieldErrors } = error.flatten();
  const errors: Partial<Record<T, string>> = {};

  for (const [field, messages] of Object.entries(fieldErrors)) {
    if (messages?.[0]) {
      errors[field as T] = messages[0];
    }
  }

  return errors;
}

export function focusFirstInvalidField(form: HTMLFormElement | null) {
  if (!form) {
    return;
  }

  requestAnimationFrame(() => {
    const invalid = form.querySelector<HTMLElement>("[aria-invalid='true']");
    invalid?.focus();
  });
}
