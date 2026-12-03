"use client";

import { Check, Copy, ExternalLink, LoaderCircle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";

import { useToast } from "@/components/providers/toast-provider";
import {
  SettingsCard,
  SettingsPageHeader,
  SettingsSection,
} from "@/components/settings/settings-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCvs } from "@/hooks/use-cvs";
import {
  useOwnerPublicProfile,
  usePublicProfileMutations,
} from "@/hooks/use-public-profile";
import { useTranslations } from "@/hooks/use-translations";
import {
  getUserInitials,
  type UserProfile,
} from "@/lib/auth/user-profile";
import { selectClassName } from "@/lib/forms/styles";
import { USERNAME_PATTERN } from "@/lib/profile/schemas";
import { publicProfilePath } from "@/lib/profile/share";
import { absoluteUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { OwnerPublicProfile, ProfileLink } from "@/types/profile";

type DraftExperience = {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
};

type DraftEducation = {
  id: string;
  school: string;
  degree: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
};

type ProfileDraft = {
  username: string;
  displayName: string;
  headline: string;
  bio: string;
  avatarUrl: string;
  links: ProfileLink[];
  skillsText: string;
  featuredCvId: string;
  isPublished: boolean;
  experience: DraftExperience[];
  education: DraftEducation[];
};

type SettingsPublicProfileViewProps = {
  userProfile: UserProfile | null;
  initialProfile?: OwnerPublicProfile | null;
};

function emptyDraft(userProfile: UserProfile | null): ProfileDraft {
  return {
    username: "",
    displayName: userProfile?.name ?? "",
    headline: "",
    bio: "",
    avatarUrl: userProfile?.avatarUrl ?? "",
    links: [],
    skillsText: "",
    featuredCvId: "",
    isPublished: false,
    experience: [],
    education: [],
  };
}

function profileToDraft(
  profile: OwnerPublicProfile,
  userProfile: UserProfile | null,
): ProfileDraft {
  return {
    username: profile.username,
    displayName: profile.displayName || userProfile?.name || "",
    headline: profile.headline,
    bio: profile.bio,
    avatarUrl: profile.avatarUrl || userProfile?.avatarUrl || "",
    links: profile.links.length > 0 ? profile.links : [],
    skillsText: profile.skills.join(", "),
    featuredCvId: profile.featuredCvId ?? "",
    isPublished: profile.isPublished,
    experience: profile.experience.map((item) => ({
      id: item.id,
      company: item.company,
      title: item.title,
      location: item.location,
      startDate: item.startDate,
      endDate: item.endDate,
      description: item.description,
    })),
    education: profile.education.map((item) => ({
      id: item.id,
      school: item.school,
      degree: item.degree,
      location: item.location,
      startDate: item.startDate,
      endDate: item.endDate,
      description: item.description,
    })),
  };
}

function parseSkills(value: string): string[] {
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function Field({
  label,
  htmlFor,
  children,
  hint,
}: {
  label: string;
  htmlFor?: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function ProfileErrorBanner({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
    >
      {message}
    </div>
  );
}

export function SettingsPublicProfileView({
  userProfile,
  initialProfile = null,
}: SettingsPublicProfileViewProps) {
  const { t } = useTranslations();
  const toast = useToast();
  const { data: profile } = useOwnerPublicProfile(initialProfile);
  const { saveMutation } = usePublicProfileMutations();
  const { data: cvs = [] } = useCvs();
  const draftSourceKey = profile
    ? `${profile.userId}:${profile.updatedAt}:${userProfile?.id ?? ""}`
    : `empty:${userProfile?.id ?? ""}`;
  const [draftSource, setDraftSource] = useState(draftSourceKey);
  const [draft, setDraft] = useState<ProfileDraft>(() =>
    profile ? profileToDraft(profile, userProfile) : emptyDraft(userProfile),
  );
  const [copied, setCopied] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  if (draftSource !== draftSourceKey) {
    setDraftSource(draftSourceKey);
    setDraft(
      profile ? profileToDraft(profile, userProfile) : emptyDraft(userProfile),
    );
  }

  const shareableCvs = useMemo(
    () => cvs.filter((cv) => Boolean(cv.shareToken)),
    [cvs],
  );

  const isLive = Boolean(profile?.isPublished);
  const visibleError =
    localError ||
    (saveMutation.error instanceof Error
      ? saveMutation.error.message
      : saveMutation.isError
        ? t("settings.publicProfile.toast.saveError")
        : null);
  const publicUrl =
    profile?.username || draft.username
      ? absoluteUrl(
          publicProfilePath(profile?.username || draft.username),
        )
      : null;
  const previewPath =
    isLive && profile?.username
      ? publicProfilePath(profile.username)
      : null;
  const initials = getUserInitials(
    draft.displayName || draft.username || userProfile?.name || "?",
  );

  function updateDraft<K extends keyof ProfileDraft>(
    key: K,
    value: ProfileDraft[K],
  ) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function showError(message: string) {
    setLocalError(message);
    toast.error(message);
  }

  function buildPayload(isPublished: boolean) {
    const username = draft.username.trim().toLowerCase().replace(/^-+|-+$/g, "");

    if (username.length < 3) {
      showError(t("settings.publicProfile.errors.usernameRequired"));
      return null;
    }

    if (!USERNAME_PATTERN.test(username)) {
      showError(t("settings.publicProfile.errors.usernameInvalid"));
      return null;
    }

    if (draft.username !== username) {
      updateDraft("username", username);
    }

    setLocalError(null);

    const rawAvatar = draft.avatarUrl.trim();
    let avatarUrl: string | null = null;
    if (rawAvatar) {
      try {
        avatarUrl = new URL(rawAvatar).toString();
      } catch {
        // Ignore invalid avatar URLs so publish/save still works.
        avatarUrl = null;
      }
    }

    return {
      username,
      displayName:
        draft.displayName.trim() || userProfile?.name || username,
      headline: draft.headline.trim(),
      bio: draft.bio.trim(),
      avatarUrl,
      links: draft.links.filter((link) => {
        if (!link.label.trim() || !link.url.trim()) {
          return false;
        }
        try {
          new URL(link.url.trim());
          return true;
        } catch {
          return false;
        }
      }),
      skills: parseSkills(draft.skillsText),
      featuredCvId: draft.featuredCvId || null,
      isPublished,
      experience: draft.experience.map((item) => ({
        id: item.id,
        company: item.company,
        title: item.title,
        location: item.location,
        startDate: item.startDate,
        endDate: item.endDate,
        description: item.description,
      })),
      education: draft.education.map((item) => ({
        id: item.id,
        school: item.school,
        degree: item.degree,
        location: item.location,
        startDate: item.startDate,
        endDate: item.endDate,
        description: item.description,
      })),
    };
  }

  async function handleCopy() {
    if (!publicUrl || !isLive) {
      showError(t("settings.publicProfile.errors.publishBeforeCopy"));
      return;
    }
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showError(t("settings.publicProfile.errors.copyFailed"));
    }
  }

  function handleSave() {
    const payload = buildPayload(draft.isPublished);
    if (!payload) {
      return;
    }
    saveMutation.mutate(payload);
  }

  function handleTogglePublish() {
    const nextPublished = !isLive;
    const payload = buildPayload(nextPublished);
    if (!payload) {
      return;
    }
    updateDraft("isPublished", nextPublished);
    saveMutation.mutate(payload, {
      onError: () => {
        updateDraft("isPublished", isLive);
      },
    });
  }

  return (
    <div className="space-y-8 pb-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <SettingsPageHeader title={t("settings.publicProfile.title")} />
        <span
          className={cn(
            "inline-flex w-fit shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium",
            isLive
              ? "bg-foreground text-background"
              : "bg-muted text-muted-foreground",
          )}
        >
          {isLive
            ? t("settings.publicProfile.published")
            : t("settings.publicProfile.draft")}
        </span>
      </div>

      <SettingsCard className="overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-full border border-border/60 bg-muted">
            {draft.avatarUrl ? (
              <img
                src={draft.avatarUrl}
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
          <div className="min-w-0 flex-1 space-y-1">
            <p className="truncate font-heading text-base font-semibold tracking-tight">
              {draft.displayName || t("settings.publicProfile.placeholders.displayName")}
            </p>
            <p className="truncate text-sm text-muted-foreground">
              {draft.headline ||
                (draft.username
                  ? `@${draft.username}`
                  : t("settings.publicProfile.previewEmptyHeadline"))}
            </p>
          </div>
          {previewPath ? (
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5"
              render={<Link href={previewPath} />}
            >
              <ExternalLink className="size-3.5" aria-hidden />
              {t("settings.publicProfile.openPreview")}
            </Button>
          ) : null}
        </div>
      </SettingsCard>

      <SettingsSection title={t("settings.publicProfile.visibilityTitle")}>
        <div className="space-y-3">
          {visibleError ? <ProfileErrorBanner message={visibleError} /> : null}
          <SettingsCard divided>
          <div className="space-y-3 p-5">
            <Field
              label={t("settings.publicProfile.fields.username")}
              htmlFor="profile-username"
              hint={t("settings.publicProfile.usernameHint")}
            >
              <div className="flex overflow-hidden rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
                <span className="flex items-center border-r border-input bg-muted/40 px-2.5 text-xs text-muted-foreground sm:text-sm">
                  /u/
                </span>
                <Input
                  id="profile-username"
                  value={draft.username}
                  onChange={(event) =>
                    updateDraft(
                      "username",
                      event.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9-]/g, ""),
                    )
                  }
                  placeholder={t("settings.publicProfile.placeholders.username")}
                  autoComplete="off"
                  spellCheck={false}
                  className="border-0 focus-visible:ring-0"
                />
              </div>
            </Field>
          </div>

          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-medium text-foreground">
                {isLive
                  ? t("settings.publicProfile.published")
                  : t("settings.publicProfile.draft")}
              </p>
              <p className="text-sm text-muted-foreground">
                {isLive
                  ? t("settings.publicProfile.publishedHint")
                  : t("settings.publicProfile.draftHint")}
              </p>
            </div>
            <Button
              type="button"
              variant={isLive ? "outline" : "default"}
              size="sm"
              disabled={saveMutation.isPending}
              onClick={handleTogglePublish}
            >
              {saveMutation.isPending ? (
                <LoaderCircle className="size-3.5 animate-spin" aria-hidden />
              ) : null}
              {isLive
                ? t("settings.publicProfile.unpublish")
                : t("settings.publicProfile.publish")}
            </Button>
          </div>

          {publicUrl ? (
            <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center">
              <Input
                readOnly
                value={publicUrl}
                className="font-mono text-xs"
                onFocus={(event) => event.currentTarget.select()}
                aria-label={publicUrl}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => void handleCopy()}
                disabled={!isLive || saveMutation.isPending}
                className="shrink-0 gap-1.5"
              >
                {copied ? (
                  <Check className="size-3.5" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
                {copied
                  ? t("settings.publicProfile.copied")
                  : t("settings.publicProfile.copyLink")}
              </Button>
            </div>
          ) : null}
          {!isLive && draft.username.trim().length >= 3 ? (
            <p className="px-5 pb-5 text-xs text-muted-foreground">
              {t("settings.publicProfile.publishToShare")}
            </p>
          ) : null}
        </SettingsCard>
        </div>
      </SettingsSection>

      <SettingsSection title={t("settings.publicProfile.basicsTitle")}>
        <SettingsCard className="space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label={t("settings.publicProfile.fields.displayName")}
              htmlFor="profile-display-name"
            >
              <Input
                id="profile-display-name"
                value={draft.displayName}
                onChange={(event) =>
                  updateDraft("displayName", event.target.value)
                }
                placeholder={t(
                  "settings.publicProfile.placeholders.displayName",
                )}
              />
            </Field>
            <Field
              label={t("settings.publicProfile.fields.headline")}
              htmlFor="profile-headline"
            >
              <Input
                id="profile-headline"
                value={draft.headline}
                onChange={(event) =>
                  updateDraft("headline", event.target.value)
                }
                placeholder={t("settings.publicProfile.placeholders.headline")}
              />
            </Field>
          </div>
          <Field
            label={t("settings.publicProfile.fields.bio")}
            htmlFor="profile-bio"
          >
            <Textarea
              id="profile-bio"
              rows={4}
              value={draft.bio}
              onChange={(event) => updateDraft("bio", event.target.value)}
              placeholder={t("settings.publicProfile.placeholders.bio")}
            />
          </Field>
          <Field
            label={t("settings.publicProfile.fields.avatarUrl")}
            htmlFor="profile-avatar"
          >
            <Input
              id="profile-avatar"
              value={draft.avatarUrl}
              onChange={(event) => updateDraft("avatarUrl", event.target.value)}
              placeholder={t("settings.publicProfile.placeholders.avatarUrl")}
            />
          </Field>
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("settings.publicProfile.linksTitle")}>
        <SettingsCard className="space-y-3 p-5">
          {draft.links.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("settings.publicProfile.emptyLinks")}
            </p>
          ) : (
            draft.links.map((link, index) => (
              <div
                key={`link-${index}`}
                className="grid gap-2 sm:grid-cols-[minmax(0,8rem)_1fr_auto]"
              >
                <Input
                  value={link.label}
                  onChange={(event) => {
                    const next = [...draft.links];
                    next[index] = { ...link, label: event.target.value };
                    updateDraft("links", next);
                  }}
                  placeholder={t(
                    "settings.publicProfile.placeholders.linkLabel",
                  )}
                />
                <Input
                  value={link.url}
                  onChange={(event) => {
                    const next = [...draft.links];
                    next[index] = { ...link, url: event.target.value };
                    updateDraft("links", next);
                  }}
                  placeholder={t("settings.publicProfile.placeholders.linkUrl")}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() =>
                    updateDraft(
                      "links",
                      draft.links.filter((_, i) => i !== index),
                    )
                  }
                  aria-label={t("settings.publicProfile.remove")}
                >
                  <Trash2 className="size-3.5" aria-hidden />
                </Button>
              </div>
            ))
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              updateDraft("links", [...draft.links, { label: "", url: "" }])
            }
            disabled={draft.links.length >= 8}
          >
            <Plus className="size-3.5" aria-hidden />
            {t("settings.publicProfile.addLink")}
          </Button>
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("settings.publicProfile.featuredCvTitle")}>
        <SettingsCard className="space-y-3 p-5">
          <p className="text-sm text-muted-foreground">
            {t("settings.publicProfile.featuredCvHint")}
          </p>
          <select
            className={selectClassName}
            value={draft.featuredCvId}
            onChange={(event) =>
              updateDraft("featuredCvId", event.target.value)
            }
          >
            <option value="">{t("common.none")}</option>
            {shareableCvs.map((cv) => (
              <option key={cv.id} value={cv.id}>
                {cv.title}
              </option>
            ))}
          </select>
          {shareableCvs.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              {t("settings.publicProfile.featuredCvEmpty")}
            </p>
          ) : null}
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("settings.publicProfile.experienceTitle")}>
        <div className="space-y-3">
          {draft.experience.length === 0 ? (
            <SettingsCard className="p-5">
              <p className="text-sm text-muted-foreground">
                {t("settings.publicProfile.emptyExperience")}
              </p>
            </SettingsCard>
          ) : (
            draft.experience.map((item, index) => (
              <SettingsCard key={item.id} className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("settings.publicProfile.experienceTitle")} #{index + 1}
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() =>
                      updateDraft(
                        "experience",
                        draft.experience.filter((_, i) => i !== index),
                      )
                    }
                    aria-label={t("settings.publicProfile.remove")}
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t("settings.publicProfile.fields.jobTitle")}>
                    <Input
                      value={item.title}
                      onChange={(event) => {
                        const next = [...draft.experience];
                        next[index] = { ...item, title: event.target.value };
                        updateDraft("experience", next);
                      }}
                    />
                  </Field>
                  <Field label={t("settings.publicProfile.fields.company")}>
                    <Input
                      value={item.company}
                      onChange={(event) => {
                        const next = [...draft.experience];
                        next[index] = { ...item, company: event.target.value };
                        updateDraft("experience", next);
                      }}
                    />
                  </Field>
                  <Field label={t("settings.publicProfile.fields.location")}>
                    <Input
                      value={item.location}
                      onChange={(event) => {
                        const next = [...draft.experience];
                        next[index] = { ...item, location: event.target.value };
                        updateDraft("experience", next);
                      }}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label={t("settings.publicProfile.fields.startDate")}>
                      <Input
                        value={item.startDate}
                        onChange={(event) => {
                          const next = [...draft.experience];
                          next[index] = {
                            ...item,
                            startDate: event.target.value,
                          };
                          updateDraft("experience", next);
                        }}
                        placeholder={t(
                          "settings.publicProfile.placeholders.date",
                        )}
                      />
                    </Field>
                    <Field label={t("settings.publicProfile.fields.endDate")}>
                      <Input
                        value={item.endDate}
                        onChange={(event) => {
                          const next = [...draft.experience];
                          next[index] = {
                            ...item,
                            endDate: event.target.value,
                          };
                          updateDraft("experience", next);
                        }}
                        placeholder={t(
                          "settings.publicProfile.placeholders.datePresent",
                        )}
                      />
                    </Field>
                  </div>
                </div>
                <Field label={t("settings.publicProfile.fields.description")}>
                  <Textarea
                    rows={3}
                    value={item.description}
                    onChange={(event) => {
                      const next = [...draft.experience];
                      next[index] = {
                        ...item,
                        description: event.target.value,
                      };
                      updateDraft("experience", next);
                    }}
                  />
                </Field>
              </SettingsCard>
            ))
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              updateDraft("experience", [
                ...draft.experience,
                {
                  id: crypto.randomUUID(),
                  company: "",
                  title: "",
                  location: "",
                  startDate: "",
                  endDate: "",
                  description: "",
                },
              ])
            }
          >
            <Plus className="size-3.5" aria-hidden />
            {t("settings.publicProfile.addExperience")}
          </Button>
        </div>
      </SettingsSection>

      <SettingsSection title={t("settings.publicProfile.educationTitle")}>
        <div className="space-y-3">
          {draft.education.length === 0 ? (
            <SettingsCard className="p-5">
              <p className="text-sm text-muted-foreground">
                {t("settings.publicProfile.emptyEducation")}
              </p>
            </SettingsCard>
          ) : (
            draft.education.map((item, index) => (
              <SettingsCard key={item.id} className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("settings.publicProfile.educationTitle")} #{index + 1}
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() =>
                      updateDraft(
                        "education",
                        draft.education.filter((_, i) => i !== index),
                      )
                    }
                    aria-label={t("settings.publicProfile.remove")}
                  >
                    <Trash2 className="size-3.5" aria-hidden />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={t("settings.publicProfile.fields.school")}>
                    <Input
                      value={item.school}
                      onChange={(event) => {
                        const next = [...draft.education];
                        next[index] = { ...item, school: event.target.value };
                        updateDraft("education", next);
                      }}
                    />
                  </Field>
                  <Field label={t("settings.publicProfile.fields.degree")}>
                    <Input
                      value={item.degree}
                      onChange={(event) => {
                        const next = [...draft.education];
                        next[index] = { ...item, degree: event.target.value };
                        updateDraft("education", next);
                      }}
                    />
                  </Field>
                  <Field label={t("settings.publicProfile.fields.location")}>
                    <Input
                      value={item.location}
                      onChange={(event) => {
                        const next = [...draft.education];
                        next[index] = { ...item, location: event.target.value };
                        updateDraft("education", next);
                      }}
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label={t("settings.publicProfile.fields.startDate")}>
                      <Input
                        value={item.startDate}
                        onChange={(event) => {
                          const next = [...draft.education];
                          next[index] = {
                            ...item,
                            startDate: event.target.value,
                          };
                          updateDraft("education", next);
                        }}
                        placeholder={t(
                          "settings.publicProfile.placeholders.date",
                        )}
                      />
                    </Field>
                    <Field label={t("settings.publicProfile.fields.endDate")}>
                      <Input
                        value={item.endDate}
                        onChange={(event) => {
                          const next = [...draft.education];
                          next[index] = {
                            ...item,
                            endDate: event.target.value,
                          };
                          updateDraft("education", next);
                        }}
                        placeholder={t(
                          "settings.publicProfile.placeholders.datePresent",
                        )}
                      />
                    </Field>
                  </div>
                </div>
                <Field label={t("settings.publicProfile.fields.description")}>
                  <Textarea
                    rows={3}
                    value={item.description}
                    onChange={(event) => {
                      const next = [...draft.education];
                      next[index] = {
                        ...item,
                        description: event.target.value,
                      };
                      updateDraft("education", next);
                    }}
                  />
                </Field>
              </SettingsCard>
            ))
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() =>
              updateDraft("education", [
                ...draft.education,
                {
                  id: crypto.randomUUID(),
                  school: "",
                  degree: "",
                  location: "",
                  startDate: "",
                  endDate: "",
                  description: "",
                },
              ])
            }
          >
            <Plus className="size-3.5" aria-hidden />
            {t("settings.publicProfile.addEducation")}
          </Button>
        </div>
      </SettingsSection>

      <SettingsSection title={t("settings.publicProfile.skillsTitle")}>
        <SettingsCard className="space-y-2 p-5">
          <Field
            label={t("settings.publicProfile.fields.skills")}
            htmlFor="profile-skills"
            hint={t("settings.publicProfile.skillsHint")}
          >
            <Textarea
              id="profile-skills"
              rows={3}
              value={draft.skillsText}
              onChange={(event) =>
                updateDraft("skillsText", event.target.value)
              }
              placeholder={t("settings.publicProfile.placeholders.skills")}
            />
          </Field>
        </SettingsCard>
      </SettingsSection>

      {visibleError ? (
        <div className="sm:hidden">
          <ProfileErrorBanner message={visibleError} />
        </div>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border/60 bg-background/90 px-4 py-3 backdrop-blur-md sm:static sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="mx-auto flex max-w-3xl flex-col gap-2 sm:max-w-none sm:items-end">
          {visibleError ? (
            <p className="hidden text-sm text-destructive sm:block" role="alert">
              {visibleError}
            </p>
          ) : null}
          <Button
            type="button"
            onClick={handleSave}
            disabled={saveMutation.isPending}
            className="gap-1.5 self-end"
          >
            {saveMutation.isPending ? (
              <LoaderCircle className="size-3.5 animate-spin" aria-hidden />
            ) : null}
            {saveMutation.isPending
              ? t("settings.publicProfile.saving")
              : t("common.save")}
          </Button>
        </div>
      </div>
    </div>
  );
}
