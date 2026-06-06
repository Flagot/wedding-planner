This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

This app uses a database and file uploads, neither of which can rely on the
local filesystem on Vercel (serverless functions have an ephemeral, mostly
read-only filesystem). The project is configured to use:

- **Turso** (libSQL) for the database — works in production while local dev
  still uses a SQLite file.
- **Vercel Blob** for uploaded payment receipts — used automatically in
  production while local dev saves files to `public/uploads`.

### 1. Create a Turso database

```bash
# Install the Turso CLI, then:
turso auth login
turso db create wedding-planner
turso db show wedding-planner --url        # -> DATABASE_URL (libsql://...)
turso db tokens create wedding-planner     # -> TURSO_AUTH_TOKEN
```

Create the tables in Turso, then seed the services. Prisma Migrate can't run
against a remote Turso DB (it connects over HTTP), so apply the generated
migration SQL with the Turso CLI instead:

```bash
# 1. Create the tables (run from the project root)
turso db shell wedding-planner < ./prisma/migrations/20260606064136_init/migration.sql

# 2. Seed the 6 services. The seed script reads DATABASE_URL + TURSO_AUTH_TOKEN,
#    so set them in your shell first (PowerShell example):
$env:DATABASE_URL="libsql://your-db-name-org.turso.io"
$env:TURSO_AUTH_TOKEN="your-turso-auth-token"
npm run db:seed
```

### 2. Connect a Vercel Blob store

In your Vercel project: **Storage → Create → Blob**, then connect it to the
project. Vercel injects `BLOB_READ_WRITE_TOKEN` automatically — no code changes
needed.

### 3. Set environment variables in Vercel

Add these under **Project → Settings → Environment Variables** (see
`.env.example`):

| Variable             | Value                                            |
| -------------------- | ------------------------------------------------ |
| `DATABASE_URL`       | Your Turso `libsql://...` URL                    |
| `TURSO_AUTH_TOKEN`   | Token from `turso db tokens create`              |
| `ADMIN_PASSWORD`     | A strong password for the `/admin` dashboard     |
| `BLOB_READ_WRITE_TOKEN` | Added automatically when you connect Blob     |

### 4. Deploy

Push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new).
The build command (`prisma generate && next build`) and `postinstall` hook are
already configured.

> Note: receipt uploads are capped at 4 MB to stay within Vercel's serverless
> request body limit. For larger files, switch to Vercel Blob client-side
> uploads.
