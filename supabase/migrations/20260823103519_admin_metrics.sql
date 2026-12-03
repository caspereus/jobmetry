-- Admin product metrics. Role lives in auth.users.raw_app_meta_data.role
-- (app_metadata), never user_metadata.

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
    )
  ) into result;

  return result;
end;
$$;

comment on function public.get_admin_metrics() is
  'Product usage for admins: WAU, MAU, and applications created this month.';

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
