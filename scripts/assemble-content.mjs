// Assemble per-sport JSON files (written by the content workflow) into the
// combined content/blogs.json and content/news.json, injecting `sport` from the
// filename so it is always correct regardless of what each generator emitted.
// Run: node scripts/assemble-content.mjs
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

function assemble(dir, outFile, kind) {
  if (!existsSync(dir)) {
    console.log(`(no ${dir} directory)`);
    return;
  }
  const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  const all = [];
  for (const f of files) {
    const sport = f.replace(/\.json$/, "");
    let rows;
    try {
      rows = JSON.parse(readFileSync(join(dir, f), "utf8"));
    } catch (e) {
      console.warn(`  ! ${f}: invalid JSON — skipped (${e.message})`);
      continue;
    }
    if (!Array.isArray(rows)) {
      console.warn(`  ! ${f}: not an array — skipped`);
      continue;
    }
    for (const r of rows) all.push({ ...r, sport });
    console.log(`  ${sport}: ${rows.length} ${kind}`);
  }
  writeFileSync(outFile, JSON.stringify(all, null, 2));
  console.log(`✓ ${all.length} ${kind} → ${outFile}\n`);
}

console.log("Blogs:");
assemble("content/blogs", "content/blogs.json", "blogs");
console.log("News:");
assemble("content/news", "content/news.json", "news");
