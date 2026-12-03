-- Run this file once in Supabase Dashboard → SQL Editor if migrations are not applied yet.
-- Source: supabase/migrations/

-- 1) Companies
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  website text,
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists companies_user_id_idx
  on public.companies (user_id);

create unique index if not exists companies_user_name_unique_idx
  on public.companies (user_id, lower(name));

alter table public.companies enable row level security;

create policy "Users can read own companies"
  on public.companies
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own companies"
  on public.companies
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own companies"
  on public.companies
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own companies"
  on public.companies
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.companies to authenticated;

-- 2) Job applications
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  company_id uuid not null references public.companies (id) on delete restrict,
  position text not null,
  job_url text,
  location text,
  workplace_type text check (workplace_type in ('remote', 'hybrid', 'onsite')),
  employment_type text,
  source text,
  applied_date date,
  current_status text not null default 'wishlist' check (
    current_status in (
      'wishlist',
      'preparing',
      'applied',
      'screening',
      'assessment',
      'interviewing',
      'waiting',
      'offer',
      'accepted',
      'rejected',
      'ghosted',
      'withdrawn',
      'archived'
    )
  ),
  salary_minimum numeric(12, 2) check (salary_minimum is null or salary_minimum >= 0),
  salary_maximum numeric(12, 2) check (salary_maximum is null or salary_maximum >= 0),
  salary_currency text not null default 'USD',
  priority smallint check (priority is null or (priority >= 1 and priority <= 5)),
  job_description text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  constraint job_applications_salary_range_check check (
    salary_minimum is null
    or salary_maximum is null
    or salary_minimum <= salary_maximum
  )
);

create index if not exists job_applications_user_updated_idx
  on public.job_applications (user_id, updated_at desc);

create index if not exists job_applications_user_status_idx
  on public.job_applications (user_id, current_status);

create index if not exists job_applications_company_id_idx
  on public.job_applications (company_id);

drop trigger if exists set_job_applications_updated_at on public.job_applications;

create trigger set_job_applications_updated_at
  before update on public.job_applications
  for each row
  execute function public.set_updated_at();

drop trigger if exists set_companies_updated_at on public.companies;

create trigger set_companies_updated_at
  before update on public.companies
  for each row
  execute function public.set_updated_at();

alter table public.job_applications enable row level security;

create policy "Users can read own job applications"
  on public.job_applications
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own job applications"
  on public.job_applications
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own job applications"
  on public.job_applications
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own job applications"
  on public.job_applications
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.job_applications to authenticated;

-- 3) Interview stages and reminders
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

-- Personal answer bank: user-owned Q&A items with optional template source

create table if not exists public.user_answer_bank_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  question_en text not null default '',
  question_id text not null default '',
  content_en text not null default '',
  content_id text not null default '',
  template_slug text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists user_answer_bank_items_user_sort_idx
  on public.user_answer_bank_items (user_id, sort_order);

drop trigger if exists set_user_answer_bank_items_updated_at on public.user_answer_bank_items;

create trigger set_user_answer_bank_items_updated_at
  before update on public.user_answer_bank_items
  for each row
  execute function public.set_updated_at();

alter table public.user_answer_bank_items enable row level security;

create policy "Users can read own answer bank items"
  on public.user_answer_bank_items
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own answer bank items"
  on public.user_answer_bank_items
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own answer bank items"
  on public.user_answer_bank_items
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own answer bank items"
  on public.user_answer_bank_items
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_answer_bank_items to authenticated;

-- User CVs: document-style resumes with structured JSON content

create table if not exists public.user_cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'Untitled CV',
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists user_cvs_user_updated_idx
  on public.user_cvs (user_id, updated_at desc);

drop trigger if exists set_user_cvs_updated_at on public.user_cvs;

create trigger set_user_cvs_updated_at
  before update on public.user_cvs
  for each row
  execute function public.set_updated_at();

alter table public.user_cvs enable row level security;

create policy "Users can read own cvs"
  on public.user_cvs
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own cvs"
  on public.user_cvs
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own cvs"
  on public.user_cvs
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own cvs"
  on public.user_cvs
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_cvs to authenticated;

-- Public share links for CVs
alter table public.user_cvs
  add column if not exists share_token text;

create unique index if not exists user_cvs_share_token_uidx
  on public.user_cvs (share_token)
  where share_token is not null;

comment on column public.user_cvs.share_token is
  'Opaque token for a public read-only CV link. Null means sharing is off.';

