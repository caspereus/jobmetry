-- Job applications pipeline (user-scoped)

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
