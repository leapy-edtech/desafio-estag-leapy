import type { Talent, TalentFilters } from "@/types/talent";

type TalentsApiResponse = {
  data: Talent[];
  meta?: { total_count?: number; filter_count?: number };
};

// Busca talentos com filtros e faz join manual com target_roles )
export async function fetchTalentsWithRoles(
  baseUrl: string,
  filters: TalentFilters
): Promise<TalentsApiResponse> {
  const params = buildApiParams(filters);
  const url = `${baseUrl}/items/talents?${params.toString()}`;

  const res = await fetch(url, {
    cache: "no-store", // Evita cache para garantir dados atualizados.
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`HTTP ${res.status}: ${body}`);
  }

  const data: TalentsApiResponse = await res.json();

  // Buscar target_roles separadamente e fazer join manual
  if (data.data && data.data.length > 0) {
    const targetRoleIds = data.data
      .map((t) => t.target_role_id as any)
      .filter((id: any) => typeof id === "number") as number[];

    if (targetRoleIds.length > 0) {
      // Remover duplicatas de ids de target_roles.
      const uniqueIds = [...new Set(targetRoleIds)];
      const rolesUrl = `${baseUrl}/items/target_roles?filter[id][_in]=${uniqueIds.join(
        ","
      )}&fields=*`;

      try {
        const rolesRes = await fetch(rolesUrl, {
          cache: "no-store",
          headers: { "Content-Type": "application/json" },
        });

        if (rolesRes.ok) {
          // Mapeaia target_roles para facilitar o join.
          const rolesData = await rolesRes.json();
          const rolesMap = new Map(
            rolesData.data.map((role: any) => [role.id, role])
          );

          data.data = data.data.map((talent) => ({
            ...talent,
            target_role_id:
              typeof (talent.target_role_id as any) === "number"
                ? rolesMap.get(talent.target_role_id as any)
                : talent.target_role_id,
          })) as Talent[];
        }
      } catch (error) {
        console.error("Erro ao buscar target_roles:", error);
      }
    }
  }

  // Aplica filtro de match após o join (client-side filter)
  if (
    data.data &&
    (filters.match_gte !== undefined || filters.match_lte !== undefined)
  ) {
    data.data = data.data.filter((talent) => {
      const role = talent.target_role_id;
      if (!role || typeof role !== "object" || typeof role.match !== "number") {
        return false;
      }

      const match = role.match;
      if (filters.match_gte !== undefined && match < filters.match_gte) {
        return false;
      }
      if (filters.match_lte !== undefined && match > filters.match_lte) {
        return false;
      }
      return true;
    });

    // Atualiza meta count após filtro de match.
    if (data.meta) {
      data.meta.filter_count = data.data.length;
    }
  }

  return data;
}

function buildApiParams(filters: TalentFilters): URLSearchParams {
  const params = new URLSearchParams();

  params.append("fields[]", "*");
  params.append("fields[]", "user_id.*");
  params.append("fields[]", "leader_id.*");
  params.append("fields[]", "leader_id.user_id.*");

  params.append("meta", "total_count");
  params.append("meta", "filter_count");

  if (filters.search)
    params.append("filter[user_id][email][_contains]", filters.search);
  if (filters.department)
    params.append("filter[department][_eq]", filters.department);
  if (filters.current_status)
    params.append("filter[current_status][_eq]", filters.current_status);
  if (typeof filters.pdi_plan_ready === "boolean")
    params.append(
      "filter[pdi_plan_ready][_eq]",
      String(filters.pdi_plan_ready)
    );
  if (filters.orchestrator_state)
    params.append(
      "filter[orchestrator_state][_eq]",
      String(filters.orchestrator_state)
    );
  if (filters.start_date_gte)
    params.append("filter[start_date][_gte]", filters.start_date_gte);
  if (filters.start_date_lte)
    params.append("filter[start_date][_lte]", filters.start_date_lte);
  if (filters.leader_id)
    params.append("filter[leader_id][_eq]", String(filters.leader_id));
  if (filters.target_role_id)
    params.append(
      "filter[target_role_id][_eq]",
      String(filters.target_role_id)
    );

  const sortFields =
    filters.sort && filters.sort.length > 0 ? filters.sort : ["-date_updated"];
  for (const s of sortFields) params.append("sort[]", s);

  const limit = filters.limit ?? 12;
  const page = filters.page ?? 1;
  params.append("limit", String(limit));
  params.append("page", String(page));

  return params;
}
