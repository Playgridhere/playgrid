import { MongoClient, type Db } from "mongodb";

// Cached client promise so serverless invocations and dev HMR reuse one pool.
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "playgrid";

// Short timeouts so a blocked/unreachable DB fails fast (within a serverless
// function's budget) and pages can fall back to their empty state instead of
// hanging until the driver's 30s default.
const options = {
  serverSelectionTimeoutMS: 6000,
  connectTimeoutMS: 8000,
} as const;

declare global {
  // eslint-disable-next-line no-var
  var _pgMongoClient: Promise<MongoClient> | undefined;
}

let clientPromise: Promise<MongoClient> | undefined;

function connect(): Promise<MongoClient> {
  if (!uri) throw new Error("MONGODB_URI is not set");

  // Reset the cached promise on failure so later requests can retry (e.g. once
  // an IP allowlist is fixed) without needing a fresh process/deploy.
  if (process.env.NODE_ENV === "development") {
    if (!global._pgMongoClient) {
      global._pgMongoClient = new MongoClient(uri, options).connect().catch((e) => {
        global._pgMongoClient = undefined;
        throw e;
      });
    }
    return global._pgMongoClient;
  }
  if (!clientPromise) {
    clientPromise = new MongoClient(uri, options).connect().catch((e) => {
      clientPromise = undefined;
      throw e;
    });
  }
  return clientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await connect();
  return client.db(dbName);
}
