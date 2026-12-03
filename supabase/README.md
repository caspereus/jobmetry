# Supabase

## Environment

App auth uses the publishable (or anon) key. Account deletion also needs a server-only admin key in `.env.local`:

```bash
SUPABASE_SECRET_KEY=...          # preferred (new secret key)
# or
SUPABASE_SERVICE_ROLE_KEY=...    # legacy service_role key
```

Never expose this key to the browser (`NEXT_PUBLIC_*`). Find it in Supabase Dashboard → Project Settings → API.

## Apply migrations

Run the SQL files in `migrations/` against your Supabase project (SQL Editor or CLI):

1. `20260713140000_create_companies.sql`
2. `20260713141000_create_job_applications.sql`

Or run the combined script `apply-all.sql` in the SQL Editor (Dashboard → SQL → New query).

With the Supabase CLI (after `supabase link`):

```bash
supabase db push
```

## Seed data

Edit `seed.sql` and replace `YOUR_USER_ID` with your `auth.users` id, then run it in the SQL Editor.

You can find your user id in Supabase Dashboard → Authentication → Users.

## Tables

- `companies` — user-scoped company records
- `job_applications` — user-scoped job application pipeline
- `interview_stages` / `interview_reminders` — interview tracking
- `user_answer_bank_items` — reusable interview answers
- `user_cvs` — document-style CV drafts (JSON content)

Tables use Row Level Security so users can only access their own rows.
