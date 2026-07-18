---
description: Generate and publish 15-20 blog posts per sport into PlayGrid's MongoDB via the API, one sport at a time.
argument-hint: "[sport-slug] (optional — limit to a single sport)"
---

# /playgrid-blogs — guided blog generation

Generate genuinely useful PlayGrid blog posts and write them to MongoDB **through the
API**, working **one sport at a time**. This is a deliberate, sequential workflow —
never generate for all sports in a single batch.

## Setup (once, at the start)

1. **Resolve the API base URL** (`$BASE`):
   - Use `$PLAYGRID_API_URL` if set, else `NEXT_PUBLIC_SITE_URL` from `.env.local`,
     else `http://localhost:3000`.
   - If `$BASE` is localhost and the dev server isn't up, start it in the background
     (`PORT=3000 npm run dev`) and wait until `GET $BASE/api/sports` returns 200.
2. **Authenticate as admin** to obtain a session cookie:
   - Read `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` from `.env.local`.
   - `curl -c /tmp/pg.cookies -X POST $BASE/api/auth/login -H 'content-type: application/json' -d '{"email":"…","password":"…"}'` → expect HTTP 200.
3. **Load the sport list**: `GET $BASE/api/sports`. If `$ARGUMENTS` names a sport slug,
   restrict the run to just that sport.

## Per-sport loop — DETAILED, do NOT batch sports together

For **each** sport, in order:

1. Announce: `▶ Generating blogs for <name>…`.
2. **Brainstorm 18-20 distinct angles**, then trim to 15-20. Mix archetypes: a tactical
   deep-dive, a beginner explainer, a "why it works" analysis, a historical
   retrospective, a data/analytics angle, an event preview framing, a myth-buster/debate,
   a role/position profile, a rule/format explainer, a "greatest ever" with reasoning, a
   trend piece, a craft/skill breakdown. List them so progress is visible.
3. **Fetch existing slugs for idempotency**: `GET $BASE/api/blogs?sport=<slug>&status=all&limit=500`
   and collect the slugs already present.
4. **For each angle, one at a time:**
   - If its slug already exists, skip it (or PATCH to refresh if the user asked to refresh).
   - Draft a **450-800 word Markdown** post in the PlayGrid voice (below).
   - Fill: `excerpt` (≤180 chars), 2-4 lowercase `tags`, `seoTitle` (≤60), `seoDescription`
     (≤155), an `author` byline (vary it), and a `publishedAt` ISO date spread across the
     last ~6 months (always before today).
   - Publish it: `curl -b /tmp/pg.cookies -X POST $BASE/api/blogs -H 'content-type: application/json' -d @post.json`
     with `"sport":"<slug>"` and `"status":"published"`.
   - Report `  ✓ <title>  (<n>/<total>)`. On HTTP 409 (slug exists) → skip; on any other
     error → log it and continue with the next post.
5. Print a one-line sport summary: `<name>: X published, Y skipped`.
6. Move to the **next sport** and repeat.

## Voice & integrity

- Explain the *why*, not just the *what*. Concrete, insightful, quietly authoritative.
- No clickbait, no filler — every post must teach something.
- Do **not** fabricate live scores/quotes or attribute invented facts to real named
  people as if reporting news. Keep numbers illustrative and analytical; prefer timeless
  analysis over "this week" reporting.

## Finish

Print a per-sport counts table and a grand total, then suggest opening `/blog` to review.
Tip: run `/playgrid-blogs <sport-slug>` to top up a single sport.
