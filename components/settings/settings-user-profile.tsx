"use client";

import { getUserInitials, type UserProfile } from "@/lib/auth/user-profile";
import { cn } from "@/lib/utils";

type SettingsUserProfileProps = {
  profile: UserProfile;
  className?: string;
  "aria-label"?: string;
};

export function SettingsUserProfile({
  profile,
  className,
  "aria-label": ariaLabel,
}: SettingsUserProfileProps) {
  const initials = getUserInitials(profile.name);

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "flex items-center gap-4 rounded-2xl border border-border/60 p-5",
        className,
      )}
    >
      <div className="relative size-14 shrink-0 overflow-hidden rounded-full border border-border/60 bg-muted">
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt=""
            className="size-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <span
            aria-hidden
            className="flex size-full items-center justify-center text-sm font-semibold text-muted-foreground"
          >
            {initials}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-heading text-base font-semibold tracking-tight text-foreground">
          {profile.name}
        </p>
        {profile.email ? (
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {profile.email}
          </p>
        ) : null}
      </div>
    </section>
  );
}
