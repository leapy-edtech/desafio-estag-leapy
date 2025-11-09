// Directus SDK client configuration
import { createDirectus, rest, staticToken } from "@directus/sdk";
import type { Talent, TalentFilters, PaginationParams, TalentsResponse } from "@/types";

// Directus client type (we'll extend this as needed)
type DirectusSchema = {
  talents: Talent;
};

// Get Directus URL from environment variables
const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "http://localhost:8055";
const directusToken = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN || "";

// Create Directus client
export const directus = createDirectus<DirectusSchema>(directusUrl)
  .with(rest());

// If token is provided, add static token authentication
if (directusToken) {
  directus.with(staticToken(directusToken));
}

/**
 * Fetches talents from Directus API with filters and pagination
 */
export async function fetchTalents(
  filters: TalentFilters = {},
  pagination: PaginationParams = { page: 1, limit: 10 }
): Promise<TalentsResponse> {
  const params = new URLSearchParams();

  // Add pagination
  params.append("page", pagination.page.toString());
  params.append("limit", pagination.limit.toString());
  params.append("sort[]", "-date_updated");
  // Request meta information for total count
  params.append("meta", "total_count,filter_count");

  // Add search filter (searches in user email via relation)
  if (filters.search) {
    params.append("search", filters.search);
  }

  // Add field filters
  if (filters.department) {
    params.append("filter[department][_eq]", filters.department);
  }

  if (filters.current_status) {
    params.append("filter[current_status][_eq]", filters.current_status);
  }

  if (filters.pdi_plan_ready !== undefined) {
    params.append("filter[pdi_plan_ready][_eq]", filters.pdi_plan_ready.toString());
  }

  if (filters.orchestrator_state) {
    params.append("filter[orchestrator_state][_eq]", filters.orchestrator_state);
  }

  if (filters.leader_id) {
    params.append("filter[leader_id][_eq]", filters.leader_id.toString());
  }

  if (filters.target_role_id) {
    params.append("filter[target_role_id][_eq]", filters.target_role_id.toString());
  }

  if (filters.graduation_course) {
    params.append("filter[graduation_course][_eq]", filters.graduation_course);
  }

  if (filters.graduation_institution) {
    params.append("filter[graduation_institution][_eq]", filters.graduation_institution);
  }

  if (filters.current_cycle) {
    params.append("filter[current_cycle][_eq]", filters.current_cycle.toString());
  }

  // Date range filters
  if (filters.start_date_from) {
    params.append("filter[start_date][_gte]", filters.start_date_from);
  }

  if (filters.start_date_to) {
    params.append("filter[start_date][_lte]", filters.start_date_to);
  }

  if (filters.end_date_from) {
    params.append("filter[end_date][_gte]", filters.end_date_from);
  }

  if (filters.end_date_to) {
    params.append("filter[end_date][_lte]", filters.end_date_to);
  }

  // Request with user relation to get email and name
  // Directus: Use fields parameter with comma-separated values for relations
  // This ensures relations are properly expanded
  const fieldsList = [
    "*",
    "user_id.id",
    "user_id.email",
    "user_id.first_name",
    "user_id.last_name",
    "target_role_id.id",
    "target_role_id.name",
    "target_role_id.description",
    "leader_id.id",
    "leader_id.position",
    "leader_id.department",
    "leader_id.user_id.id",
    "leader_id.user_id.first_name",
    "leader_id.user_id.last_name",
    "leader_id.user_id.email",
  ];
  
  // Add each field as fields[] parameter (Directus accepts both formats)
  fieldsList.forEach((field) => {
    params.append("fields[]", field);
  });

  // Use Next.js API route as BFF to avoid CORS issues
  const response = await fetch(`/api/directus/talents?${params.toString()}`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({
      error: response.statusText,
    }));
    throw new Error(
      errorData.error || `Erro ao buscar talentos: ${response.status}`
    );
  }

  const data = await response.json();
  return {
    data: data.data || [],
    meta: data.meta || { total_count: 0, filter_count: 0 },
  };
}

