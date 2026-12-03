import type { useToast } from "@/components/providers/toast-provider";

type ToastApi = ReturnType<typeof useToast>;

export function getMutationErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export function toastMutationSuccess(
  toast: ToastApi,
  title: string,
  description?: string,
) {
  toast.success(title, description);
}

export function toastMutationError(
  toast: ToastApi,
  error: unknown,
  fallback: string,
) {
  toast.error(getMutationErrorMessage(error, fallback));
}
