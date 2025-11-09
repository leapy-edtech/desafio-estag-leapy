// Component to display list of talents
"use client";

import type { Talent } from "@/types";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import ErrorMessage from "@/components/ErrorMessage";

export interface TalentsListProps {
  talents: Talent[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
}

export default function TalentsList({
  talents,
  isLoading = false,
  error = null,
  onRetry,
}: TalentsListProps) {
  if (error) {
    return (
      <ErrorMessage
        error={error}
        onRetry={onRetry}
        title="Erro ao carregar talentos"
      />
    );
  }

  if (isLoading) {
    return (
      <div className="p-8 animate-fade-in">
        <div className="flex flex-col items-center justify-center space-y-4 min-h-[200px]">
          <svg
            className="h-8 w-8 animate-spin text-primary"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <p className="text-sm text-muted-foreground animate-pulse">Carregando talentos...</p>
        </div>
        {/* Skeleton loaders for better UX */}
        <div className="space-y-4 mt-8">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="p-4 border border-border rounded-lg bg-background"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="skeleton h-6 w-48 rounded" />
                  <div className="skeleton h-5 w-20 rounded-full" />
                </div>
                <div className="space-y-2">
                  <div className="skeleton h-4 w-64 rounded" />
                  <div className="skeleton h-4 w-56 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (talents.length === 0) {
    return (
      <div className="p-8 text-center space-y-2 animate-fade-in">
        <div className="text-4xl mb-4 animate-scale-in">🔍</div>
        <p className="text-lg font-medium">Nenhum talento encontrado</p>
        <p className="text-sm text-muted-foreground">
          Tente ajustar os filtros ou a busca para encontrar mais resultados.
        </p>
      </div>
    );
  }

  // Helper function to get initials
  const getInitials = (name: string) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Helper function to get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "PENDING":
      case "PENDING_FIRST_ACCESS":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "REVIEWING":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "INACTIVE":
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" role="list" aria-label="Lista de talentos">
      {talents.map((talent, index) => {
        // Handle user_id - it can be an object (expanded), a string (UUID), or null
        let user: any = null;
        if (talent.user_id) {
          if (typeof talent.user_id === "object") {
            user = talent.user_id;
          } else if (typeof talent.user_id === "string") {
            // If it's still a string, it means expansion failed - we'll show N/A
            user = null;
          }
        }
        
        const email = user?.email || "N/A";
        const firstName = user?.first_name || "";
        const lastName = user?.last_name || "";
        const fullName = `${firstName} ${lastName}`.trim() || "Sem nome";
        const initials = getInitials(fullName);
        
        // Get target role name
        const targetRole = typeof talent.target_role_id === "object" ? talent.target_role_id : null;
        const roleName = targetRole?.name || null;
        
        // Calculate match percentage (mock for now - using talent ID for consistency)
        // In a real scenario, this would come from the API
        let matchPercentage = 50; // Default value
        try {
          const talentId = typeof talent.id === "number" 
            ? talent.id 
            : (typeof talent.id === "string" ? parseInt(talent.id, 10) : 0);
          
          if (!isNaN(talentId) && talentId > 0) {
            matchPercentage = Math.min(100, Math.max(20, ((talentId * 17) % 80) + 20));
          }
        } catch (e) {
          // If calculation fails, use default
          matchPercentage = 50;
        }
        
        // Get leader name
        const leader = typeof talent.leader_id === "object" && talent.leader_id !== null 
          ? talent.leader_id 
          : null;
        const leaderUser = leader?.user_id;
        const leaderName = leaderUser && typeof leaderUser === "object"
          ? `${leaderUser.first_name || ""} ${leaderUser.last_name || ""}`.trim() 
          : "N/A";

        return (
          <article
            key={talent.id}
            role="listitem"
            className="p-5 border border-border/50 rounded-xl bg-background/50 hover:bg-background hover:border-primary/30 hover:shadow-lg transition-all duration-300 ease-out animate-slide-in-up backdrop-blur-sm"
            style={{ animationDelay: `${index * 0.05}s` }}
            tabIndex={0}
            aria-label={`Talent: ${fullName}, ${email}`}
          >
            {/* Header with Avatar and Name */}
            <div className="flex items-start gap-3 mb-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-lg border-2 border-primary/30">
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-base truncate">
                    {fullName}
                  </h3>
                  {talent.pdi_plan_ready && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-primary/20 text-primary rounded-md border border-primary/30">
                      PDI
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground truncate">{email}</p>
              </div>
            </div>

            {/* Details Grid */}
            <div className="space-y-3 mb-4">
              {/* Department */}
              {talent.department && (
                <div className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-muted-foreground">{talent.department}</span>
                </div>
              )}

              {/* Graduation Course and Institution */}
              {(talent.graduation_course || talent.graduation_institution) && (
                <div className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                  <span className="text-muted-foreground">
                    {talent.graduation_course || ""}
                    {talent.graduation_course && talent.graduation_institution && " • "}
                    {talent.graduation_institution || ""}
                  </span>
                </div>
              )}

              {/* Target Role with Match % */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm">
                  <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span className="text-muted-foreground">{roleName || "N/A"}</span>
                </div>
                <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${matchPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground">{isNaN(matchPercentage) ? "50" : matchPercentage}% de match</p>
              </div>

              {/* Leader */}
              <div className="flex items-center gap-2 text-sm">
                <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-muted-foreground">Líder: {leaderName}</span>
              </div>
            </div>

            {/* Footer with Status and Dates */}
            <div className="pt-4 border-t border-border/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className={cn(
                  "px-2.5 py-1 text-xs font-medium rounded-full border",
                  getStatusColor(talent.current_status || talent.orchestrator_state || "")
                )}>
                  {talent.orchestrator_state || talent.current_status || "N/A"}
                </span>
                <span className="text-xs text-muted-foreground">
                  {talent.current_status === "ACTIVE" ? "Ativo" : 
                   talent.current_status === "INACTIVE" ? "Inativo" :
                   talent.current_status === "PENDING_FIRST_ACCESS" ? "Pendente" : "Concluído"}
                </span>
              </div>
              {(talent.start_date || talent.end_date) && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>
                    {talent.start_date && formatDate(talent.start_date)}
                    {talent.start_date && talent.end_date && " — "}
                    {talent.end_date && formatDate(talent.end_date)}
                  </span>
                </div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

