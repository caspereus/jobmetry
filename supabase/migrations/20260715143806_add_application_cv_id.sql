-- Optional link from a job application to the CV used when applying

alter table public.job_applications
  add column if not exists cv_id uuid references public.user_cvs (id) on delete set null;

create index if not exists job_applications_cv_id_idx
  on public.job_applications (cv_id)
  where cv_id is not null;

comment on column public.job_applications.cv_id is
  'Optional CV the user used for this application. Null when unset or the CV was deleted.';
