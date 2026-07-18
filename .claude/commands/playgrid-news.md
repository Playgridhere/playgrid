---
description: Fetch the latest real news across all sports and add it to PlayGrid one item at a time, sport by sport.
argument-hint: "[sport-slug] (optional — limit to a single sport)"
---

# /playgrid-news — guided live-news ingestion

Fetch the **latest** news & updates for PlayGrid sports and insert them **one item at a
time**, iterating **sport by sport**. This is a deliberate workflow — never do a single
bulk fetch for every sport at once.

## Setup (once, at the start)

1. **Resolve the API base URL** (`$BASE`): `$PLAYGRID_API_URL` → `NEXT_PUBLIC_SITE_URL`
   from `.env.local` → `http://localhost:3000`. If localhost and the dev server is down,
   start it (`PORT=3000 npm run dev`) and wait for `GET $BASE/api/sports` → 200.
2. **Authenticate as admin**: read `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` from
   `.env.local` and `POST $BASE/api/auth/login` (store cookie at `/tmp/pg.cookies`).
3. **Load the sport list**: `GET $BASE/api/sports`. If `$ARGUMENTS` names a sport slug,
   restrict the run to just that sport.

## Per-sport loop — DETAILED, one item at a time

For **each** sport, in order:

1. Announce: `▶ Fetching news for <name>…`.
2. **Search** with the WebSearch tool for 5-10 genuinely recent, notable items for that
   sport — results, transfers, injuries, previews, breaking stories. Prefer reputable
   sources. For each, capture: `headline`, a 1-2 sentence `summary`, the real `source`
   name, the real `sourceUrl`, an approximate publish date, and a `category`
   (`breaking` | `transfer` | `result` | `injury` | `preview`).
3. **De-dupe** against what's already stored:
   `GET $BASE/api/news?sport=<slug>&limit=200` and note existing headlines. Skip anything
   already present (the API also de-dupes by sport + headline as a safety net).
4. **For each new item, one at a time:**
   - Normalize to the news model. Set `isLive: true` only if it broke within ~48h.
   - Insert: `curl -b /tmp/pg.cookies -X POST $BASE/api/news -H 'content-type: application/json' -d @item.json`
     with `"sport":"<slug>"`.
   - If the response is `{"duplicate":true}` → count as skipped; otherwise report
     `  ✓ [<category>] <headline>`.
   - On any error, log it and continue to the next item.
5. Print a one-line sport summary: `<name>: X added, Y duplicates`.
6. Move to the **next sport** and repeat.

## Integrity

- Only post items you actually found via search, and include the **real** `sourceUrl`.
- Never invent quotes or fabricate sources. If a sport yields nothing solid, record
  `no fresh items` and move on — do not pad the feed.

## Finish

Print a per-sport counts table and a grand total, then suggest opening `/live` to review.
Tip: run `/playgrid-news <sport-slug>` to refresh a single sport, or schedule it with
`/loop 30m /playgrid-news` to keep the desk warm.
