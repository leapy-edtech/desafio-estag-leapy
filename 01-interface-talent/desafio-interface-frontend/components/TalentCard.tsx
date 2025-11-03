import React from "react";
import type { Talent, StatusConfig, OrchestratorConfig } from "@/types/talent";
import { formatDate, getUserDisplayName } from "@/lib/utils/formatters";
import Image from "next/image";

// re-exportar o tipo para uso externo
export type { Talent };

type TalentCardProps = {
  talent: Talent;
};

// mapeamento de cores para tipos de status possíveis
const statusConfig: Record<string, StatusConfig> = {
  PENDING_FIRST_ACCESS: {
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
    text: "text-yellow-800 dark:text-yellow-300",
    label: "Aguardando Acesso",
  },
  ACTIVE: {
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-800 dark:text-green-300",
    label: "Ativo",
  },
  INACTIVE: {
    bg: "bg-gray-100 dark:bg-gray-800",
    text: "text-gray-700 dark:text-gray-300",
    label: "Inativo",
  },
  COMPLETED: {
    bg: "bg-teal-100 dark:bg-teal-900/30",
    text: "text-teal-800 dark:text-teal-300",
    label: "Concluído",
  },
  PAUSED: {
    bg: "bg-orange-100 dark:bg-orange-900/30",
    text: "text-orange-800 dark:text-orange-300",
    label: "Pausado",
  },
};

// mapeamento de cores para tipos de orchestrator_state possíveis
const orchestratorConfig: Record<string, OrchestratorConfig> = {
  ACTIVE: {
    bg: "bg-emerald-50 dark:bg-emerald-950",
    text: "text-emerald-700 dark:text-emerald-300",
    icon: "✓",
  },
  PENDING: {
    bg: "bg-amber-50 dark:bg-amber-950",
    text: "text-amber-700 dark:text-amber-300",
    icon: "⏳",
  },
  BLOCKED: {
    bg: "bg-red-50 dark:bg-red-950",
    text: "text-red-700 dark:text-red-300",
    icon: "✕",
  },
  REVIEWING: {
    bg: "bg-cyan-50 dark:bg-cyan-950",
    text: "text-cyan-700 dark:text-cyan-300",
    icon: "👁",
  },
};

export default function TalentCard({ talent }: TalentCardProps) {
  const status = talent.current_status || "PENDING_FIRST_ACCESS";
  const statusStyle = statusConfig[status] || statusConfig.PENDING_FIRST_ACCESS;

  const orchestratorState = talent.orchestrator_state;
  const orchestratorStyle = orchestratorState
    ? orchestratorConfig[orchestratorState] || orchestratorConfig.PENDING
    : null;

  const fullName = getUserDisplayName(
    talent.user_id?.first_name,
    talent.user_id?.last_name,
    talent.user_id?.email
  );

  return (
    <article className="group relative bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
      {/* Header com gradiente */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-400 via-cyan-500 to-emerald-500" />

      <div className="p-6">
        {/* Cabeçalho do Card */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Avatar */}
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white font-semibold text-lg shadow-lg">
              {fullName.charAt(0).toUpperCase()}
            </div>

            {/* Nome e Email */}
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                {fullName}
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                {talent.user_id?.email || "email@exemplo.com"}
              </p>
            </div>
          </div>

          {/* Badge de PDI */}
          {talent.pdi_plan_ready && (
            <span className="flex-shrink-0 ml-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <span>
                <Image
                  src="/icons/pdi-plan.png"
                  alt="PDI"
                  width={20}
                  height={20}
                />
              </span>
              PDI
            </span>
          )}
        </div>

        {/* Informações Principais */}
        <div className="space-y-3 mb-4">
          {/* Departamento e Ciclo */}
          <div className="flex items-center justify-between gap-2">
            {talent.department && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-400">
                  <Image
                    src="/icons/department.png"
                    alt="Departamento"
                    width={20}
                    height={20}
                  />
                </span>
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {talent.department}
                </span>
              </div>
            )}
            {talent.current_cycle && (
              <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                Ciclo {talent.current_cycle}
              </span>
            )}
          </div>

          {/* Graduação */}
          {talent.graduation_course && (
            <div className="flex items-start gap-2 text-sm">
              <span className="text-gray-400 mt-0.5">
                <Image
                  src="/icons/graduation.png"
                  alt="Graduação"
                  width={20}
                  height={20}
                />
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-gray-700 dark:text-gray-300 font-medium truncate">
                  {talent.graduation_course}
                </p>
                {talent.graduation_institution && (
                  <p className="text-gray-500 dark:text-gray-400 text-xs truncate">
                    {talent.graduation_institution}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Cargo Alvo */}
          {talent.target_role_id && (
            <div className="flex items-start gap-2 text-sm">
              <span className="text-gray-400">
                <Image
                  src="/icons/target.png"
                  alt="Cargo Alvo"
                  width={20}
                  height={20}
                />
              </span>
              <div className="flex-1">
                <p className="text-gray-700 dark:text-gray-300 font-medium">
                  {talent.target_role_id.name}
                </p>
                {typeof talent.target_role_id.match === "number" && (
                  <div className="mt-1 flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
                        style={{
                          width: `${Math.min(
                            talent.target_role_id.match * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                      {Math.round(talent.target_role_id.match * 100)}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Líder */}
          {talent.leader_id && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">
                <Image
                  src="/icons/manager.png"
                  alt="Líder"
                  width={20}
                  height={20}
                />
              </span>
              <span className="text-gray-600 dark:text-gray-400">
                Líder:{" "}
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  {talent.leader_id.user_id?.first_name ||
                    talent.leader_id.user_id?.email ||
                    "N/A"}
                </span>
              </span>
            </div>
          )}
        </div>

        {/* Status e Datas */}
        <div className="space-y-2 pt-4 border-t border-gray-100 dark:border-gray-800">
          {/* Status Principal */}
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusStyle.bg} ${statusStyle.text}`}
            >
              {statusStyle.label}
            </span>

            {/* Orchestrator State */}
            {orchestratorStyle && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium ${orchestratorStyle.bg} ${orchestratorStyle.text}`}
              >
                <span>{orchestratorStyle.icon}</span>
                {orchestratorState}
              </span>
            )}
          </div>

          {/* Período */}
          {(talent.start_date || talent.end_date) && (
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <span>
                <Image
                  src="/icons/calendar.png"
                  alt="Período"
                  width={20}
                  height={20}
                />
              </span>
              <span>
                {formatDate(talent.start_date) || "Início indefinido"}
                {" → "}
                {formatDate(talent.end_date) || "Fim indefinido"}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Hover Effect Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-teal-400 via-cyan-500 to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
    </article>
  );
}
