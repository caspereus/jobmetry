-- Companies referenced by job applications (user-scoped)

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
