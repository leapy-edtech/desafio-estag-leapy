// web/services/directus.ts
import axios from "axios";

export type Talent = {
  id: string | number;
  user_id?: string;
  first_name?: string;
  last_name?: string;
  full_name?: string;
  phone_number?: string;
  department?: string;
  current_status?: string;
  target_role_id?: number | string;
  leader_id?: number | string;
  date_created?: string;
  [k: string]: any;
};

const API = axios.create({
  baseURL: "",
  timeout: 10000,
});

export async function getTalents({
  q,
  role,
  limit = 20,
  offset = 0,
}: {
  q?: string;
  role?: string | number;
  limit?: number;
  offset?: number;
} = {}): Promise<Talent[]> {
  try {
    const params: Record<string, string | number> = {
      limit,
      offset,
      // Request user relation fields (user_id.*) so we can read names stored on directus_users
      fields:
        "id,user_id.*,phone_number,department,current_status,target_role_id,leader_id,date_created",
    };

  if (q && q.trim()) params["search"] = q.trim();
    if (role) params["filter[target_role_id][_eq]"] = role;

    const res = await API.get("/api/talents", { params });
    const data = res.data?.data ?? res.data ?? [];
    const items = Array.isArray(data) ? data : [];

    // Map related user fields into the top-level object so UI helpers (talentName) continue to work
    const mapped = items.map((it: any) => {
      const user = it.user_id && typeof it.user_id === "object" ? it.user_id : null;

      // derive a full name from relation fields when possible
      const derivedFullName =
        user?.full_name || (user && (user.first_name || user.last_name) ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() : undefined) || it.full_name;

      // try to split first/last from full_name if not provided separately
      let derivedFirst = user?.first_name ?? it.first_name;
      let derivedLast = user?.last_name ?? it.last_name;
      if ((!derivedFirst || !derivedLast) && derivedFullName) {
        const parts = derivedFullName.split(" ");
        if (!derivedFirst) derivedFirst = parts[0];
        if (!derivedLast && parts.length > 1) derivedLast = parts.slice(1).join(" ");
      }

      return {
        ...it,
        // keep user_id as string id when possible (if relation expanded, prefer relation id)
        user_id: user?.id ?? it.user_id,
        full_name: derivedFullName,
        first_name: derivedFirst,
        last_name: derivedLast,
      } as any;
    });

    // Debug: log first item shape to help diagnose missing names in development
    if (process.env.NODE_ENV !== "production") {
      try {
        // eslint-disable-next-line no-console
        console.debug("[getTalents] mapped items:", { count: mapped.length, sample: mapped[0] });
      } catch (e) {
        /* ignore */
      }
    }

    if (process.env.NODE_ENV !== "production") {
      // eslint-disable-next-line no-console
      console.debug("[getTalents] returning items count:", mapped.length);
    }

    return mapped;
  } catch (err) {
    console.error("[getTalents] erro:", err);
    return [];
  }
}
