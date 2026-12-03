-- Extend admin metrics with application coverage and recent account activity.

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
