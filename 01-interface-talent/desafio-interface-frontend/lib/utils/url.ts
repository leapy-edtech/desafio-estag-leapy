import type { TalentFilters } from "@/types/talent";

// Constrói URLSearchParams a partir dos filtros.
export function buildFilterParams(filters: TalentFilters): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.search) params.set("search", filters.search);
  if (filters.department) params.set("department", String(filters.department));
  if (filters.current_status)
    params.set("current_status", String(filters.current_status));
  if (typeof filters.pdi_plan_ready === "boolean")
    params.set("pdi_plan_ready", String(filters.pdi_plan_ready));
  if (filters.orchestrator_state)
    params.set("orchestrator_state", String(filters.orchestrator_state));

  // matche_gte deve ser diferente do padrão (0).
  if (filters.match_gte !== undefined && filters.match_gte > 0)
    params.set("match_gte", String(filters.match_gte));
  // match_lte deve ser diferente do padrão (1 = 100%)
  if (filters.match_lte !== undefined && filters.match_lte < 1)
    params.set("match_lte", String(filters.match_lte));

  if (filters.start_date_gte)
    params.set("start_date_gte", filters.start_date_gte);
  if (filters.start_date_lte)
    params.set("start_date_lte", filters.start_date_lte);
  if (filters.leader_id) params.set("leader_id", String(filters.leader_id));
  if (filters.target_role_id)
    params.set("target_role_id", String(filters.target_role_id));
  if (filters.limit) params.set("limit", String(filters.limit));
  if (filters.sort && filters.sort[0])
    params.set("sort", String(filters.sort[0]));
  params.set("page", String(filters.page || 1));

  return params;
}

export function buildUrlWithParams(
  pathname: string,
  params: URLSearchParams
): string {
  return `${pathname}?${params.toString()}`;
}