-- Public CV share lookup without exposing the full table to anon.
create or replace function public.get_shared_cv_by_token(p_token text)
returns table (
  title text,
  content jsonb,
  updated_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    c.title,
    c.content,
    c.updated_at
  from public.user_cvs as c
  where c.share_token is not null
    and c.share_token = nullif(btrim(p_token), '')
  limit 1;
$$;

comment on function public.get_shared_cv_by_token(text) is
  'Returns a single shared CV by opaque token for public read-only links.';

revoke all on function public.get_shared_cv_by_token(text) from public;
grant execute on function public.get_shared_cv_by_token(text) to anon, authenticated;

-- Optional CV used for a job application (after user_cvs exists)
alter table public.job_applications
  add column if not exists cv_id uuid references public.user_cvs (id) on delete set null;

create index if not exists job_applications_cv_id_idx
  on public.job_applications (cv_id)
  where cv_id is not null;

comment on column public.job_applications.cv_id is
  'Optional CV the user used for this application. Null when unset or the CV was deleted.';

-- Opt-in curated public profiles (username share links)
create table if not exists public.public_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  display_name text not null default '',
  headline text not null default '',
  bio text not null default '',
  avatar_url text,
  links jsonb not null default '[]'::jsonb,
  skills text[] not null default '{}'::text[],
  featured_cv_id uuid references public.user_cvs (id) on delete set null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint public_profiles_username_length
    check (char_length(username) between 3 and 30),
  constraint public_profiles_username_format
    check (username ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint public_profiles_links_is_array
    check (jsonb_typeof(links) = 'array')
);

create unique index if not exists public_profiles_username_uidx
  on public.public_profiles (username);

create index if not exists public_profiles_published_username_idx
  on public.public_profiles (username)
  where is_published = true;

comment on table public.public_profiles is
  'Curated public career profile. Unpublished by default; share via /u/{username}.';

comment on column public.public_profiles.username is
  'Unique lowercase slug for /u/{username}. Required before publishing.';

comment on column public.public_profiles.is_published is
  'When false, the profile is hidden from public lookup RPCs.';

comment on column public.public_profiles.featured_cv_id is
  'Optional CV to link on the public page; only shown when that CV has a share_token.';

drop trigger if exists set_public_profiles_updated_at on public.public_profiles;

create trigger set_public_profiles_updated_at
  before update on public.public_profiles
  for each row
  execute function public.set_updated_at();

create table if not exists public.public_profile_experience (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.public_profiles (user_id) on delete cascade,
  company text not null default '',
  title text not null default '',
  location text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists public_profile_experience_user_sort_idx
  on public.public_profile_experience (user_id, sort_order, created_at);

drop trigger if exists set_public_profile_experience_updated_at
  on public.public_profile_experience;

create trigger set_public_profile_experience_updated_at
  before update on public.public_profile_experience
  for each row
  execute function public.set_updated_at();

create table if not exists public.public_profile_education (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.public_profiles (user_id) on delete cascade,
  school text not null default '',
  degree text not null default '',
  location text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists public_profile_education_user_sort_idx
  on public.public_profile_education (user_id, sort_order, created_at);

drop trigger if exists set_public_profile_education_updated_at
  on public.public_profile_education;

create trigger set_public_profile_education_updated_at
  before update on public.public_profile_education
  for each row
  execute function public.set_updated_at();

alter table public.public_profiles enable row level security;
alter table public.public_profile_experience enable row level security;
alter table public.public_profile_education enable row level security;

create policy "Users can read own public profile"
  on public.public_profiles
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own public profile"
  on public.public_profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own public profile"
  on public.public_profiles
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own public profile"
  on public.public_profiles
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can read own profile experience"
  on public.public_profile_experience
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own profile experience"
  on public.public_profile_experience
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own profile experience"
  on public.public_profile_experience
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own profile experience"
  on public.public_profile_experience
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can read own profile education"
  on public.public_profile_education
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own profile education"
  on public.public_profile_education
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own profile education"
  on public.public_profile_education
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own profile education"
  on public.public_profile_education
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.public_profiles to authenticated;
grant select, insert, update, delete on public.public_profile_experience to authenticated;
grant select, insert, update, delete on public.public_profile_education to authenticated;

create or replace function public.get_public_profile_by_username(p_username text)
returns table (
  username text,
  display_name text,
  headline text,
  bio text,
  avatar_url text,
  links jsonb,
  skills text[],
  featured_cv_share_token text,
  featured_cv_title text,
  experience jsonb,
  education jsonb,
  updated_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.username,
    p.display_name,
    p.headline,
    p.bio,
    p.avatar_url,
    p.links,
    p.skills,
    c.share_token as featured_cv_share_token,
    c.title as featured_cv_title,
    coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'id', e.id,
            'company', e.company,
            'title', e.title,
            'location', e.location,
            'startDate', e.start_date,
            'endDate', e.end_date,
            'description', e.description,
            'sortOrder', e.sort_order
          )
          order by e.sort_order asc, e.created_at asc
        )
        from public.public_profile_experience as e
        where e.user_id = p.user_id
      ),
      '[]'::jsonb
    ) as experience,
    coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'id', ed.id,
            'school', ed.school,
            'degree', ed.degree,
            'location', ed.location,
            'startDate', ed.start_date,
            'endDate', ed.end_date,
            'description', ed.description,
            'sortOrder', ed.sort_order
          )
          order by ed.sort_order asc, ed.created_at asc
        )
        from public.public_profile_education as ed
        where ed.user_id = p.user_id
      ),
      '[]'::jsonb
    ) as education,
    p.updated_at
  from public.public_profiles as p
  left join public.user_cvs as c
    on c.id = p.featured_cv_id
    and c.user_id = p.user_id
    and c.share_token is not null
  where p.is_published = true
    and p.username = lower(nullif(btrim(p_username), ''))
  limit 1;
