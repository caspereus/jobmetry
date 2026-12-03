"use client";

import {
  type FormEvent,
  useMemo,
  useRef,
  useState,
} from "react";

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
import { Textarea } from "@/components/ui/textarea";
import {
  fromLocalDatetimeInputValue,
  getDefaultTimezone,
  toLocalDatetimeInputValue,
} from "@/lib/interviews/format";
import { useInterviewStageMutations } from "@/hooks/use-interview-stages";
import {
  createInterviewReminderSchema,
  createInterviewStageSchema,
  updateInterviewStageSchema,
} from "@/lib/interviews/schemas";
import { fieldClassName, selectClassName } from "@/lib/forms/styles";
import {
  flattenZodFieldErrors,
  focusFirstInvalidField,
} from "@/lib/forms/utils";
import { cn } from "@/lib/utils";
import {
  getInterviewFormatLabels,
  getInterviewStageStatusLabels,
  getInterviewStageTypeLabels,
} from "@/lib/i18n/labels/interviews";
import { useTranslations } from "@/hooks/use-translations";
import {
  getDefaultStageName,
  INTERVIEW_FORMATS,
  INTERVIEW_STAGE_STATUSES,
  INTERVIEW_STAGE_TYPES,
  type InterviewStage,
  type InterviewStageType,
} from "@/types/interviews";

type InterviewStageFormProps = {
  applicationId: string;
  stage?: InterviewStage;
  onSaved: () => void;
  onCancel: () => void;
};

