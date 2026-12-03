"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { Provider } from "@supabase/supabase-js";

import { GitHubLogo } from "@/components/github-logo";
import { GoogleLogo } from "@/components/google-logo";
import { Button } from "@/components/ui/button";
import { buildAuthCallbackUrl } from "@/lib/auth-config";
import { useTranslations } from "@/hooks/use-translations";
import { createClient } from "@/utils/supabase/client";

type SocialAuthButtonsProps = {
  mode: "login" | "register";
};

type OAuthProvider = Extract<Provider, "google" | "github">;

const oauthProviders = [
  {
    provider: "google" as const,
    Logo: GoogleLogo,
    signInLabelKey: "auth.signInWithGoogle",
    signUpLabelKey: "auth.signUpWithGoogle",
    failedLabelKey: "auth.errors.googleSignInFailed",
  },
  {
    provider: "github" as const,
    Logo: GitHubLogo,
    signInLabelKey: "auth.signInWithGitHub",
    signUpLabelKey: "auth.signUpWithGitHub",
    failedLabelKey: "auth.errors.githubSignInFailed",
  },
] as const;

export function SocialAuthButtons({ mode }: SocialAuthButtonsProps) {
  const searchParams = useSearchParams();
  const { t } = useTranslations();
  const [loadingProvider, setLoadingProvider] = useState<OAuthProvider | null>(
    null,
  );
  const [authError, setAuthError] = useState<string | null>(null);

  const nextParam = searchParams.get("next");
  const isRegister = mode === "register";

  const onOAuthAuth = async (provider: OAuthProvider, failedLabelKey: string) => {
    setLoadingProvider(provider);
    setAuthError(null);

    const redirectTo = buildAuthCallbackUrl(window.location.origin, nextParam);

    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo,
      },
    });

    if (error) {
      setAuthError(error.message);
      setLoadingProvider(null);
      return;
    }

    if (data.url) {
      window.location.assign(data.url);
      return;
    }

    setAuthError(t(failedLabelKey));
    setLoadingProvider(null);
  };

  return (
    <div>
      {authError ? (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {authError}
        </p>
      ) : null}

      <div className="space-y-3">
        {oauthProviders.map(
          ({
            provider,
            Logo,
            signInLabelKey,
            signUpLabelKey,
            failedLabelKey,
          }) => {
            const isLoading = loadingProvider === provider;
            const isDisabled = loadingProvider !== null;

            return (
              <Button
                key={provider}
                type="button"
                variant="secondary"
                disabled={isDisabled}
                aria-busy={isLoading || undefined}
                className="h-11 w-full gap-2.5 text-sm font-semibold"
                size="lg"
                onClick={() => onOAuthAuth(provider, failedLabelKey)}
              >
                {isLoading ? (
                  <span
                    className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current"
                    aria-hidden
                  />
                ) : (
                  <Logo className="size-4" />
                )}
                {isRegister ? t(signUpLabelKey) : t(signInLabelKey)}
              </Button>
            );
          },
        )}
      </div>
    </div>
  );
}