$$;

comment on function public.get_public_profile_by_username(text) is
  'Returns a published public profile by username for /u/{username} share links.';

revoke all on function public.get_public_profile_by_username(text) from public;
grant execute on function public.get_public_profile_by_username(text) to anon, authenticated;

-- Admin product metrics (WAU, MAU, monthly applications)
create schema if not exists private;

revoke all on schema private from public;
grant usage on schema private to postgres, service_role;

create or replace function private.caller_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (
      select (u.raw_app_meta_data ->> 'role') = 'admin'
      from auth.users as u
      where u.id = (select auth.uid())
    ),
    false
  );
$$;

revoke all on function private.caller_is_admin() from public, anon, authenticated;

create index if not exists job_applications_created_at_idx
  on public.job_applications (created_at);

create or replace function public.get_admin_metrics()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  result jsonb;
begin
  if not (
    private.caller_is_admin()
    or current_user in ('service_role', 'postgres', 'supabase_admin')
  ) then
    raise exception 'Forbidden' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'weeklyActiveUsers', (
      select count(*)::int
      from auth.users as u
      where u.last_sign_in_at >= (now() - interval '7 days')
    ),
    'monthlyActiveUsers', (
      select count(*)::int
      from auth.users as u
      where u.last_sign_in_at >= (now() - interval '30 days')
    ),
    'monthlyApplications', (
      select count(*)::int
      from public.job_applications as a
      where a.created_at >= date_trunc('month', now())
    ),
    'totalUsers', (
      select count(*)::int
      from auth.users
    ),
    'usersWithApplications', (
      select count(distinct a.user_id)::int
      from public.job_applications as a
    ),
    'totalApplications', (
      select count(*)::int
      from public.job_applications
    ),
    'applicationsByMonth', (
      select coalesce(jsonb_agg(row_to_json(m) order by m.month), '[]'::jsonb)
      from (
        select
          to_char(date_trunc('month', month_start), 'YYYY-MM') as month,
          count(a.id)::int as count
        from generate_series(
          date_trunc('month', now()) - interval '7 months',
          date_trunc('month', now()),
          interval '1 month'
        ) as month_start
        left join public.job_applications as a
          on date_trunc('month', a.created_at) = month_start
        group by month_start
      ) as m
    ),
    'recentUsers', (
      select coalesce(
        jsonb_agg(
          jsonb_build_object(
            'email', r.email,
            'lastSignInAt', r.last_sign_in_at,
            'applicationCount', r.application_count,
            'lastApplicationAt', r.last_application_at
          )
          order by r.sort_at desc nulls last
        ),
        '[]'::jsonb
      )
      from (
        select
          u.email,
          u.last_sign_in_at,
          count(a.id)::int as application_count,
          max(a.created_at) as last_application_at,
          greatest(
            u.last_sign_in_at,
            max(a.created_at),
            u.created_at
          ) as sort_at
        from auth.users as u
        left join public.job_applications as a
          on a.user_id = u.id
        group by u.id
        order by sort_at desc nulls last
        limit 20
      ) as r
    )
  ) into result;

  return result;
end;
$$;

comment on function public.get_admin_metrics() is
  'Product usage for admins: WAU, MAU, application coverage, and recent account activity.';

revoke all on function public.get_admin_metrics() from public, anon;
grant execute on function public.get_admin_metrics() to authenticated, service_role;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.caller_is_admin();
$$;

comment on function public.is_admin() is
  'True when the current user has app_metadata.role = admin.';

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

create table if not exists public.user_roles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin')),
  created_at timestamptz not null default now()
);

comment on table public.user_roles is
  'Application roles. Users can read their own row; only SQL/admin writes.';

alter table public.user_roles enable row level security;

drop policy if exists "Users can read own role" on public.user_roles;

create policy "Users can read own role"
  on public.user_roles
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

grant select on public.user_roles to authenticated;

-- Grant the admin role manually, for example:
--   insert into public.user_roles (user_id, role)
--   select id, 'admin' from auth.users where email = 'you@example.com';

create or replace function private.caller_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    coalesce(
      (
        select (u.raw_app_meta_data ->> 'role') = 'admin'
        from auth.users as u
        where u.id = (select auth.uid())
      ),
      false
    )
    or exists (
      select 1
      from public.user_roles as r
      where r.user_id = (select auth.uid())
        and r.role = 'admin'
    );
$$;

notify pgrst, 'reload schema';
