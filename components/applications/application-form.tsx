"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { SearchInput } from "@/components/applications/search-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/motion/select";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { FieldError } from "@/components/ui/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/providers/toast-provider";
import {
  fieldClassName,
  selectClassName,
} from "@/lib/forms/styles";
import { focusFirstInvalidField } from "@/lib/forms/utils";
import {
  createApplicationSchema,
  updateApplicationSchema,
} from "@/lib/applications/schemas";
import { redirectAfterToast } from "@/lib/toast/redirect";
import {
  getApplicationStatusLabels,
  getEmploymentTypeLabels,
  getWorkplaceTypeLabels,
} from "@/lib/i18n/labels/applications";
import { useTranslations } from "@/hooks/use-translations";
import {
  APPLICATION_STATUSES,
  EMPLOYMENT_TYPES,
  WORKPLACE_TYPES,
  type Company,
  type JobApplicationWithCompany,
} from "@/types/applications";

type ApplicationFormMode = "create" | "edit";
type CompanyMode = "existing" | "new";

type CvOption = {
  id: string;
  title: string;
};

type ApplicationFormValues = {
  companyId: string;
  companyName: string;
  position: string;
  jobUrl: string;
  location: string;
  workplaceType: string;
  employmentType: string;
  source: string;
  appliedDate: string;
  currentStatus: string;
  salaryMinimum: string;
  salaryMaximum: string;
  salaryCurrency: string;
  priority: string;
  cvId: string;
  jobDescription: string;
  notes: string;
};

type FormErrors = Partial<Record<keyof ApplicationFormValues, string>>;

type ApplicationFormProps = {
  mode: ApplicationFormMode;
  companies: Company[];
  cvs: CvOption[];
  application?: JobApplicationWithCompany;
};

type ApiValidationIssues = {
  fieldErrors?: Record<string, string[] | undefined>;
  formErrors?: string[];
};

type ApiResult = {
  application?: JobApplicationWithCompany;
  error?: string;
  issues?: ApiValidationIssues;
};

function getInitialValues(
  application?: JobApplicationWithCompany,
): ApplicationFormValues {
  return {
    companyId: application?.company.id ?? "",
    companyName: "",
    position: application?.position ?? "",
    jobUrl: application?.jobUrl ?? "",
    location: application?.location ?? "",
    workplaceType: application?.workplaceType ?? "",
    employmentType: application?.employmentType ?? "",
    source: application?.source ?? "",
    appliedDate: application?.appliedDate ?? "",
    currentStatus: application?.currentStatus ?? "wishlist",
    salaryMinimum:
      application?.salaryMinimum == null ? "" : String(application.salaryMinimum),
    salaryMaximum:
      application?.salaryMaximum == null ? "" : String(application.salaryMaximum),
    salaryCurrency: application?.salaryCurrency ?? "USD",
    priority: application?.priority == null ? "" : String(application.priority),
    cvId: application?.cvId ?? application?.cv?.id ?? "",
    jobDescription: application?.jobDescription ?? "",
    notes: application?.notes ?? "",
  };
}

function getSnapshot(values: ApplicationFormValues, companyMode: CompanyMode) {
  return JSON.stringify({ values, companyMode });
}

function getNumberOrNull(value: string) {
  const trimmed = value.trim();
  return trimmed ? Number(trimmed) : null;
}

function buildPayload(values: ApplicationFormValues, companyMode: CompanyMode) {
  return {
    ...(companyMode === "existing"
      ? { companyId: values.companyId || undefined }
      : { companyName: values.companyName.trim() }),
    position: values.position.trim(),
    jobUrl: values.jobUrl.trim() || null,
    location: values.location.trim() || null,
    workplaceType: values.workplaceType || null,
    employmentType: values.employmentType || null,
    source: values.source.trim() || null,
    appliedDate: values.appliedDate || null,
    currentStatus: values.currentStatus,
    salaryMinimum: getNumberOrNull(values.salaryMinimum),
    salaryMaximum: getNumberOrNull(values.salaryMaximum),
    salaryCurrency: values.salaryCurrency.trim().toUpperCase(),
    priority: getNumberOrNull(values.priority),
    cvId: values.cvId || null,
    jobDescription: values.jobDescription.trim() || null,
    notes: values.notes.trim() || null,
  };
}

function getFieldErrors(issues?: ApiValidationIssues): FormErrors {
  const errors: FormErrors = {};

  for (const [field, messages] of Object.entries(issues?.fieldErrors ?? {})) {
    if (messages?.[0] && field in getInitialValues()) {
      errors[field as keyof ApplicationFormValues] = messages[0];
    }
  }

  return errors;
}

