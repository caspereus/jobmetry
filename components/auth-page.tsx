"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { AuthPageShell } from "@/components/auth-page-shell";
import { SocialAuthButtons } from "@/components/social-auth-buttons";
import { useTranslations } from "@/hooks/use-translations";
import { getAuthLink } from "@/lib/auth-config";

type AuthMode = "login" | "register";

type AuthPageProps = {
  mode: AuthMode;
};

export function AuthPage({ mode }: AuthPageProps) {
  const searchParams = useSearchParams();
  const { t } = useTranslations();
  const next = searchParams.get("next");
  const isRegister = mode === "register";

  const alternateHref = getAuthLink(isRegister ? "/login" : "/register", next);

  return (
    <AuthPageShell
      title={isRegister ? t("auth.signUpTitle") : t("auth.signIn")}
      description={
        isRegister ? t("auth.signUpDescription") : t("auth.signInDescription")
      }
      footer={
        <>
          {isRegister ? t("auth.hasAccount") : t("auth.noAccount")}{" "}
          <Link
            href={alternateHref}
            className="font-medium text-foreground transition-colors hover:underline"
          >
            {isRegister ? t("auth.signInLink") : t("auth.createOneFree")}
          </Link>
        </>
      }
    >
      <div className="space-y-5">
        <SocialAuthButtons mode={mode} />
        <p className="text-center text-xs leading-relaxed text-muted-foreground">
          {t("auth.googleTermsPrefix")}{" "}
          <Link
            href="/terms"
            className="underline-offset-2 transition-colors hover:text-foreground hover:underline"
          >
            {t("auth.termsOfService")}
          </Link>{" "}
          {t("auth.and")}{" "}
          <Link
            href="/privacy"
            className="underline-offset-2 transition-colors hover:text-foreground hover:underline"
          >
            {t("auth.privacyPolicy")}
          </Link>
          .
        </p>
      </div>
    </AuthPageShell>
  );
}
