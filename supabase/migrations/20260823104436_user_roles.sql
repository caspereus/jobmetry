-- Readable admin role for the signed-in user. JWT app_metadata can be stale
-- until the next sign-in; this table is the source the app can query.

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
