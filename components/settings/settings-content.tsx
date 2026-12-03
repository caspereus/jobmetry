import type { ReactNode } from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type SettingsPageHeaderProps = {
  title: string;
  description?: string;
};

export function SettingsPageHeader({
  title,
  description,
}: SettingsPageHeaderProps) {
  return (
    <div className="space-y-1">
      <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}

type SettingsSectionProps = {
  title?: string;
  children: ReactNode;
};

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <section className="space-y-3">
      {title ? (
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
      ) : null}
      {children}
    </section>
  );
}

type SettingsCardProps = {
  children: ReactNode;
  divided?: boolean;
  className?: string;
};

export function SettingsCard({
  children,
  divided = false,
  className,
}: SettingsCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/60",
        divided && "divide-y divide-dashed divide-border/60",
        className,
      )}
    >
      {children}
    </div>
  );
}

type SettingsFieldRowProps = {
  label: string;
  children: ReactNode;
};

export function SettingsFieldRow({ label, children }: SettingsFieldRowProps) {
  return (
    <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <Label className="shrink-0 text-base font-semibold text-foreground sm:w-40">
        {label}
      </Label>
      <div className="min-w-0 flex-1 sm:max-w-md">{children}</div>
    </div>
  );
}

type SettingsPreferenceRowProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function SettingsPreferenceRow({
  title,
  description,
  children,
}: SettingsPreferenceRowProps) {
  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
      <div className="min-w-0 space-y-1 sm:max-w-sm">
        <Label className="text-base font-semibold text-foreground">{title}</Label>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="min-w-0 shrink-0 sm:w-52">{children}</div>
    </div>
  );
}

type SettingsActionRowProps = {
  title: string;
  description: string;
  action: ReactNode;
  destructive?: boolean;
};

export function SettingsActionRow({
  title,
  description,
  action,
  destructive = false,
}: SettingsActionRowProps) {
  return (
    <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-1">
        <h4
          className={cn(
            "text-base font-semibold",
            destructive ? "text-destructive" : "text-foreground",
          )}
        >
          {title}
        </h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="shrink-0">{action}</div>
    </div>
  );
}
