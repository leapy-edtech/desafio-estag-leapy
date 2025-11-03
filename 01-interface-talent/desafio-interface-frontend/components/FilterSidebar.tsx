"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import type {
  TalentFilters,
  TalentStatus,
  OrchestratorState,
} from "@/types/talent";
import { FilterSection } from "./filters/FilterSection";
import { MatchFilter } from "./filters/MatchFilter";
import { StatusCheckboxFilter } from "./filters/StatusCheckboxFilter";
import {
  DEPARTMENTS,
  STATUSES,
  ORCHESTRATOR_STATES,
  SORT_OPTIONS,
  DEFAULT_EXPANDED_SECTIONS,
  FILTER_DEFAULTS,
} from "@/lib/constants/filters";
import { buildFilterParams, buildUrlWithParams } from "@/lib/utils/url";

type FilterSidebarProps = {
  initialFilters?: TalentFilters;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
};

export default function FilterSidebar({
  initialFilters,
  isCollapsed,
  onToggleCollapse,
}: FilterSidebarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [filters, setFilters] = useState<TalentFilters>({
    search: initialFilters?.search || "",
    department: initialFilters?.department,
    current_status: initialFilters?.current_status,
    pdi_plan_ready: initialFilters?.pdi_plan_ready,
    orchestrator_state: initialFilters?.orchestrator_state,
    leader_id: initialFilters?.leader_id,
    target_role_id: initialFilters?.target_role_id,
    match_gte: initialFilters?.match_gte ?? FILTER_DEFAULTS.MATCH_MIN,
    match_lte: initialFilters?.match_lte ?? FILTER_DEFAULTS.MATCH_MAX,
    start_date_gte: initialFilters?.start_date_gte,
    start_date_lte: initialFilters?.start_date_lte,
    page: 1,
    limit: initialFilters?.limit || FILTER_DEFAULTS.PAGE_SIZE,
    sort: initialFilters?.sort || [FILTER_DEFAULTS.SORT_DEFAULT],
  });

  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(DEFAULT_EXPANDED_SECTIONS)
  );

  const [selectedStatuses, setSelectedStatuses] = useState<Set<TalentStatus>>(
    new Set()
  );
  const [selectedOrchStates, setSelectedOrchStates] = useState<
    Set<OrchestratorState>
  >(new Set());

  // Referência para controle de primeira renderização (evita debounce no mount inicial).
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (!filters.search && !initialFilters?.search) {
      return;
    }

    const debounceTimer = setTimeout(() => {
      const statusArray = Array.from(selectedStatuses);
      const orchArray = Array.from(selectedOrchStates);

      const finalFilters: TalentFilters = {
        ...filters,
        page: 1,
        current_status: statusArray.length === 1 ? statusArray[0] : undefined,
        orchestrator_state: orchArray.length === 1 ? orchArray[0] : undefined,
      };

      const params = buildFilterParams(finalFilters);
      router.push(buildUrlWithParams(pathname, params));
    }, 500);

    return () => clearTimeout(debounceTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps (só executa quando search mudar).
  }, [filters.search]);

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const handleApplyFilters = () => {
    const statusArray = Array.from(selectedStatuses);
    const orchArray = Array.from(selectedOrchStates);

    const finalFilters: TalentFilters = {
      ...filters,
      page: 1,
      current_status: statusArray.length === 1 ? statusArray[0] : undefined,
      orchestrator_state: orchArray.length === 1 ? orchArray[0] : undefined,
    };

    const params = buildFilterParams(finalFilters);
    router.push(buildUrlWithParams(pathname, params));
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      page: 1,
      limit: FILTER_DEFAULTS.PAGE_SIZE,
      sort: [FILTER_DEFAULTS.SORT_DEFAULT],
    });
    setSelectedStatuses(new Set());
    setSelectedOrchStates(new Set());
    router.push(pathname);
  };

  const toggleStatus = (status: TalentStatus) => {
    const newSet = new Set(selectedStatuses);
    if (newSet.has(status)) {
      newSet.delete(status);
    } else {
      newSet.clear();
      newSet.add(status);
    }
    setSelectedStatuses(newSet);
  };

  const toggleOrchState = (state: OrchestratorState) => {
    if (!state) return;
    const newSet = new Set(selectedOrchStates);
    if (newSet.has(state)) {
      newSet.delete(state);
    } else {
      newSet.clear();
      newSet.add(state);
    }
    setSelectedOrchStates(newSet);
  };

  if (isCollapsed) {
    return (
      <div className="fixed left-0 top-20 z-20 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-[calc(100vh-5rem)] shadow-lg">
        <button
          onClick={onToggleCollapse}
          className="w-12 h-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Expandir filtros"
        >
          <Image
            src="/icons/right-arrow.png"
            alt="Expandir filtros"
            width={20}
            height={20}
          />
        </button>
      </div>
    );
  }

  return (
    <aside
      role="complementary"
      aria-label="Painel de filtros"
      className="fixed left-0 top-20 z-20 w-80 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-[calc(100vh-5rem)] overflow-y-auto shadow-lg"
    >
      <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-4 flex items-center justify-between z-10">
        <div>
          <h2
            id="filters-heading"
            className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2"
          >
            <Image
              src="/icons/filter.png"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
            Filtros
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Configure e aplique
          </p>
        </div>
        <button
          onClick={onToggleCollapse}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          aria-label="Minimizar painel de filtros"
        >
          <Image
            src="/icons/left-arrow.png"
            alt=""
            aria-hidden="true"
            width={20}
            height={20}
          />
        </button>
      </div>

      <div className="p-4 space-y-4">
        <FilterSection
          title="Buscar Email"
          icon={
            <Image
              src="/icons/search.png"
              alt="Buscar Email"
              width={20}
              height={20}
            />
          }
          isExpanded={expandedSections.has("search")}
          onToggle={() => toggleSection("search")}
        >
          <div className="space-y-2">
            <label htmlFor="email-search" className="sr-only">
              Buscar por email do talento
            </label>
            <input
              id="email-search"
              type="text"
              placeholder="Digite parte do email..."
              value={filters.search || ""}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              aria-label="Buscar por email do talento"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 italic">
              🔍 Busca aplicada automaticamente após digitar
            </p>
          </div>
        </FilterSection>

        <FilterSection
          title="Departamento"
          icon={
            <Image
              src="/icons/department.png"
              alt="Departamento"
              width={20}
              height={20}
            />
          }
          isExpanded={expandedSections.has("department")}
          onToggle={() => toggleSection("department")}
        >
          <label htmlFor="department-filter" className="sr-only">
            Filtrar por departamento
          </label>
          <select
            id="department-filter"
            value={filters.department || ""}
            onChange={(e) =>
              setFilters({
                ...filters,
                department: e.target.value || undefined,
              })
            }
            aria-label="Filtrar por departamento"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept.value} value={dept.value}>
                {dept.label}
              </option>
            ))}
          </select>
        </FilterSection>

        <FilterSection
          title="Match %"
          icon={
            <span className="text-lg">
              <Image
                src="/icons/target.png"
                alt="Match %"
                width={20}
                height={20}
              />
            </span>
          }
          isExpanded={expandedSections.has("match")}
          onToggle={() => toggleSection("match")}
        >
          <MatchFilter
            minValue={filters.match_gte ?? 0}
            maxValue={filters.match_lte ?? 1}
            onChange={(min, max) =>
              setFilters({ ...filters, match_gte: min, match_lte: max })
            }
          />
        </FilterSection>

        <FilterSection
          title="Líder / Cargo Alvo"
          icon={
            <>
              <Image
                src="/icons/manager.png"
                alt="Líder"
                width={20}
                height={20}
              />
              <Image
                src="/icons/job-search.png"
                alt="Cargo Alvo"
                width={20}
                height={20}
              />
            </>
          }
          isExpanded={expandedSections.has("relations")}
          onToggle={() => toggleSection("relations")}
        >
          <div className="space-y-3">
            <div>
              <label
                htmlFor="leader-id-filter"
                className="text-xs text-gray-600 dark:text-gray-400 mb-1 block"
              >
                Líder (ID)
              </label>
              <input
                id="leader-id-filter"
                type="number"
                value={filters.leader_id ?? ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    leader_id: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
                aria-label="Filtrar por ID do líder"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="target-role-id-filter"
                className="text-xs text-gray-600 dark:text-gray-400 mb-1 block"
              >
                Cargo Alvo (ID)
              </label>
              <input
                id="target-role-id-filter"
                type="number"
                value={filters.target_role_id ?? ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    target_role_id: e.target.value
                      ? Number(e.target.value)
                      : undefined,
                  })
                }
                aria-label="Filtrar por ID do cargo alvo"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        </FilterSection>

        <FilterSection
          title="Status"
          icon={
            <Image src="/icons/stats.png" alt="Status" width={20} height={20} />
          }
          isExpanded={expandedSections.has("status")}
          onToggle={() => toggleSection("status")}
        >
          <StatusCheckboxFilter
            options={STATUSES}
            selectedValues={selectedStatuses as Set<string>}
            onToggle={(value) => toggleStatus(value as TalentStatus)}
          />
        </FilterSection>

        <FilterSection
          title="PDI Plan"
          icon={
            <Image
              src="/icons/pdi-plan.png"
              alt="PDI Plan"
              width={20}
              height={20}
            />
          }
          isExpanded={expandedSections.has("pdi")}
          onToggle={() => toggleSection("pdi")}
        >
          <label
            htmlFor="pdi-ready-filter"
            className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded transition-colors"
          >
            <input
              id="pdi-ready-filter"
              type="checkbox"
              checked={filters.pdi_plan_ready === true}
              onChange={(e) =>
                setFilters({
                  ...filters,
                  pdi_plan_ready: e.target.checked ? true : undefined,
                })
              }
              aria-label="Filtrar apenas talentos com PDI pronto"
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Apenas com PDI pronto
            </span>
          </label>
        </FilterSection>

        <FilterSection
          title="Orchestrator State"
          icon={
            <Image
              src="/icons/orchestrator.png"
              alt="Orchestrator State"
              width={20}
              height={20}
            />
          }
          isExpanded={expandedSections.has("orchestrator")}
          onToggle={() => toggleSection("orchestrator")}
        >
          <StatusCheckboxFilter
            options={ORCHESTRATOR_STATES}
            selectedValues={selectedOrchStates as Set<string>}
            onToggle={(value) => toggleOrchState(value as OrchestratorState)}
          />
        </FilterSection>

        <FilterSection
          title="Período do Estágio"
          icon={
            <Image
              src="/icons/power-on.png"
              alt="Período do Estágio"
              width={20}
              height={20}
            />
          }
          isExpanded={expandedSections.has("start_dates")}
          onToggle={() => toggleSection("start_dates")}
        >
          <div className="space-y-3">
            <div>
              <label
                htmlFor="start-date-gte-filter"
                className="text-xs text-gray-600 dark:text-gray-400 mb-1 block"
              >
                Início:
              </label>
              <input
                id="start-date-gte-filter"
                type="date"
                value={filters.start_date_gte || ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    start_date_gte: e.target.value || undefined,
                  })
                }
                aria-label="Filtrar por data de início (a partir de)"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="start-date-lte-filter"
                className="text-xs text-gray-600 dark:text-gray-400 mb-1 block"
              >
                Fim:
              </label>
              <input
                id="start-date-lte-filter"
                type="date"
                value={filters.start_date_lte || ""}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    start_date_lte: e.target.value || undefined,
                  })
                }
                aria-label="Filtrar por data de início (até)"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        </FilterSection>

        <FilterSection
          title="Ordenação"
          icon={
            <Image
              src="/icons/list.png"
              alt="Ordenação"
              width={20}
              height={20}
            />
          }
          isExpanded={expandedSections.has("sort")}
          onToggle={() => toggleSection("sort")}
        >
          <label htmlFor="sort-filter" className="sr-only">
            Ordenar talentos por
          </label>
          <select
            id="sort-filter"
            value={filters.sort?.[0] || FILTER_DEFAULTS.SORT_DEFAULT}
            onChange={(e) => setFilters({ ...filters, sort: [e.target.value] })}
            aria-label="Ordenar talentos por"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FilterSection>
      </div>

      <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-4 space-y-2">
        <button
          onClick={handleApplyFilters}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Aplicar filtros selecionados"
        >
          ✓ Aplicar Filtros
        </button>
        <button
          onClick={handleClearFilters}
          className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold py-2 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          aria-label="Limpar todos os filtros"
        >
          Limpar Todos
        </button>
      </div>
    </aside>
  );
}
