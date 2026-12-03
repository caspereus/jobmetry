<img src=".github/readme-icon.png" alt="Jobmetry logo" width="120">

# Jobmetry

Track job applications and interviews in one place.

## Features

- Application tracking with table and kanban views
- Interview stages, calendar and preparation
- CV builder with sharing and PDF export
- Public profiles and analytics
- PPh 21 calculator and blog
- Indonesian and English

## Development

Requires Node.js 20 or later, Yarn 1 and a Supabase project.

```bash
git clone https://github.com/caspereus/jobmetry.git
cd jobmetry
yarn install --frozen-lockfile
cp .env.example .env.local
yarn dev
```

Fill in `.env.local`, apply the database migrations (see [supabase/README.md](supabase/README.md)), then open [http://localhost:3000](http://localhost:3000).

Built with Next.js, React, Tailwind CSS and Supabase. See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute.
