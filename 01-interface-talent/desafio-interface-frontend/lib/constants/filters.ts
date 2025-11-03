// Constantes de filtros
export const FILTER_DEFAULTS = {
  MATCH_MIN: 0,
  MATCH_MAX: 1, // 100%
  PAGE_SIZE: 12,
  SORT_DEFAULT: "-date_updated",
} as const;

export const DEPARTMENTS = [
  { value: "", label: "Todos" },
  { value: "Engineering", label: "Engineering" },
  { value: "Design", label: "Design" },
  { value: "Product", label: "Product" },
  { value: "Marketing", label: "Marketing" },
  { value: "Operations", label: "Operations" },
] as const;

export const STATUSES = [
  { value: "ACTIVE", label: "Ativo" },
  { value: "PENDING_FIRST_ACCESS", label: "Aguardando Acesso" },
  { value: "COMPLETED", label: "Concluído" },
  { value: "PAUSED", label: "Pausado" },
  { value: "INACTIVE", label: "Inativo" },
] as const;

export const ORCHESTRATOR_STATES = [
  { value: "ACTIVE", label: "Active" },
  { value: "PENDING", label: "Pending" },
  { value: "BLOCKED", label: "Blocked" },
  { value: "REVIEWING", label: "Reviewing" },
] as const;

export const SORT_OPTIONS = [
  { value: "-date_updated", label: "Atualização (desc)" },
  { value: "date_updated", label: "Atualização (asc)" },
  { value: "-start_date", label: "Data Início (desc)" },
  { value: "start_date", label: "Data Início (asc)" },
  { value: "user_id.first_name", label: "Nome (A-Z)" },
  { value: "-user_id.first_name", label: "Nome (Z-A)" },
] as const;

export const DEFAULT_EXPANDED_SECTIONS = ["search"];
