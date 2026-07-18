// Upsert blog posts from a JSON file into MongoDB (idempotent by slug).
// Usage: node --env-file=.env.local scripts/import-blogs.mjs [path/to/blogs.json]
import { readFileSync } from "node:fs";
import { withDb } from "./lib/mongo.mjs";
import { normalizeBlog } from "./lib/content.mjs";

const file = process.argv[2] || "content/blogs.json";
let raw;
try {
  raw = JSON.parse(readFileSync(file, "utf8"));
} catch (e) {
  console.error(`Could not read ${file}: ${e.message}`);
  process.exit(1);
}
const rows = Array.isArray(raw) ? raw : raw.blogs || [];

await withDb(async (db) => {
  const col = db.collection("blogs");
  let inserted = 0,
    updated = 0,
    skipped = 0;
  for (const input of rows) {
    const doc = normalizeBlog(input);
    if (!doc) {
      skipped++;
      console.warn(`  skip (missing title/sport/body): ${input.title || "?"}`);
      continue;
    }
    const res = await col.updateOne(
      { slug: doc.slug },
      {
        $set: { ...doc },
        $setOnInsert: { createdAt: new Date().toISOString() },
      },
      { upsert: true }
    );
    if (res.upsertedCount) {
      inserted++;
      console.log(`  + ${doc.sport}/${doc.slug}`);
    } else {
      updated++;
      console.log(`  ~ ${doc.sport}/${doc.slug}`);
    }
  }
  console.log(
    `✓ blogs: ${inserted} inserted, ${updated} updated, ${skipped} skipped (of ${rows.length}).`
  );
});
