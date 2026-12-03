"use client";

import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { getUserInitials } from "@/lib/auth/user-profile";
import { sharedCvPath } from "@/lib/cv/share";
import { cn } from "@/lib/utils";
import type { SharedPublicProfile } from "@/types/profile";

const REGISTER_HREF =
  "/register?utm_source=profile_share&utm_medium=referral&utm_campaign=shared_profile";

type PublicProfileViewProps = {
  profile: SharedPublicProfile;
  poweredByLabel: string;
  experienceTitle: string;
  educationTitle: string;
  skillsTitle: string;
  viewCvLabel: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
};

function formatRange(startDate: string, endDate: string) {
  const start = startDate.trim();
  const end = endDate.trim();
  if (!start && !end) {
    return null;
  }
  if (start && end) {
    return `${start} to ${end}`;
  }
  return start || end;
}

const ease = [0.16, 1, 0.3, 1] as const;

function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function StackLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const className = cn(
    "flex w-full items-center justify-between gap-2 rounded-xl",
    "border border-black/10 bg-white px-4 py-3.5",
    "text-base font-medium text-[#111]",
    "transition-colors hover:border-black/25 hover:bg-white",
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function CompactEntry({
  title,
  subtitle,
  range,
  description,
}: {
  title: string;
  subtitle?: string | null;
  range?: string | null;
  description?: string | null;
}) {
  return (
    <li className="space-y-2 py-5 first:pt-3 last:pb-1">
      <div className="flex items-baseline justify-between gap-3">
        <p className="min-w-0 text-base font-semibold tracking-tight text-[#111]">
          {title}
        </p>
        {range ? (
          <p className="shrink-0 text-sm tabular-nums text-[#555]">{range}</p>
        ) : null}
      </div>
      {subtitle ? (
        <p className="text-base font-medium text-[#111]">{subtitle}</p>
      ) : null}
      {description ? (
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-[#1a1a1a]">
          {description}
        </p>
      ) : null}
    </li>
  );
}

export function PublicProfileView({
  profile,
  poweredByLabel,
  experienceTitle,
  educationTitle,
  skillsTitle,
  viewCvLabel,
  ctaLabel,
}: PublicProfileViewProps) {
  const initials = getUserInitials(profile.displayName || profile.username);
  const featuredCvHref = profile.featuredCvShareToken
    ? sharedCvPath(profile.featuredCvShareToken)
    : null;
  const displayName = profile.displayName || profile.username;

  return (
    <div className="min-h-dvh bg-[#f7f7f5] text-[#111]">
      <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pb-10 pt-5 sm:px-6 sm:pt-8">
        <FadeIn className="flex flex-1 flex-col gap-6">
          <header>
            <BrandLogo href="/" size="sm" className="text-[#111]" />
          </header>

          <section className="flex flex-col items-start gap-4 text-left">
            <div className="relative size-24 overflow-hidden rounded-full border border-black/10 bg-white shadow-sm">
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
                  className="flex size-full items-center justify-center font-brand text-2xl font-semibold text-[#444]"
                >
                  {initials}
                </span>
              )}
            </div>

            <div className="space-y-1.5">
              <h1 className="font-brand text-3xl font-semibold tracking-tight text-[#111]">
                {displayName}
              </h1>
              {profile.headline ? (
                <p className="text-lg leading-snug text-[#222]">
                  {profile.headline}
                </p>
              ) : null}
              <p className="text-base text-[#444]">@{profile.username}</p>
            </div>

            {profile.bio ? (
              <p className="whitespace-pre-wrap text-base leading-relaxed text-[#222]">
                {profile.bio}
              </p>
            ) : null}
          </section>

          <nav className="flex flex-col gap-2.5" aria-label="Links">
            {featuredCvHref ? (
              <StackLink href={featuredCvHref}>
                <span className="inline-flex items-center gap-2">
                  <FileText className="size-4 text-[#333]" aria-hidden />
                  {viewCvLabel}
                </span>
                <ArrowUpRight className="size-4 text-[#555]" aria-hidden />
              </StackLink>
            ) : null}
            {profile.links.map((link) => (
              <StackLink
                key={`${link.label}-${link.url}`}
                href={link.url}
                external
              >
                <span>{link.label}</span>
                <ArrowUpRight className="size-4 text-[#555]" aria-hidden />
              </StackLink>
            ))}
          </nav>

          {(profile.experience.length > 0 ||
            profile.education.length > 0 ||
            profile.skills.length > 0) && (
            <div className="space-y-8 border-t border-black/10 pt-6">
              {profile.experience.length > 0 ? (
                <section className="space-y-1">
                  <h2 className="text-sm font-semibold text-[#111]">
                    {experienceTitle}
                  </h2>
                  <ul className="divide-y divide-black/[0.08]">
                    {profile.experience.map((item) => (
                      <CompactEntry
                        key={item.id}
                        title={item.title || item.company}
                        subtitle={item.title ? item.company : null}
                        range={formatRange(item.startDate, item.endDate)}
                        description={item.description}
                      />
                    ))}
                  </ul>
                </section>
              ) : null}

              {profile.education.length > 0 ? (
                <section className="space-y-1">
                  <h2 className="text-sm font-semibold text-[#111]">
                    {educationTitle}
                  </h2>
                  <ul className="divide-y divide-black/[0.08]">
                    {profile.education.map((item) => (
                      <CompactEntry
                        key={item.id}
                        title={item.degree || item.school}
                        subtitle={item.degree ? item.school : null}
                        range={formatRange(item.startDate, item.endDate)}
                        description={item.description}
                      />
                    ))}
                  </ul>
                </section>
              ) : null}

              {profile.skills.length > 0 ? (
                <section className="space-y-2.5">
                  <h2 className="text-sm font-semibold text-[#111]">
                    {skillsTitle}
                  </h2>
                  <p className="text-base leading-relaxed text-[#222]">
                    {profile.skills.join(" · ")}
                  </p>
                </section>
              ) : null}
            </div>
          )}

          <footer className="mt-auto space-y-1.5 border-t border-black/10 pt-6">
            <p className="text-sm text-[#444]">{poweredByLabel}</p>
            <Link
              href={REGISTER_HREF}
              className="inline-block text-base font-medium text-[#111] underline-offset-4 hover:underline"
            >
              {ctaLabel}
            </Link>
          </footer>
        </FadeIn>
      </div>
    </div>
  );
}
