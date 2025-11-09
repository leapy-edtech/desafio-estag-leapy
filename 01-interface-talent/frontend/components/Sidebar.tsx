// Sidebar component with filters for talents
"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { TalentFilters } from "@/types";
import Input from "./Input";
import Select from "./Select";
import Button from "./Button";
import SearchBar from "./SearchBar";
import {
  fetchLeaders,
  fetchTargetRoles,
  fetchGraduationCourses,
  fetchGraduationInstitutions,
} from "@/lib/directus-helpers";

export interface SidebarProps {
  filters: TalentFilters;
  onFiltersChange: (filters: TalentFilters) => void;
  onReset: () => void;
  isOpen?: boolean;
  onToggle?: () => void;
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
}

export default function Sidebar({
  filters,
  onFiltersChange,
  onReset,
  isOpen = true,
  onToggle,
  searchTerm = "",
  onSearchChange,
}: SidebarProps) {
  const [localFilters, setLocalFilters] = useState<TalentFilters>(filters);

  // Update local state when filters prop changes
  const handleFilterChange = (key: keyof TalentFilters, value: any) => {
    const newFilters = { ...localFilters, [key]: value || undefined };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleReset = () => {
    const emptyFilters: TalentFilters = {};
    setLocalFilters(emptyFilters);
    onReset();
  };

  const departments = [
    "Engineering",
    "Design",
    "Product",
    "Marketing",
    "Operations",
  ];

  const statuses = [
    "ACTIVE",
    "PENDING_FIRST_ACCESS",
    "INACTIVE",
    "ONBOARDING",
  ];

  const orchestratorStates = ["ACTIVE", "ONBOARDING", "PENDING"];

  const cycles = [1, 2, 3];

  // Fetch dynamic filter options from Directus
  const [leaders, setLeaders] = useState<
    Array<{
      id: number;
      position: string | null;
      department: string | null;
      user_id: any;
    }>
  >([]);
  const [targetRoles, setTargetRoles] = useState<
    Array<{ id: number; name: string }>
  >([]);
  const [graduationCourses, setGraduationCourses] = useState<string[]>([]);
  const [graduationInstitutions, setGraduationInstitutions] = useState<
    string[]
  >([]);
  const [isLoadingOptions, setIsLoadingOptions] = useState(true);

  useEffect(() => {
    // Fetch all filter options on mount
    const loadFilterOptions = async () => {
      setIsLoadingOptions(true);
      try {
        const [leadersData, rolesData, coursesData, institutionsData] =
          await Promise.all([
            fetchLeaders(),
            fetchTargetRoles(),
            fetchGraduationCourses(),
            fetchGraduationInstitutions(),
          ]);
        setLeaders(leadersData);
        setTargetRoles(rolesData);
        setGraduationCourses(coursesData);
        setGraduationInstitutions(institutionsData);
      } catch (error) {
        console.error("Error loading filter options:", error);
      } finally {
        setIsLoadingOptions(false);
      }
    };

    loadFilterOptions();
  }, []);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden animate-fade-in"
          onClick={onToggle}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen lg:h-auto z-50 lg:z-auto",
          "w-80 bg-background border-r border-border",
          "flex flex-col",
          "transform transition-transform duration-300 ease-in-out",
          "lg:transform-none lg:translate-x-0 lg:animate-slide-in-right",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Header */}
        <div className="p-5 border-b border-border/50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <h2 className="text-lg font-semibold">Filtros</h2>
            </div>
            {onToggle && (
              <button
                onClick={onToggle}
                className="lg:hidden p-2 hover:bg-accent rounded-md transition-colors"
                aria-label="Fechar filtros"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
          
          {/* Email Search */}
          {onSearchChange && (
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Buscar Email</label>
              <SearchBar
                onSearch={onSearchChange}
                placeholder="Digite parte do email..."
                initialValue={searchTerm}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground/70">Busca aplicada automaticamente após digitar</p>
            </div>
          )}
        </div>

        {/* Filters Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Department Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Departamento
            </label>
            <Select
              value={localFilters.department || ""}
              onChange={(e) =>
                handleFilterChange("department", e.target.value || undefined)
              }
            >
              <option value="">Todos</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </Select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Status Atual
            </label>
            <Select
              value={localFilters.current_status || ""}
              onChange={(e) =>
                handleFilterChange(
                  "current_status",
                  e.target.value || undefined
                )
              }
            >
              <option value="">Todos</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </Select>
          </div>

          {/* PDI Plan Ready Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              PDI Pronto
            </label>
            <Select
              value={
                localFilters.pdi_plan_ready === undefined
                  ? ""
                  : localFilters.pdi_plan_ready
                  ? "true"
                  : "false"
              }
              onChange={(e) => {
                const value =
                  e.target.value === ""
                    ? undefined
                    : e.target.value === "true";
                handleFilterChange("pdi_plan_ready", value);
              }}
            >
              <option value="">Todos</option>
              <option value="true">Sim</option>
              <option value="false">Não</option>
            </Select>
          </div>

          {/* Orchestrator State Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Estado do Orquestrador
            </label>
            <Select
              value={localFilters.orchestrator_state || ""}
              onChange={(e) =>
                handleFilterChange(
                  "orchestrator_state",
                  e.target.value || undefined
                )
              }
            >
              <option value="">Todos</option>
              {orchestratorStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
              <option value="null">Nulo</option>
            </Select>
          </div>

          {/* Date Range Filters */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Data de Início
            </label>
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  De
                </label>
                <Input
                  type="date"
                  value={localFilters.start_date_from || ""}
                  onChange={(e) =>
                    handleFilterChange("start_date_from", e.target.value || undefined)
                  }
                />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  Até
                </label>
                <Input
                  type="date"
                  value={localFilters.start_date_to || ""}
                  onChange={(e) =>
                    handleFilterChange("start_date_to", e.target.value || undefined)
                  }
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Data de Término
            </label>
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  De
                </label>
                <Input
                  type="date"
                  value={localFilters.end_date_from || ""}
                  onChange={(e) =>
                    handleFilterChange("end_date_from", e.target.value || undefined)
                  }
                />
              </div>
              <div>
                <label className="block text-xs text-muted-foreground mb-1">
                  Até
                </label>
                <Input
                  type="date"
                  value={localFilters.end_date_to || ""}
                  onChange={(e) =>
                    handleFilterChange("end_date_to", e.target.value || undefined)
                  }
                />
              </div>
            </div>
          </div>

          {/* Current Cycle Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Ciclo Atual
            </label>
            <Select
              value={localFilters.current_cycle?.toString() || ""}
              onChange={(e) =>
                handleFilterChange(
                  "current_cycle",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
            >
              <option value="">Todos</option>
              {cycles.map((cycle) => (
                <option key={cycle} value={cycle}>
                  Ciclo {cycle}
                </option>
              ))}
            </Select>
          </div>

          {/* Leader Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Líder
            </label>
            <Select
              value={localFilters.leader_id?.toString() || ""}
              onChange={(e) =>
                handleFilterChange(
                  "leader_id",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
              disabled={isLoadingOptions}
            >
              <option value="">Todos</option>
              {leaders.map((leader) => {
                const userName = leader.user_id
                  ? `${leader.user_id.first_name || ""} ${leader.user_id.last_name || ""}`.trim() || "Sem nome"
                  : "Sem nome";
                const label = `${userName}${leader.position ? ` - ${leader.position}` : ""}${leader.department ? ` (${leader.department})` : ""}`;
                return (
                  <option key={leader.id} value={leader.id}>
                    {label}
                  </option>
                );
              })}
            </Select>
          </div>

          {/* Target Role Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Função Alvo
            </label>
            <Select
              value={localFilters.target_role_id?.toString() || ""}
              onChange={(e) =>
                handleFilterChange(
                  "target_role_id",
                  e.target.value ? parseInt(e.target.value) : undefined
                )
              }
              disabled={isLoadingOptions}
            >
              <option value="">Todas</option>
              {targetRoles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </Select>
          </div>

          {/* Graduation Course Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Curso de Graduação
            </label>
            <Select
              value={localFilters.graduation_course || ""}
              onChange={(e) =>
                handleFilterChange(
                  "graduation_course",
                  e.target.value || undefined
                )
              }
              disabled={isLoadingOptions}
            >
              <option value="">Todos</option>
              {graduationCourses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </Select>
          </div>

          {/* Graduation Institution Filter */}
          <div>
            <label className="block text-xs font-medium mb-2 text-muted-foreground">
              Instituição de Graduação
            </label>
            <Select
              value={localFilters.graduation_institution || ""}
              onChange={(e) =>
                handleFilterChange(
                  "graduation_institution",
                  e.target.value || undefined
                )
              }
              disabled={isLoadingOptions}
            >
              <option value="">Todas</option>
              {graduationInstitutions.map((institution) => (
                <option key={institution} value={institution}>
                  {institution}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {/* Footer with Action Buttons */}
        <div className="p-5 border-t border-border/50 space-y-3 bg-background/50">
          <Button
            variant="primary"
            className="w-full"
            onClick={() => {
              // Filters are already applied automatically, but this button can be used for explicit apply
              onFiltersChange(localFilters);
            }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Aplicar Filtros
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleReset}
          >
            Limpar Todos
          </Button>
        </div>
      </aside>
    </>
  );
}

