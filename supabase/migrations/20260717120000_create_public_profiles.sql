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
