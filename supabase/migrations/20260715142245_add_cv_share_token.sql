-- Public share links for CVs: opaque token unlocks a read-only view

alter table public.user_cvs
  add column if not exists share_token text;

create unique index if not exists user_cvs_share_token_uidx
  on public.user_cvs (share_token)
  where share_token is not null;

comment on column public.user_cvs.share_token is
  'Opaque token for a public read-only CV link. Null means sharing is off.';
