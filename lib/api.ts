import { NextResponse } from "next/server";
import type { WithId, Document } from "mongodb";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

/** Convert Mongo ObjectId _id to a string so it serializes to the client. */
export function serialize<T extends Document>(doc: WithId<T> | null) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { _id: String(_id), ...rest } as { _id: string } & Omit<T, "_id">;
}

export function serializeMany<T extends Document>(docs: WithId<T>[]) {
  return docs.map((d) => serialize(d)!);
}

export function parsePaging(searchParams: URLSearchParams) {
  const page = Math.max(1, Number(searchParams.get("page") || 1) || 1);
  const limit = Math.min(
    60,
    Math.max(1, Number(searchParams.get("limit") || 12) || 12)
  );
  return { page, limit, skip: (page - 1) * limit };
}
