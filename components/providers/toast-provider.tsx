"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import {
  AnimatedToastStack,
  useAnimatedToastStack,
  type ToastInput,
  type ToastStatus,
} from "@/components/motion/animated-toast-stack";

type ToastContextValue = {
  show: (input: ToastInput) => string;
  update: (id: string, patch: Partial<Omit<ToastInput, "id">>) => void;
  dismiss: (id: string) => void;
  clear: () => void;
  success: (title: ReactNode, description?: ReactNode) => string;
  error: (title: ReactNode, description?: ReactNode) => string;
  info: (title: ReactNode, description?: ReactNode) => string;
  loading: (title: ReactNode, description?: ReactNode) => string;
};

const ToastContext = createContext<ToastContextValue | null>(null);

type ToastProviderProps = {
  children: ReactNode;
};

function showStatusToast(
  showToast: (input: ToastInput) => string,
  status: ToastStatus,
  title: ReactNode,
  description?: ReactNode,
) {
  return showToast({
    status,
    title,
    description,
  });
}

export function ToastProvider({ children }: ToastProviderProps) {
  const { toasts, showToast, updateToast, dismissToast, clearToasts } =
    useAnimatedToastStack({
      defaultDuration: 4200,
      limit: 5,
    });

  const success = useCallback(
    (title: ReactNode, description?: ReactNode) =>
      showStatusToast(showToast, "success", title, description),
    [showToast],
  );

  const error = useCallback(
    (title: ReactNode, description?: ReactNode) =>
      showStatusToast(showToast, "error", title, description),
    [showToast],
  );

  const info = useCallback(
    (title: ReactNode, description?: ReactNode) =>
      showStatusToast(showToast, "info", title, description),
    [showToast],
  );

  const loading = useCallback(
    (title: ReactNode, description?: ReactNode) =>
      showToast({
        status: "loading",
        title,
        description,
        duration: 0,
      }),
    [showToast],
  );

  const value = useMemo(
    () => ({
      show: showToast,
      update: updateToast,
      dismiss: dismissToast,
      clear: clearToasts,
      success,
      error,
      info,
      loading,
    }),
    [
      clearToasts,
      dismissToast,
      error,
      info,
      loading,
      showToast,
      success,
      updateToast,
    ],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <AnimatedToastStack
        toasts={toasts}
        onDismiss={dismissToast}
        position="bottom-right"
        placement="fixed"
        maxVisible={4}
        classNames={{
          surface: "bg-card/95",
        }}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
}
