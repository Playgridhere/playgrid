// Shared Mongo helper for the .mjs content/setup scripts.
import { MongoClient } from "mongodb";

export function getUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error(
      "MONGODB_URI is not set. Run scripts with:  node --env-file=.env.local scripts/<name>.mjs"
    );
    process.exit(1);
  }
  return uri;
}

export async function withDb(fn) {
  const client = new MongoClient(getUri(), { serverSelectionTimeoutMS: 12000 });
  try {
    await client.connect();
    const db = client.db(process.env.MONGODB_DB || "playgrid");
    return await fn(db, client);
  } finally {
    await client.close();
  }
}
