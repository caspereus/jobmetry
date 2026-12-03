-- Interview pipeline stages per job application

create table if not exists public.interview_stages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  application_id uuid not null references public.job_applications (id) on delete cascade,
  name text not null,
  stage_type text not null check (
    stage_type in (
      'recruiter_screening',
      'hiring_manager',
      'technical',
      'live_coding',
      'take_home',
      'system_design',
      'culture_fit',
      'final',
      'offer_discussion',
      'custom'
    )
  ),
  custom_type_label text,
  status text not null default 'pending' check (
    status in (
      'pending',
      'scheduled',
      'completed',
      'passed',
      'failed',
      'cancelled'
    )
  ),
  scheduled_at timestamptz,
  timezone text,
  duration_minutes integer check (
    duration_minutes is null
    or (duration_minutes > 0 and duration_minutes <= 480)
  ),
  interview_format text check (
    interview_format is null
    or interview_format in ('phone', 'video', 'in_person', 'async', 'hybrid')
  ),
  meeting_link text,
  interviewers text[] not null default '{}',
  preparation_notes text,
  post_interview_notes text,
  result text,
  next_step text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint interview_stages_custom_label_check check (
    stage_type <> 'custom'
    or (custom_type_label is not null and length(trim(custom_type_label)) > 0)
  )
);

create index if not exists interview_stages_application_sort_idx
  on public.interview_stages (application_id, sort_order);

create index if not exists interview_stages_user_scheduled_idx
  on public.interview_stages (user_id, scheduled_at)
  where scheduled_at is not null and status in ('scheduled', 'pending');

create index if not exists interview_stages_application_id_idx
  on public.interview_stages (application_id);

drop trigger if exists set_interview_stages_updated_at on public.interview_stages;

create trigger set_interview_stages_updated_at
  before update on public.interview_stages
  for each row
  execute function public.set_updated_at();

alter table public.interview_stages enable row level security;

create policy "Users can read own interview stages"
  on public.interview_stages
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own interview stages"
  on public.interview_stages
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own interview stages"
  on public.interview_stages
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own interview stages"
  on public.interview_stages
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.interview_stages to authenticated;

-- Follow-up reminders tied to interview stages

create table if not exists public.interview_reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  stage_id uuid not null references public.interview_stages (id) on delete cascade,
  remind_at timestamptz not null,
  message text,
  dismissed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists interview_reminders_user_remind_idx
  on public.interview_reminders (user_id, remind_at)
  where dismissed_at is null;

create index if not exists interview_reminders_stage_id_idx
  on public.interview_reminders (stage_id);

alter table public.interview_reminders enable row level security;

create policy "Users can read own interview reminders"
  on public.interview_reminders
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own interview reminders"
  on public.interview_reminders
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own interview reminders"
  on public.interview_reminders
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own interview reminders"
  on public.interview_reminders
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.interview_reminders to authenticated;
