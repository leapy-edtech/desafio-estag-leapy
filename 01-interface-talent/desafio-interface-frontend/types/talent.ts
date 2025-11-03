//Tipos para a aplicação de Talentos

export type DirectusUser = {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  avatar?: string;
};

export type InternshipLeader = {
  id: number;
  status?: string;
  date_created?: string;
  date_updated?: string;
  phone_number: string;
  user_id: DirectusUser;
  position?: string;
  department?: string;
};

export type TargetRole = {
  id: number;
  date_created?: string;
  date_updated?: string;
  name: string;
  description?: string;
  important_skills?: string[] | Record<string, unknown>;
  success_criteria?: string;
  talent_id?: string;
  required_skills?: string[] | Record<string, unknown>;
  talent_current_skills?: string[] | Record<string, unknown>;
  match?: number; // 0 a 1 (percentual)
};

export type TalentStatus =
  | "PENDING_FIRST_ACCESS"
  | "ACTIVE"
  | "INACTIVE"
  | "COMPLETED"
  | "PAUSED";

export type OrchestratorState =
  | "ACTIVE"
  | "PENDING"
  | "BLOCKED"
  | "REVIEWING"
  | null;

export type Talent = {
  id: string;
  date_created?: string;
  date_updated?: string;
  date_deleted?: string;
  user_id: DirectusUser;
  phone_number: string;
  start_date?: string;
  end_date?: string;
  graduation_course?: string;
  graduation_institution?: string;
  target_role_id?: TargetRole;
  leader_id?: InternshipLeader;
  department?: string;
  current_status?: TalentStatus;
  last_status_change_at?: string;
  verified_phone_number?: string;
  orchestrator_state?: OrchestratorState;
  reset_count?: number;
  last_reset_at?: string;
  pdi_plan_ready?: boolean;
  current_cycle?: number;
  current_cycle_id?: string;
};

export type DirectusResponse<T> = {
  data: T[];
  meta?: {
    total_count?: number;
    filter_count?: number;
  };
};

export type TalentFilters = {
  search?: string;

  department?: string;
  current_status?: TalentStatus;
  pdi_plan_ready?: boolean;
  orchestrator_state?: OrchestratorState;

  leader_id?: number;
  target_role_id?: number;

  start_date_gte?: string;
  start_date_lte?: string;

  match_gte?: number;
  match_lte?: number;

  page?: number;
  limit?: number;

  sort?: string[];
};

export type StatusConfig = {
  bg: string;
  text: string;
  label: string;
};

export type OrchestratorConfig = {
  bg: string;
  text: string;
  icon: string;
};
