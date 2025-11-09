// web/pages/talents.tsx
import { useEffect, useState } from "react";
import { getTalents, Talent } from "../services/directus";

export default function TalentsPage() {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [data, setData] = useState<Talent[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 20;

  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      setLoading(true);
      try {
        const offset = (page - 1) * limit;
        const res = await getTalents({ q: q || undefined, role: role || undefined, limit, offset });
        if (!cancelled) setData(res);
      } catch {
        if (!cancelled) setData([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [q, role, page]);

  function formatDate(dateStr?: string) {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("pt-BR");
  }

  function talentName(t: Talent) {
    // top-level full_name or split first/last
    if (t.full_name) return t.full_name;
    if (t.first_name || t.last_name) return `${t.first_name ?? ""} ${t.last_name ?? ""}`.trim();

    // sometimes the user relation is expanded and stored under user_id as an object
    const userRel: any = (t as any).user_id;
    if (userRel && typeof userRel === "object") {
      if (userRel.full_name) return userRel.full_name;
      if (userRel.first_name || userRel.last_name) return `${userRel.first_name ?? ""} ${userRel.last_name ?? ""}`.trim();
      // fallback to email or id string inside relation
      if (userRel.email) return userRel.email;
      if (userRel.id) return String(userRel.id);
    }

    // final fallback: show a clearer placeholder when no name exists
    const uid = t.user_id;
    if (uid && typeof uid === "string") return String(uid);
    return String(t.id);
  }

  function initialsFrom(t: Talent) {
    const name = talentName(t);
    if (!name) return "?";
    const parts = name.split(" ").filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }


  return (
    <main style={styles.container}>
      <header style={styles.header}>
        <h1 style={{ margin: 0 }}>Lista de talentos</h1>
        <div style={styles.controls}>
          <input
            placeholder="Buscar por nome, user_id ou id"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(1);
            }}
            style={styles.input}
          />
          <input
            placeholder="Filtrar por role id"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setPage(1);
            }}
            style={styles.inputSmall}
          />
          <button
            onClick={() => {
              setQ("");
              setRole("");
              setPage(1);
            }}
            style={styles.clearButton}
          >
            Limpar
          </button>
        </div>
      </header>

      <section style={styles.tableWrapper}>
        {loading ? (
          <div style={styles.empty}>Carregando...</div>
        ) : data.length === 0 ? (
          <div style={styles.empty}>Nenhum talento encontrado.</div>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{ ...styles.th, width: 320 }}>Nome</th>
                <th style={styles.th}>Departamento</th>
                <th style={styles.th}>Telefone</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Role id</th>
                <th style={styles.th}>Criado em</th>
              </tr>
            </thead>
            <tbody>
              {data.map((t, i) => (
                <tr key={String(t.id)} style={i % 2 === 0 ? styles.trEven : styles.trOdd}>
                  <td style={styles.tdBold}>
                    <div style={styles.nameCell}>
                      <div style={styles.avatar} aria-hidden>
                        <span style={styles.avatarText}>{initialsFrom(t)}</span>
                      </div>
                      <div>
                        <div style={{ fontWeight: 700 }}>{talentName(t)}</div>
                        <div style={{ fontSize: 12, color: "#777", marginTop: 4 }}>{t.user_id ? `id: ${t.user_id}` : `id: ${t.id}`}</div>
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>{t.department || "-"}</td>
                  <td style={styles.td}>{t.phone_number || "-"}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.statusPill, ...statusStyle(t.current_status) }}>{t.current_status || "-"}</span>
                  </td>
                  <td style={styles.tdCenter}>{t.target_role_id ?? "-"}</td>
                  <td style={styles.tdRight}>{formatDate(t.date_created)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <footer style={styles.footer}>
        <div>
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} style={styles.pageButton}>
            Anterior
          </button>
          <span style={{ padding: "6px 10px" }}>Página {page}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={data.length < limit}
            style={styles.pageButton}
          >
            Próxima
          </button>
        </div>
        <div style={{ color: "#666", fontSize: 13 }}>
          {data.length} registro{data.length !== 1 ? "s" : ""}
        </div>
      </footer>
      {/* end */}
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: 1100, margin: "28px auto", padding: "0 16px", fontFamily: "Inter, Roboto, Arial, sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 12, flexWrap: "wrap" },
  controls: { display: "flex", gap: 8, alignItems: "center" },
  input: { padding: "8px 10px", borderRadius: 6, border: "1px solid #ddd", minWidth: 320 },
  inputSmall: { padding: "8px 10px", borderRadius: 6, border: "1px solid #ddd", width: 140 },
  clearButton: { padding: "8px 12px", borderRadius: 6, border: "1px solid #ddd", background: "#fff", cursor: "pointer" },
  tableWrapper: { borderRadius: 8, overflow: "auto", border: "1px solid #eee", background: "#fff" },
  table: { width: "100%", borderCollapse: "collapse", minWidth: 800, fontFamily: "Inter, Roboto, Arial, sans-serif" },
  th: { textAlign: "left", padding: "12px 16px", fontSize: 13, color: "#333", borderBottom: "1px solid #f0f0f0", background: "#fafafa" },
  td: { padding: "12px 16px", fontSize: 14, color: "#222" },
  tdBold: { padding: "12px 16px", fontSize: 14, fontWeight: 600, color: "#111" },
  nameCell: { display: "flex", alignItems: "center", gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 8, background: "linear-gradient(135deg,#6c5ce7 0%,#00b894 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 },
  avatarText: { fontWeight: 700, fontSize: 14 },
  tdCenter: { padding: "12px 16px", textAlign: "center", fontSize: 13 },
  tdRight: { padding: "12px 16px", textAlign: "right", fontSize: 13, color: "#666" },
  trEven: { background: "#fff" },
  trOdd: { background: "#fbfbfb" },
  empty: { padding: 20, textAlign: "center", color: "#666" },
  footer: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 },
  pageButton: { padding: "8px 12px", borderRadius: 6, border: "1px solid #ddd", background: "#fff", cursor: "pointer" },
  statusPill: { display: "inline-block", padding: "6px 10px", borderRadius: 999, fontSize: 12, fontWeight: 700 },
};

function statusStyle(status?: string): React.CSSProperties {
  const s = (status || "").toUpperCase();
  if (s.includes("ACTIVE")) return { color: "#0b7a3a", fontWeight: 600 };
  if (s.includes("INACTIVE")) return { color: "#c0392b", fontWeight: 600 };
  if (s.includes("ONBOARDING")) return { color: "#f39c12", fontWeight: 600 };
  if (s.includes("PENDING")) return { color: "#7f8c8d", fontWeight: 600 };
  return { color: "#333" };
}
