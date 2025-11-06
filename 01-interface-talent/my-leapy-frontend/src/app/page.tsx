/** Server component */
import React from "react";
import { fetchDirectus } from "../lib/directus";
import TalentCard from "../components/TalentCard";

type DirectusListResp<T> = {
  data: T[];
  meta?: { filter_count?: number; total_count?: number };
};

export default async function Page({ searchParams }: { searchParams?: { page?: string } }) {
  const page = parseInt((searchParams && searchParams.page) || "1", 10) || 1;
  const limit = 12;
  const offset = (page - 1) * limit;

  const fields = [
    "id",
    "phone_number",
    "department",
    "current_status",
    "target_role_id",
    "leader_id",
    "graduation_course",
    "start_date",
  ].join(",");

  const q = `/items/talents?limit=${limit}&offset=${offset}&fields=${fields}`;

  let resp: DirectusListResp<any>;
  try {
    resp = await fetchDirectus(q);
  } catch (err) {
    return (
      <main style={{ padding: 24 }}>
        <h1 style={{ color: "#fff" }}>Erro ao buscar talentos</h1>
        <pre style={{ color: "salmon" }}>{String(err)}</pre>
      </main>
    );
  }

  const talents = resp.data || [];
  const total = resp.meta?.total_count ?? talents.length;
  const lastPage = Math.max(1, Math.ceil((total || 0) / limit));

  return (
    <main style={{ padding: 24 }}>
      <h1 style={{ color: "#fff", marginBottom: 20 }}>Talents</h1>

      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
        {talents.map((t: any) => (
          <TalentCard key={t.id} talent={t} />
        ))}
      </div>

      <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 8 }}>
        <Pagination page={page} lastPage={lastPage} />
        <div style={{ marginLeft: "auto", color: "#9aa6b2" }}>Página {page} de {lastPage} — total: {total}</div>
      </div>
    </main>
  );
}

/* Pagination simples (clientless links) */
function Pagination({ page, lastPage }: { page: number; lastPage: number }) {
  const prev = page > 1 ? page - 1 : null;
  const next = page < lastPage ? page + 1 : null;
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <PageLink page={prev} label="Anterior" disabled={!prev} />
      <PageLink page={next} label="Próxima" disabled={!next} />
    </div>
  );
}

function PageLink({ page, label, disabled }: { page: number | null; label: string; disabled?: boolean }) {
  if (!page) return <button disabled style={{ padding: "6px 10px", background: "#2b3340", color: "#7b8793", borderRadius: 6 }}>{label}</button>;
  return <a href={`/?page=${page}`} style={{ padding: "6px 10px", background: "#334155", color: "#fff", borderRadius: 6 }}>{label}</a>;
}