type FormValues = {
  name: string;
  stageType: InterviewStageType;
  customTypeLabel: string;
  status: string;
  scheduledAt: string;
  timezone: string;
  durationMinutes: string;
  interviewFormat: string;
  meetingLink: string;
  interviewers: string;
  preparationNotes: string;
  postInterviewNotes: string;
  result: string;
  nextStep: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getInitialValues(stage?: InterviewStage): FormValues {
  return {
    name: stage?.name ?? "",
    stageType: stage?.stageType ?? "recruiter_screening",
    customTypeLabel: stage?.customTypeLabel ?? "",
    status: stage?.status ?? "pending",
    scheduledAt: toLocalDatetimeInputValue(stage?.scheduledAt ?? null),
    timezone: stage?.timezone ?? getDefaultTimezone(),
    durationMinutes:
      stage?.durationMinutes == null ? "" : String(stage.durationMinutes),
    interviewFormat: stage?.interviewFormat ?? "",
    meetingLink: stage?.meetingLink ?? "",
    interviewers: stage?.interviewers.join(", ") ?? "",
    preparationNotes: stage?.preparationNotes ?? "",
    postInterviewNotes: stage?.postInterviewNotes ?? "",
    result: stage?.result ?? "",
    nextStep: stage?.nextStep ?? "",
  };
}

export function InterviewStageForm({
  applicationId,
  stage,
  onSaved,
  onCancel,
}: InterviewStageFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const { t } = useTranslations();
  const stageTypeLabels = getInterviewStageTypeLabels(t);
  const stageStatusLabels = getInterviewStageStatusLabels(t);
  const formatLabels = getInterviewFormatLabels(t);
  const isEdit = Boolean(stage);
  const [values, setValues] = useState<FormValues>(() => getInitialValues(stage));
  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { createStageMutation, updateStageMutation } =
    useInterviewStageMutations(applicationId);
  const saveMutation = isEdit ? updateStageMutation : createStageMutation;
  const isSubmitting = saveMutation.isPending;

  const showCustomType = values.stageType === "custom";

  const autoName = useMemo(() => {
    if (isEdit || values.name.trim()) {
      return values.name;
    }
    return getDefaultStageName(values.stageType, t);
  }, [isEdit, t, values.name, values.stageType]);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setFieldErrors((current) => ({ ...current, [key]: undefined }));
    setFormError(null);
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (key === "stageType" && !isEdit && !current.name.trim()) {
        next.name = getDefaultStageName(value as InterviewStageType, t);
      }
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const payload = {
      name: (values.name.trim() || autoName).trim(),
      stageType: values.stageType,
      customTypeLabel: showCustomType ? values.customTypeLabel.trim() || null : null,
      status: values.status,
      scheduledAt: fromLocalDatetimeInputValue(values.scheduledAt),
      timezone: values.timezone.trim() || null,
      durationMinutes: values.durationMinutes.trim()
        ? Number(values.durationMinutes)
        : null,
      interviewFormat: values.interviewFormat || null,
      meetingLink: values.meetingLink.trim() || null,
      interviewers: values.interviewers,
      preparationNotes: values.preparationNotes.trim() || null,
      postInterviewNotes: values.postInterviewNotes.trim() || null,
      result: values.result.trim() || null,
      nextStep: values.nextStep.trim() || null,
    };

    if (isEdit) {
      const parsed = updateInterviewStageSchema.safeParse(payload);
      if (!parsed.success) {
        const errors = flattenZodFieldErrors<keyof FormValues>(parsed.error);
        setFieldErrors(errors);
        setFormError(
          parsed.error.flatten().formErrors[0] ??
            "Please fix the highlighted fields.",
        );
        focusFirstInvalidField(formRef.current);
        return;
      }

      updateStageMutation.mutate(
        { stageId: stage!.id, input: parsed.data },
        { onSuccess: onSaved },
      );
      return;
    }

    const parsed = createInterviewStageSchema.safeParse(payload);
    if (!parsed.success) {
      const errors = flattenZodFieldErrors<keyof FormValues>(parsed.error);
      setFieldErrors(errors);
      setFormError(
        parsed.error.flatten().formErrors[0] ??
          "Please fix the highlighted fields.",
      );
      focusFirstInvalidField(formRef.current);
      return;
    }

    createStageMutation.mutate(parsed.data, { onSuccess: onSaved });
  }

  const error =
    formError ??
    (saveMutation.error instanceof Error ? saveMutation.error.message : null);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-border/60 bg-muted/20 p-4 sm:p-5"
    >
      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="stage-name">Name</Label>
          <Input
            id="stage-name"
            className={fieldClassName}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder={autoName}
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "stage-name-error" : undefined}
          />
          <FieldError id="stage-name-error" message={fieldErrors.name} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="stage-type">Type</Label>
          <Select
            triggerId="stage-type"
            value={values.stageType}
            onValueChange={(value) =>
              updateField("stageType", value as InterviewStageType)
            }
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {INTERVIEW_STAGE_TYPES.map((type) => (
                <SelectItem key={type} value={type}>
                  {stageTypeLabels[type]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {showCustomType ? (
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="custom-type-label">Custom type label</Label>
            <Input
              id="custom-type-label"
              className={fieldClassName}
              value={values.customTypeLabel}
              onChange={(event) =>
                updateField("customTypeLabel", event.target.value)
              }
              placeholder="Panel interview, case study, etc."
              disabled={isSubmitting}
              aria-invalid={!!fieldErrors.customTypeLabel}
              aria-describedby={
                fieldErrors.customTypeLabel ? "custom-type-label-error" : undefined
              }
            />
            <FieldError
              id="custom-type-label-error"
              message={fieldErrors.customTypeLabel}
            />
          </div>
        ) : null}

        <div className="space-y-2">
          <Label htmlFor="stage-status">Status</Label>
          <Select
            triggerId="stage-status"
            value={values.status}
            onValueChange={(value) => updateField("status", value)}
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {INTERVIEW_STAGE_STATUSES.map((status) => (
                <SelectItem key={status} value={status}>
                  {stageStatusLabels[status]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="interview-format">Format</Label>
          <Select
            triggerId="interview-format"
            value={values.interviewFormat}
            onValueChange={(value) => updateField("interviewFormat", value)}
            disabled={isSubmitting}
          >
            <SelectTrigger className={selectClassName}>
              <SelectValue placeholder="Not set" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Not set</SelectItem>
              {INTERVIEW_FORMATS.map((format) => (
                <SelectItem key={format} value={format}>
                  {formatLabels[format]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="scheduled-at">Scheduled date & time</Label>
          <Input
            id="scheduled-at"
            type="datetime-local"
            className={fieldClassName}
            value={values.scheduledAt}
            onChange={(event) => updateField("scheduledAt", event.target.value)}
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.scheduledAt}
            aria-describedby={
              fieldErrors.scheduledAt ? "scheduled-at-error" : undefined
            }
          />
          <FieldError id="scheduled-at-error" message={fieldErrors.scheduledAt} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="timezone">Timezone</Label>
          <Input
            id="timezone"
            className={fieldClassName}
            value={values.timezone}
            onChange={(event) => updateField("timezone", event.target.value)}
            placeholder="America/New_York"
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            type="number"
            min={1}
            max={480}
            className={fieldClassName}
            value={values.durationMinutes}
            onChange={(event) => updateField("durationMinutes", event.target.value)}
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.durationMinutes}
            aria-describedby={
              fieldErrors.durationMinutes ? "duration-error" : undefined
            }
          />
          <FieldError id="duration-error" message={fieldErrors.durationMinutes} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="meeting-link">Meeting link</Label>
          <Input
            id="meeting-link"
            type="url"
            className={fieldClassName}
            value={values.meetingLink}
            onChange={(event) => updateField("meetingLink", event.target.value)}
            placeholder="https://..."
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.meetingLink}
            aria-describedby={
              fieldErrors.meetingLink ? "meeting-link-error" : undefined
            }
          />
          <FieldError id="meeting-link-error" message={fieldErrors.meetingLink} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="interviewers">Interviewers</Label>
          <Input
            id="interviewers"
            className={fieldClassName}
            value={values.interviewers}
            onChange={(event) => updateField("interviewers", event.target.value)}
            placeholder="Jane Doe, John Smith"
            disabled={isSubmitting}
            aria-invalid={!!fieldErrors.interviewers}
            aria-describedby={
              fieldErrors.interviewers ? "interviewers-error" : undefined
            }
          />
          <FieldError id="interviewers-error" message={fieldErrors.interviewers} />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="preparation-notes">Preparation notes</Label>
          <Textarea
            id="preparation-notes"
            rows={3}
            value={values.preparationNotes}
            onChange={(event) =>
              updateField("preparationNotes", event.target.value)
            }
            placeholder="Topics to review, questions to ask..."
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="post-interview-notes">After interview notes</Label>
          <Textarea
            id="post-interview-notes"
            rows={3}
            value={values.postInterviewNotes}
            onChange={(event) =>
              updateField("postInterviewNotes", event.target.value)
            }
            placeholder="How it went, key takeaways..."
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="result">Result</Label>
          <Input
            id="result"
            className={fieldClassName}
            value={values.result}
            onChange={(event) => updateField("result", event.target.value)}
            placeholder="Advanced to next round"
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="next-step">Next step</Label>
          <Input
            id="next-step"
            className={fieldClassName}
            value={values.nextStep}
            onChange={(event) => updateField("nextStep", event.target.value)}
            placeholder="Wait for feedback, schedule onsite..."
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm" disabled={isSubmitting} aria-busy={isSubmitting || undefined}>
          {isSubmitting ? "Saving..." : isEdit ? "Save changes" : "Add stage"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

type ReminderFormErrors = {
  remindAt?: string;
  message?: string;
};

export function ReminderForm({
  applicationId,
  stageId,
  onSaved,
  onCancel,
}: {
  applicationId: string;
  stageId: string;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [remindAt, setRemindAt] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ReminderFormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { createReminderMutation } = useInterviewStageMutations(applicationId);
  const isSubmitting = createReminderMutation.isPending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setFormError(null);

    const iso = fromLocalDatetimeInputValue(remindAt);
    const parsed = createInterviewReminderSchema.safeParse({
      remindAt: iso ?? "",
      message: message.trim() || null,
    });

    if (!parsed.success) {
      const errors = flattenZodFieldErrors<keyof ReminderFormErrors>(parsed.error);
      setFieldErrors(errors);
      setFormError(
        parsed.error.flatten().formErrors[0] ??
          "Please fix the highlighted fields.",
      );
      focusFirstInvalidField(formRef.current);
      return;
    }

    createReminderMutation.mutate(
      {
        stageId,
        input: parsed.data,
      },
      { onSuccess: onSaved },
    );
  }

  const error =
    formError ??
    (createReminderMutation.error instanceof Error
      ? createReminderMutation.error.message
      : null);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      className={cn(
        "mt-3 space-y-3 rounded-lg border border-border/60 bg-background p-3",
      )}
    >
      {error ? (
        <p
          role="alert"
          className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor={`reminder-${stageId}`}>Remind me at</Label>
        <Input
          id={`reminder-${stageId}`}
          type="datetime-local"
          className="h-10"
          value={remindAt}
          onChange={(event) => {
            setRemindAt(event.target.value);
            setFieldErrors((current) => ({ ...current, remindAt: undefined }));
            setFormError(null);
          }}
          disabled={isSubmitting}
          aria-invalid={!!fieldErrors.remindAt}
          aria-describedby={
            fieldErrors.remindAt ? `reminder-${stageId}-error` : undefined
          }
        />
        <FieldError
          id={`reminder-${stageId}-error`}
          message={fieldErrors.remindAt}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`reminder-message-${stageId}`}>Message (optional)</Label>
        <Input
          id={`reminder-message-${stageId}`}
          className="h-10"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Follow up with recruiter"
          disabled={isSubmitting}
        />
      </div>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={isSubmitting} aria-busy={isSubmitting || undefined}>
          {isSubmitting ? "Saving..." : "Schedule reminder"}
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
