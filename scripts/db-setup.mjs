// One-time (idempotent) database setup: indexes, sports, seed admin.
// Run:  node --env-file=.env.local scripts/db-setup.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import bcrypt from "bcryptjs";
import { withDb } from "./lib/mongo.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const sports = JSON.parse(
  readFileSync(join(here, "sports-seed.json"), "utf8")
);

await withDb(async (db) => {
  console.log("→ Creating indexes…");
  await db.collection("blogs").createIndexes([
    { key: { slug: 1 }, unique: true, name: "slug_unique" },
    { key: { sport: 1 } },
    { key: { status: 1 } },
    { key: { publishedAt: -1 } },
    { key: { tags: 1 } },
  ]);
  await db.collection("news").createIndexes([
    { key: { dedupeKey: 1 }, unique: true, sparse: true, name: "dedupe_unique" },
    { key: { sport: 1 } },
    { key: { category: 1 } },
    { key: { publishedAt: -1 } },
    { key: { isLive: 1 } },
  ]);
  await db
    .collection("admins")
    .createIndex({ email: 1 }, { unique: true, name: "email_unique" });
  await db
    .collection("sports")
    .createIndex({ slug: 1 }, { unique: true, name: "slug_unique" });

  console.log("→ Upserting sports…");
  for (const s of sports) {
    await db
      .collection("sports")
      .updateOne({ slug: s.slug }, { $set: s }, { upsert: true });
  }
  console.log(`  ${sports.length} sports ready.`);

  console.log("→ Seeding admin…");
  const email = (process.env.ADMIN_SEED_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD || "";
  const name = process.env.ADMIN_SEED_NAME || "PlayGrid Admin";
  if (!email || !password) {
    console.log("  Skipped (ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD not set).");
  } else {
    const existing = await db.collection("admins").findOne({ email });
    if (existing) {
      console.log(`  Admin ${email} already exists — left unchanged.`);
    } else {
      const passwordHash = await bcrypt.hash(password, 10);
      await db.collection("admins").insertOne({
        email,
        name,
        passwordHash,
        createdAt: new Date().toISOString(),
      });
      console.log(`  Created admin ${email}.`);
    }
  }

  console.log("✓ Database setup complete.");
});