export function ApplicationForm({
  mode,
  companies,
  cvs,
  application,
}: ApplicationFormProps) {
  const router = useRouter();
  const toast = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const { t } = useTranslations();
  const workplaceLabels = getWorkplaceTypeLabels(t);
  const employmentLabels = getEmploymentTypeLabels(t);
  const statusLabels = getApplicationStatusLabels(t);
  const initialValues = useMemo(() => getInitialValues(application), [application]);
  const initialCompanyMode: CompanyMode = mode === "edit" ? "existing" : "new";
  const [values, setValues] = useState<ApplicationFormValues>(initialValues);
  const [companyMode, setCompanyMode] = useState<CompanyMode>(initialCompanyMode);
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    getSnapshot(initialValues, initialCompanyMode),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLeaveDialog, setShowLeaveDialog] = useState(false);
  const [pendingLeaveHref, setPendingLeaveHref] = useState<string | null>(null);
  const [companySearch, setCompanySearch] = useState("");

  const isDirty = getSnapshot(values, companyMode) !== savedSnapshot;
  const isEdit = mode === "edit";
  const linkedCvId = application?.cv?.id;
  const linkedCvTitle = application?.cv?.title;
  const companySearchQuery = companySearch.trim().toLowerCase();
  const hasMatchingCompanies =
    companySearchQuery.length === 0 ||
    companies.some((company) =>
      company.name.toLowerCase().includes(companySearchQuery),
    );
  const cvOptions = useMemo(() => {
    if (!linkedCvId || !linkedCvTitle) {
      return cvs;
    }

    if (cvs.some((cv) => cv.id === linkedCvId)) {
      return cvs;
    }

    return [{ id: linkedCvId, title: linkedCvTitle }, ...cvs];
  }, [cvs, linkedCvId, linkedCvTitle]);

  useEffect(() => {
    if (!isDirty || isSubmitting) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isDirty, isSubmitting]);

  function updateSelectValue(name: keyof ApplicationFormValues, value: string) {
    setValues((current) => ({
      ...current,
      [name]: name === "salaryCurrency" ? value.toUpperCase() : value,
    }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function updateValue(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: name === "salaryCurrency" ? value.toUpperCase() : value,
    }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleCompanyModeChange(nextMode: CompanyMode) {
    setCompanyMode(nextMode);
    setValues((current) => ({
      ...current,
      companyId: nextMode === "existing" ? current.companyId : "",
      companyName: nextMode === "new" ? current.companyName : "",
    }));
    setErrors((current) => ({ ...current, companyId: undefined, companyName: undefined }));
  }

  function handleCancel(event: MouseEvent<HTMLAnchorElement>) {
    if (!isDirty) {
      return;
    }

    event.preventDefault();
    setPendingLeaveHref(
      event.currentTarget.getAttribute("href") ??
        (isEdit ? `/applications/${application?.id}` : "/applications"),
    );
    setShowLeaveDialog(true);
  }

  function confirmLeave() {
    if (pendingLeaveHref) {
      router.push(pendingLeaveHref);
    }
    setShowLeaveDialog(false);
    setPendingLeaveHref(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const payload = buildPayload(values, companyMode);
    const parsed = (isEdit ? updateApplicationSchema : createApplicationSchema).safeParse(
      payload,
    );

    if (!parsed.success) {
      const issues = parsed.error.flatten();
      setErrors(getFieldErrors(issues));
      toast.error(
        issues.formErrors[0] ?? t("applications.toast.validationError"),
      );
      setIsSubmitting(false);
      focusFirstInvalidField(formRef.current);
      return;
    }

    try {
      const response = await fetch(
        isEdit ? `/api/applications/${application?.id}` : "/api/applications",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed.data),
        },
      );
      const result = (await response.json()) as ApiResult;

      if (!response.ok) {
        setErrors(getFieldErrors(result.issues));
        toast.error(
          result.issues?.formErrors?.[0] ??
            result.error ??
            `Failed to ${isEdit ? "update" : "create"} application.`,
        );
        setIsSubmitting(false);
        focusFirstInvalidField(formRef.current);
        return;
      }

      if (result.application) {
        const nextValues = getInitialValues(result.application);
        setValues(nextValues);
        setCompanyMode("existing");
        setSavedSnapshot(getSnapshot(nextValues, "existing"));
      } else {
        setSavedSnapshot(getSnapshot(values, companyMode));
      }

      router.refresh();

      if (isEdit && application) {
        redirectAfterToast(toast, router, {
          title: t("applications.toast.updated"),
          description: t("applications.toast.updatedDescription"),
          href: `/applications/${application.id}`,
        });
        return;
      }

      redirectAfterToast(toast, router, {
        title: t("applications.toast.created"),
        description: t("applications.toast.createdDescription"),
        href: "/applications",
      });
    } catch {
      toast.error(t("applications.toast.genericError"));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="w-full space-y-6 rounded-xl border border-border/60 bg-card p-4 sm:p-6 lg:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="companySelector">Company</Label>
          <Select
            triggerId="companySelector"
            value={companyMode === "new" ? "__new__" : values.companyId}
            onOpenChange={(open) => {
              if (!open) {
                setCompanySearch("");
              }
            }}
            onValueChange={(value) => {
              if (value === "__new__") {
                handleCompanyModeChange("new");
                return;
              }

              handleCompanyModeChange("existing");
              setValues((current) => ({
                ...current,
                companyId: value,
                companyName: "",
              }));
            }}
            disabled={isSubmitting}
          >
            <SelectTrigger
              className={selectClassName}
              aria-invalid={!!errors.companyId || !!errors.companyName}
              aria-describedby={
                errors.companyId || errors.companyName ? "company-error" : undefined
              }
            >
              <SelectValue
                placeholder={
                  companies.length > 0 ? "Select a company" : "Create a new company"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {companies.length > 0 ? (
                <div
                  className="mb-1 border-b border-border/60 p-1"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                    }
                  }}
                >
                  <SearchInput
                    value={companySearch}
                    onChange={setCompanySearch}
                    placeholder="Search companies…"
                    ariaLabel="Search companies"
                    size="sm"
                  />
                </div>
              ) : null}
              <div className="max-h-48 overflow-y-auto">
                {companies.length > 0 && !hasMatchingCompanies ? (
                  <p className="px-2.5 py-2 text-sm text-muted-foreground">
                    No companies match
                  </p>
                ) : null}
                {companies.map((company) => {
                  const matches =
                    companySearchQuery.length === 0 ||
                    company.name.toLowerCase().includes(companySearchQuery);

                  return (
                    <SelectItem
                      key={company.id}
                      value={company.id}
                      hidden={!matches}
                    >
                      {company.name}
                    </SelectItem>
                  );
                })}
                <SelectItem value="__new__">Create a new company</SelectItem>
              </div>
            </SelectContent>
          </Select>
          <FieldError
            id="company-error"
            message={errors.companyName ?? errors.companyId}
          />
        </div>

        {companyMode === "new" ? (
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="companyName">New company name</Label>
            <Input
              id="companyName"
              name="companyName"
              value={values.companyName}
              onChange={updateValue}
              aria-invalid={!!errors.companyName}
              aria-describedby={errors.companyName ? "companyName-error" : undefined}
              disabled={isSubmitting}
              className={fieldClassName}
              placeholder="Acme Inc."
            />
            <FieldError id="companyName-error" message={errors.companyName} />
          </div>
        ) : null}

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="position">Position</Label>
          <Input
            id="position"
            name="position"
            value={values.position}
            onChange={updateValue}
            aria-invalid={!!errors.position}
            aria-describedby={errors.position ? "position-error" : undefined}
            disabled={isSubmitting}
            className={fieldClassName}
            placeholder="Marketing Coordinator"
          />
          <FieldError id="position-error" message={errors.position} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="jobUrl">Job URL</Label>
          <Input
            id="jobUrl"
            name="jobUrl"
            type="url"
            value={values.jobUrl}
            onChange={updateValue}
            aria-invalid={!!errors.jobUrl}
            aria-describedby={errors.jobUrl ? "jobUrl-error" : undefined}
            disabled={isSubmitting}
            className={fieldClassName}
            placeholder="https://company.com/careers/role"
          />
          <FieldError id="jobUrl-error" message={errors.jobUrl} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="cvId">{t("applications.form.cv")}</Label>
          <Select
            triggerId="cvId"
            value={values.cvId}
            onValueChange={(value) => updateSelectValue("cvId", value)}
            disabled={isSubmitting}
          >
            <SelectTrigger
              className={selectClassName}
              aria-invalid={!!errors.cvId}
              aria-describedby={
                errors.cvId
                  ? "cvId-error"
                  : cvOptions.length === 0
                    ? "cvId-hint"
                    : undefined
              }
            >
              <SelectValue placeholder={t("applications.form.cvNone")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">{t("applications.form.cvNone")}</SelectItem>
              {cvOptions.map((cv) => (
                <SelectItem key={cv.id} value={cv.id}>
                  {cv.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {cvOptions.length === 0 ? (
            <p id="cvId-hint" className="text-xs text-muted-foreground">
              {t("applications.form.cvEmptyHint")}{" "}
              <Link href="/cv" className="font-medium text-primary hover:underline">
                {t("applications.form.cvCreateLink")}
              </Link>
            </p>
          ) : null}
          <FieldError id="cvId-error" message={errors.cvId} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            name="location"
            value={values.location}
            onChange={updateValue}
            disabled={isSubmitting}
            className={fieldClassName}
            placeholder="Bangkok, Thailand"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="source">Source</Label>
          <Input
            id="source"
            name="source"
            value={values.source}
            onChange={updateValue}
            disabled={isSubmitting}
            className={fieldClassName}
            placeholder="LinkedIn, referral, website"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="workplaceType">Workplace type</Label>
          <Select
            triggerId="workplaceType"
            value={values.workplaceType}
            onValueChange={(value) => updateSelectValue("workplaceType", value)}
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue placeholder="Not specified" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Not specified</SelectItem>
              {WORKPLACE_TYPES.map((value) => (
                <SelectItem key={value} value={value}>
                  {workplaceLabels[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="employmentType">Employment type</Label>
          <Select
            triggerId="employmentType"
            value={values.employmentType}
            onValueChange={(value) => updateSelectValue("employmentType", value)}
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue placeholder="Not specified" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Not specified</SelectItem>
              {EMPLOYMENT_TYPES.map((value) => (
                <SelectItem key={value} value={value}>
                  {employmentLabels[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="appliedDate">Applied date</Label>
          <Input
            id="appliedDate"
            name="appliedDate"
            type="date"
            value={values.appliedDate}
            onChange={updateValue}
            aria-invalid={!!errors.appliedDate}
            aria-describedby={errors.appliedDate ? "appliedDate-error" : undefined}
            disabled={isSubmitting}
            className={fieldClassName}
          />
          <FieldError id="appliedDate-error" message={errors.appliedDate} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="currentStatus">Status</Label>
          <Select
            triggerId="currentStatus"
            value={values.currentStatus}
            onValueChange={(value) => updateSelectValue("currentStatus", value)}
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {APPLICATION_STATUSES.map((value) => (
                <SelectItem key={value} value={value}>
                  {statusLabels[value]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryMinimum">Salary minimum</Label>
          <Input
            id="salaryMinimum"
            name="salaryMinimum"
            type="number"
            min="0"
            step="0.01"
            value={values.salaryMinimum}
            onChange={updateValue}
            aria-invalid={!!errors.salaryMinimum}
            aria-describedby={errors.salaryMinimum ? "salaryMinimum-error" : undefined}
            disabled={isSubmitting}
            className={fieldClassName}
          />
          <FieldError id="salaryMinimum-error" message={errors.salaryMinimum} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryMaximum">Salary maximum</Label>
          <Input
            id="salaryMaximum"
            name="salaryMaximum"
            type="number"
            min="0"
            step="0.01"
            value={values.salaryMaximum}
            onChange={updateValue}
            aria-invalid={!!errors.salaryMaximum}
            aria-describedby={errors.salaryMaximum ? "salaryMaximum-error" : undefined}
            disabled={isSubmitting}
            className={fieldClassName}
          />
          <FieldError id="salaryMaximum-error" message={errors.salaryMaximum} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="salaryCurrency">Currency</Label>
          <Input
            id="salaryCurrency"
            name="salaryCurrency"
            value={values.salaryCurrency}
            onChange={updateValue}
            aria-invalid={!!errors.salaryCurrency}
            aria-describedby={errors.salaryCurrency ? "salaryCurrency-error" : undefined}
            disabled={isSubmitting}
            maxLength={3}
            className={fieldClassName}
            placeholder="USD"
          />
          <FieldError id="salaryCurrency-error" message={errors.salaryCurrency} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="priority">Priority</Label>
          <Input
            id="priority"
            name="priority"
            type="number"
            min="1"
            max="5"
            value={values.priority}
            onChange={updateValue}
            aria-invalid={!!errors.priority}
            aria-describedby={errors.priority ? "priority-error" : undefined}
            disabled={isSubmitting}
            className={fieldClassName}
            placeholder="1-5"
          />
          <FieldError id="priority-error" message={errors.priority} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="jobDescription">Job description</Label>
          <Textarea
            id="jobDescription"
            name="jobDescription"
            rows={6}
            value={values.jobDescription}
            onChange={updateValue}
            disabled={isSubmitting}
            placeholder="Paste the role summary, responsibilities, or requirements."
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            name="notes"
            rows={4}
            value={values.notes}
            onChange={updateValue}
            disabled={isSubmitting}
            placeholder="Contacts, next steps, prep notes, or reminders."
          />
        </div>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <Link
              href={isEdit ? `/applications/${application?.id}` : "/applications"}
              onClick={handleCancel}
            />
          }
          className="h-11 sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting || undefined}
          className="h-11 sm:w-auto"
        >
          {isSubmitting ? "Saving..." : isEdit ? "Save changes" : "Save application"}
        </Button>
      </div>
    </form>

    <ConfirmDialog
      open={showLeaveDialog}
      title="Leave without saving?"
      description="You have unsaved changes that will be lost if you leave this form."
      confirmLabel="Leave"
      cancelLabel="Stay"
      onConfirm={confirmLeave}
      onCancel={() => {
        setShowLeaveDialog(false);
        setPendingLeaveHref(null);
      }}
    />
    </>
  );
}
