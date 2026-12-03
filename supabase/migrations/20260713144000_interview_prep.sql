-- Per-interview preparation workspace

alter table public.companies
  add column if not exists research_notes text;

alter table public.interview_stages
  add column if not exists prep_data jsonb not null default '{}'::jsonb;
