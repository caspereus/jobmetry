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
