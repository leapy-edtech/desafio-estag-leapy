const DEFAULT_DIRECTUS = "http://localhost:8055";

export async function fetchDirectus(path: string, init: RequestInit = {}) {
  const base = (process.env.NEXT_PUBLIC_DIRECTUS_URL || DEFAULT_DIRECTUS).replace(/\/$/, "");
  const url = base + path;

  const headers: Record<string,string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string,string> || {})
  };

  // Usar token do servidor (DIRECTUS_TOKEN) quando existir
  if (process.env.DIRECTUS_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.DIRECTUS_TOKEN}`;
  }

  const res = await fetch(url, {
    ...init,
    headers,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Directus fetch failed (${res.status}) ${text}`);
  }
  return res.json();
}
