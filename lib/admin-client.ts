// Browser-side fetch helpers for the admin panel. Same-origin requests send the
// httpOnly admin cookie automatically.

async function handle<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export function apiGet<T>(path: string): Promise<T> {
  return fetch(path, { cache: "no-store" }).then((r) => handle<T>(r));
}

export function apiSend<T>(
  path: string,
  method: "POST" | "PATCH" | "DELETE",
  body?: unknown
): Promise<T> {
  return fetch(path, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  }).then((r) => handle<T>(r));
}
