// Type definitions for the application

export interface DirectusUser {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  avatar?: string | null;
}

export interface TargetRole {
  id: number;
  name: string;
  description: string | null;
  date_created: string | null;
  date_updated: string | null;
}

export interface InternshipLeader {
  id: number;
  status: string;
  phone_number: string;
  user_id: string | DirectusUser;
  position: string | null;
  department: string | null;
  date_created: string | null;
  date_updated: string | null;
}

export interface Talent {
  id: string;
  date_created: string | null;
  date_updated: string | null;
  date_deleted: string | null;
  user_id: string | DirectusUser;
  phone_number: string;
  start_date: string | null;
  end_date: string | null;
  graduation_course: string | null;
  graduation_institution: string | null;
  target_role_id: number | null | TargetRole;
  leader_id: number | null | InternshipLeader;
  department: string | null;
  current_status: string;
  last_status_change_at: string | null;
  verified_phone_number: string | null;
  orchestrator_state: string | null;
  reset_count: number;
  last_reset_at: string | null;
  pdi_plan_ready: boolean;
  current_cycle: number;
  current_cycle_id: string | null;
}

export interface TalentFilters {
  search?: string;
  department?: string;
  current_status?: string;
  pdi_plan_ready?: boolean;
  orchestrator_state?: string;
  start_date_from?: string;
  start_date_to?: string;
  end_date_from?: string;
  end_date_to?: string;
  leader_id?: number;
  target_role_id?: number;
  graduation_course?: string;
  graduation_institution?: string;
  current_cycle?: number;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sort?: string;
}

export interface TalentsResponse {
  data: Talent[];
  meta: {
    total_count: number;
    filter_count: number;
  };
}

