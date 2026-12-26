import "server-only";

// Only the Next.js server talks to the backend, so the browser needs no API address and the backend needs no CORS.
const API_URL = process.env.API_URL ?? "http://localhost:4000";

export type FieldErrors = Record<string, string>;

export type SaveResult = { ok: true; id: number } | { ok: false; message: string; fields: FieldErrors };

/** Returns null when the backend answers 404. */
export async function find<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GET ${path} failed with status ${res.status}`);
  return (await res.json()).data;
}

export async function get<T>(path: string): Promise<T> {
  const data = await find<T>(path);
  if (data === null) throw new Error(`GET ${path} was not found`);
  return data;
}

export async function save(path: string, body: unknown): Promise<SaveResult> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (res.ok) return { ok: true, id: json.data.id };
    return { ok: false, message: json.error.message, fields: json.error.fields ?? {} };
  } catch (err) {
    console.error(err);
    return { ok: false, message: "We could not reach the server. Nothing was saved. Please try again.", fields: {} };
  }
}
