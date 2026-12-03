"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useTransition,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  createTranslator,
  getMessages,
  localizePathname,
  setLocale,
  type Locale,
  type Translator,
} from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  t: Translator;
  setLocale: (locale: Locale) => void;
  isPending: boolean;
};

export const LocaleContext = createContext<LocaleContextValue | null>(null);

type LocaleProviderProps = {
  children: ReactNode;
  locale: Locale;
};

export function LocaleProvider({ children, locale }: LocaleProviderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const value = useMemo(() => {
    const messages = getMessages(locale);
    const t = createTranslator(messages);

    const changeLocale = (nextLocale: Locale) => {
      if (nextLocale === locale) {
        return;
      }

      const nextPath = localizePathname(pathname, nextLocale);

      startTransition(async () => {
        await setLocale(nextLocale);
        if (nextPath !== pathname) {
          router.replace(nextPath);
          return;
        }

        router.refresh();
      });
    };

    return {
      locale,
      t,
      setLocale: changeLocale,
      isPending,
    };
  }, [isPending, locale, pathname, router]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocaleContext() {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocaleContext must be used within LocaleProvider");
  }

  return context;
}
