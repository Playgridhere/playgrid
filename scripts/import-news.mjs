// Upsert news items from a JSON file into MongoDB (idempotent by dedupeKey).
// Usage: node --env-file=.env.local scripts/import-news.mjs [path/to/news.json]
import { readFileSync } from "node:fs";
import { withDb } from "./lib/mongo.mjs";
import { normalizeNews } from "./lib/content.mjs";

const file = process.argv[2] || "content/news.json";
let raw;
try {
  raw = JSON.parse(readFileSync(file, "utf8"));
} catch (e) {
  console.error(`Could not read ${file}: ${e.message}`);
  process.exit(1);
}
const rows = Array.isArray(raw) ? raw : raw.news || [];

await withDb(async (db) => {
  const col = db.collection("news");
  let inserted = 0,
    duplicate = 0,
    skipped = 0;
  for (const input of rows) {
    const doc = normalizeNews(input);
    if (!doc) {
      skipped++;
      continue;
    }
    const res = await col.updateOne(
      { dedupeKey: doc.dedupeKey },
      { $setOnInsert: doc },
      { upsert: true }
    );
    if (res.upsertedCount) {
      inserted++;
      console.log(`  + [${doc.category}] ${doc.sport}: ${doc.headline}`);
    } else {
      duplicate++;
    }
  }
  console.log(
    `✓ news: ${inserted} inserted, ${duplicate} duplicates, ${skipped} skipped (of ${rows.length}).`
  );
});
