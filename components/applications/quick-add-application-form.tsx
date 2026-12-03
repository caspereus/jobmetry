"use client";

import Link from "next/link";
import { type FormEvent, useId, useRef, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/motion/select";
import { FieldError } from "@/components/ui/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/providers/toast-provider";
import { createApplicationSchema, type CreateApplicationInput } from "@/lib/applications/schemas";
import { fieldClassName, selectClassName } from "@/lib/forms/styles";
import {
  flattenZodFieldErrors,
  focusFirstInvalidField,
} from "@/lib/forms/utils";
import { getApplicationStatusLabels } from "@/lib/i18n/labels/applications";
import { useTranslations } from "@/hooks/use-translations";
import {
  APPLICATION_STATUSES,
  type ApplicationStatus,
  type JobApplicationWithCompany,
} from "@/types/applications";

type QuickAddApplicationFormProps = {
  companySuggestions: string[];
  onSaved: (application: JobApplicationWithCompany) => void;
  onCancel: () => void;
  onCreate: (input: CreateApplicationInput) => Promise<JobApplicationWithCompany>;
  isSubmitting?: boolean;
};

type FormValues = {
  companyName: string;
  position: string;
  currentStatus: ApplicationStatus;
  appliedDate: string;
  jobUrl: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  companyName: "",
  position: "",
  currentStatus: "applied",
  appliedDate: "",
  jobUrl: "",
};

export function QuickAddApplicationForm({
  companySuggestions,
  onSaved,
  onCancel,
  onCreate,
  isSubmitting = false,
}: QuickAddApplicationFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const toast = useToast();
  const { t } = useTranslations();
  const statusLabels = getApplicationStatusLabels(t);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  const datalistId = useId();

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setFieldErrors((current) => ({ ...current, [key]: undefined }));
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    const payload = {
      companyName: values.companyName.trim(),
      position: values.position.trim(),
      currentStatus: values.currentStatus,
      appliedDate: values.appliedDate || null,
      jobUrl: values.jobUrl.trim() || null,
    };

    const parsed = createApplicationSchema.safeParse(payload);
    if (!parsed.success) {
      const errors = flattenZodFieldErrors<keyof FormValues>(parsed.error);
      setFieldErrors(errors);
      toast.error(
        parsed.error.flatten().formErrors[0] ??
          t("applications.toast.validationError"),
      );
      focusFirstInvalidField(formRef.current);
      return;
    }

    try {
      const application = await onCreate(parsed.data);
      setValues(initialValues);
      onSaved(application);
    } catch {
      // Mutation hook surfaces the error toast.
    }
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-border/60 bg-muted/20 p-4 sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-1.5">
          <Label htmlFor="quick-add-company" className="text-xs">
            {t("applications.quickAdd.company")}
          </Label>
          <Input
            id="quick-add-company"
            list={companySuggestions.length > 0 ? datalistId : undefined}
            className={fieldClassName}
            value={values.companyName}
            onChange={(event) => updateField("companyName", event.target.value)}
            placeholder="Acme Inc."
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.companyName}
            aria-describedby={
              fieldErrors.companyName ? "quick-add-company-error" : undefined
            }
            autoFocus
          />
          {companySuggestions.length > 0 ? (
            <datalist id={datalistId}>
              {companySuggestions.map((name) => (
                <option key={name} value={name} />
              ))}
            </datalist>
          ) : null}
          <FieldError
            id="quick-add-company-error"
            message={fieldErrors.companyName}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="quick-add-role" className="text-xs">
            {t("applications.quickAdd.role")}
          </Label>
          <Input
            id="quick-add-role"
            className={fieldClassName}
            value={values.position}
            onChange={(event) => updateField("position", event.target.value)}
            placeholder="Account Manager"
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.position}
            aria-describedby={
              fieldErrors.position ? "quick-add-role-error" : undefined
            }
          />
          <FieldError id="quick-add-role-error" message={fieldErrors.position} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="quick-add-status" className="text-xs">
            {t("applications.quickAdd.status")}
          </Label>
          <Select
            triggerId="quick-add-status"
            value={values.currentStatus}
            onValueChange={(value) =>
              updateField("currentStatus", value as ApplicationStatus)
            }
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {APPLICATION_STATUSES.filter((status) => status !== "archived").map(
                (status) => (
                  <SelectItem key={status} value={status}>
                    {statusLabels[status]}
                  </SelectItem>
                ),
              )}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="quick-add-applied-date" className="text-xs">
            {t("applications.quickAdd.appliedDate")}
          </Label>
          <Input
            id="quick-add-applied-date"
            type="date"
            className={fieldClassName}
            value={values.appliedDate}
            onChange={(event) => updateField("appliedDate", event.target.value)}
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.appliedDate}
            aria-describedby={
              fieldErrors.appliedDate ? "quick-add-applied-date-error" : undefined
            }
          />
          <FieldError
            id="quick-add-applied-date-error"
            message={fieldErrors.appliedDate}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2 lg:col-span-1">
          <Label htmlFor="quick-add-job-url" className="text-xs">
            {t("applications.quickAdd.jobUrl")}
          </Label>
          <Input
            id="quick-add-job-url"
            type="url"
            className={fieldClassName}
            value={values.jobUrl}
            onChange={(event) => updateField("jobUrl", event.target.value)}
            placeholder="https://..."
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.jobUrl}
            aria-describedby={
              fieldErrors.jobUrl ? "quick-add-job-url-error" : undefined
            }
          />
          <FieldError id="quick-add-job-url-error" message={fieldErrors.jobUrl} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="submit" size="sm" disabled={isSubmitting} aria-busy={isSubmitting || undefined}>
          {isSubmitting
            ? t("applications.quickAdd.saving")
            : t("applications.quickAdd.submit")}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {t("applications.quickAdd.cancel")}
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          nativeButton={false}
          render={<Link href="/applications/new" />}
          disabled={isSubmitting}
          className="text-muted-foreground"
        >
          {t("applications.quickAdd.fullForm")}
        </Button>
      </div>
    </form>
  );
}
