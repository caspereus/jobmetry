-- Public profile lookup without exposing base tables to anon.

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
