import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

type ToastNotifier = {
  success: (title: string, description?: string) => string;
};

type RedirectAfterToastOptions = {
  title: string;
  description?: string;
  href: string;
  delay?: number;
};

export function redirectAfterToast(
  toast: ToastNotifier,
  router: AppRouterInstance,
  { title, description, href, delay = 700 }: RedirectAfterToastOptions,
) {
  toast.success(title, description);

  window.setTimeout(() => {
    router.push(href);
    router.refresh();
  }, delay);
}
