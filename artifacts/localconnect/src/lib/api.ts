const BASE = "/api";
const USER_ID = "seed-employer-1";

export async function apiGet<T>(path: string): Promise<T> {
  const r = await fetch(`${BASE}${path}`, { headers: { "x-user-id": USER_ID } });
  if (!r.ok) throw new Error(`API error ${r.status}`);
  return r.json() as Promise<T>;
}

export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
  const r = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-user-id": USER_ID },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw new Error(`API error ${r.status}`);
  return r.json() as Promise<T>;
}

export async function apiDelete(path: string): Promise<void> {
  await fetch(`${BASE}${path}`, { method: "DELETE", headers: { "x-user-id": USER_ID } });
}

export const CURRENT_USER_ID = USER_ID;
