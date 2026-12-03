-- Personal answer bank: user-owned Q&A items with optional template source

create table if not exists public.user_answer_bank_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  question_en text not null default '',
  question_id text not null default '',
  content_en text not null default '',
  content_id text not null default '',
  template_slug text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists user_answer_bank_items_user_sort_idx
  on public.user_answer_bank_items (user_id, sort_order);

drop trigger if exists set_user_answer_bank_items_updated_at on public.user_answer_bank_items;

create trigger set_user_answer_bank_items_updated_at
  before update on public.user_answer_bank_items
  for each row
  execute function public.set_updated_at();

alter table public.user_answer_bank_items enable row level security;

create policy "Users can read own answer bank items"
  on public.user_answer_bank_items
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert own answer bank items"
  on public.user_answer_bank_items
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update own answer bank items"
  on public.user_answer_bank_items
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "Users can delete own answer bank items"
  on public.user_answer_bank_items
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.user_answer_bank_items to authenticated;
