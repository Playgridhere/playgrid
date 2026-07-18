# PlayGrid

A digital sports ecosystem — landing site, a full **blog**, a **live news desk**, and an
**admin panel** — for every sport PlayGrid follows (Formula 1, Cricket, Football,
Basketball, Tennis, NASCAR, IndyCar, Volleyball, Badminton, Hockey, Baseball).

Built as a single Next.js app with API route handlers backed by MongoDB.

## Stack

- **Next.js 15** (App Router, React 19) · **TypeScript** · **Tailwind CSS v4**
- **MongoDB** (Atlas) via the official driver
- Auth: signed JWT session cookie (`jose`) + bcrypt password hashes
- Markdown rendering: `react-markdown` + `remark-gfm`
- Motion/GSAP/Lenis for the existing landing experience

## What's inside

| Area | Route(s) | Notes |
|------|----------|-------|
| Landing | `/` | Hero, sports grid, **blog glimpse**, **live ticker**, community, merch |
| Blog | `/blog`, `/blog/[slug]` | Filter by sport + search, SEO metadata, related posts, share |
| Live desk | `/live` | Filter by sport/category, search, auto-refresh feed |
| Admin | `/admin`, `/admin/login` | Dashboard + blog & news CRUD (auth-gated) |
| API | `/api/*` | `blogs`, `news`, `sports`, `auth`, `stats` (public reads, protected writes) |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run db:setup             # create indexes, seed sports + the admin user
npm run dev                  # http://localhost:3000
```

### Environment variables (`.env.local`)

| Var | Purpose |
|-----|---------|
| `MONGODB_URI` | MongoDB connection string. Use the `mongodb+srv://…` form on Vercel. Locally, a direct (non-SRV) `mongodb://host1,host2,host3/…` string is used because some networks can't resolve SRV via Node. |
| `MONGODB_DB` | Database name (`playgrid`). |
| `ADMIN_JWT_SECRET` | Long random string used to sign admin sessions. |
| `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` / `ADMIN_SEED_NAME` | The admin account created by `npm run db:setup`. |
| `NEXT_PUBLIC_SITE_URL` | Public origin, used for canonical/OG + sitemap. |

Secrets live only in `.env.local` (gitignored) and in your host's env settings — never committed.

## Content scripts

```bash
npm run db:setup            # idempotent: indexes + sports + seed admin
npm run import:blogs        # upsert content/blogs.json into MongoDB (by slug)
npm run import:news         # upsert content/news.json into MongoDB (by dedupe key)
node scripts/assemble-content.mjs   # merge content/blogs/*.json + content/news/*.json
```

All scripts load env via Node's `--env-file=.env.local` (Node ≥ 20.6).

## Slash commands (Claude Code)

Two guided, **one-at-a-time** content workflows live in `.claude/commands/`:

- **`/playgrid-blogs [sport]`** — generate and publish 15-20 posts per sport, sport by
  sport, via the API (idempotent by slug).
- **`/playgrid-news [sport]`** — fetch the latest real news across sports and add items
  one at a time, sport by sport (de-duped).

Both authenticate as the admin, then loop through sports sequentially with progress
reporting — never a single bulk fetch.

## Deploying

Deployed on Vercel. Set the same env vars in the Vercel project (use the `mongodb+srv://`
URI there), then `vercel --prod`. The MongoDB Atlas cluster must allow the deployment's
egress IPs (or `0.0.0.0/0` for serverless).

## Project layout

```
app/           routes: landing, blog, live, admin, api
components/     ui, sections, blog, live, admin, layout, fx
lib/            db, models, repo, auth, validate, api, cache, blog-utils
scripts/        db-setup, import-blogs, import-news, assemble-content
middleware.ts   guards /admin
```
