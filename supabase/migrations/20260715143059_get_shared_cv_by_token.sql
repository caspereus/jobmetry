-- Public CV share lookup without exposing the full table to anon.
-- Callers must know the opaque token; results are limited to that row.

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
