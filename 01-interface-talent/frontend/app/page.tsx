// Main page with talents interface
"use client";

import { useState, useEffect, useMemo } from "react";
import Sidebar from "@/components/Sidebar";
import SidebarToggle from "@/components/SidebarToggle";
import SearchBar from "@/components/SearchBar";
import TalentsList from "./components/TalentsList";
import ThemeToggle from "@/components/ThemeToggle";
import ErrorBoundary from "@/components/ErrorBoundary";
import { fetchTalents } from "@/lib/directus";
import type { TalentFilters, Talent } from "@/types";
import { cn } from "@/lib/utils";

export default function Home() {
  const [filters, setFilters] = useState<TalentFilters>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [talents, setTalents] = useState<Talent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  // Sidebar is open by default on desktop, closed on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Open sidebar on desktop by default
  useEffect(() => {
    const checkScreenSize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      }
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);
  const limit = 9;

  // Combined filters including search - memoized to prevent unnecessary re-renders
  const combinedFilters: TalentFilters = useMemo(
    () => ({
      ...filters,
      ...(searchTerm && { search: searchTerm }),
    }),
    [filters, searchTerm]
  );

  // Fetch talents when filters or page change
  useEffect(() => {
    let isCancelled = false;
    
    console.log("useEffect triggered - page:", page, "filters:", Object.keys(combinedFilters).length, "limit:", limit);

    const loadTalents = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchTalents(combinedFilters, {
          page,
          limit,
        });

        // Only update state if component is still mounted
        if (!isCancelled) {
          let expandedTalents = response.data;
          
          // Collect all user IDs that need to be fetched (both direct user_id and leader_id.user_id)
          const userIdsSet = new Set<string>();
          const leaderIdsSet = new Set<number>();
          
          response.data.forEach((talent: any) => {
            // Collect user_id
            if (typeof talent.user_id === "string") {
              userIdsSet.add(talent.user_id);
            } else if (talent.user_id?.id) {
              userIdsSet.add(talent.user_id.id);
            }
            
            // Handle leader_id - it can be a number (ID) or an object
            if (typeof talent.leader_id === "number") {
              // If leader_id is just a number, we need to fetch the leader first
              leaderIdsSet.add(talent.leader_id);
            } else if (typeof talent.leader_id === "object" && talent.leader_id !== null) {
              // If leader_id is an object, try to get user_id from it
              if (typeof talent.leader_id.user_id === "string") {
                userIdsSet.add(talent.leader_id.user_id);
              } else if (talent.leader_id.user_id?.id) {
                userIdsSet.add(talent.leader_id.user_id.id);
              } else if (talent.leader_id.id) {
                // If we have leader object but no user_id, we might need to fetch the leader
                leaderIdsSet.add(talent.leader_id.id);
              }
            }
          });
          
          // First, fetch leaders if we have leader IDs
          const leadersMap = new Map<number, any>();
          if (leaderIdsSet.size > 0) {
            const leaderIdsArray = Array.from(leaderIdsSet);
            const leaderIds = leaderIdsArray.join(",");
            
            try {
              const leadersResponse = await fetch(`/api/directus/leaders-by-ids?ids=${leaderIds}`);
              if (leadersResponse.ok) {
                const leadersData = await leadersResponse.json();
                console.log("Fetched leaders:", leadersData.data?.length || 0, "leaders");
                leadersData.data?.forEach((leader: any) => {
                  leadersMap.set(leader.id, leader);
                  // Also collect the user_id from the leader
                  if (leader.user_id) {
                    if (typeof leader.user_id === "string") {
                      userIdsSet.add(leader.user_id);
                    } else if (leader.user_id.id) {
                      userIdsSet.add(leader.user_id.id);
                    }
                  }
                });
              } else {
                const errorText = await leadersResponse.text().catch(() => leadersResponse.statusText);
                console.warn("Failed to fetch leaders:", leadersResponse.status, errorText);
              }
            } catch (err) {
              console.error("Error fetching leaders:", err);
            }
          }
          
          // Then fetch all users in a single batch request
          if (userIdsSet.size > 0) {
            const userIdsArray = Array.from(userIdsSet);
            const userIds = userIdsArray.join(",");
            
            try {
              const usersResponse = await fetch(`/api/directus/users?ids=${userIds}`);
              if (usersResponse.ok) {
                const usersData = await usersResponse.json();
                const usersMap = new Map(
                  (usersData.data || []).map((u: any) => [u.id, u])
                );
                
                // Expand all user relations
                expandedTalents = response.data.map((talent: any) => {
                  const expanded: any = { ...talent };
                  
                  // Expand user_id
                  if (typeof talent.user_id === "string") {
                    const fullUser = usersMap.get(talent.user_id);
                    expanded.user_id = fullUser || null;
                  } else if (talent.user_id?.id) {
                    // If user_id is an object but might be missing data, try to expand it
                    const fullUser = usersMap.get(talent.user_id.id);
                    if (fullUser) {
                      expanded.user_id = fullUser;
                    } else if (!talent.user_id.first_name && !talent.user_id.email) {
                      // If the object exists but has no data, set to null
                      expanded.user_id = null;
                    }
                  } else if (!talent.user_id) {
                    expanded.user_id = null;
                  }
                  
                  // Expand leader_id
                  if (typeof talent.leader_id === "number") {
                    // If leader_id is just a number, use the fetched leader
                    const fetchedLeader = leadersMap.get(talent.leader_id);
                    if (fetchedLeader) {
                      // Expand the user_id of the leader
                      const leaderUserId = typeof fetchedLeader.user_id === "string"
                        ? fetchedLeader.user_id
                        : fetchedLeader.user_id?.id;
                      if (leaderUserId) {
                        const fullLeaderUser = usersMap.get(leaderUserId);
                        expanded.leader_id = {
                          ...fetchedLeader,
                          user_id: fullLeaderUser || fetchedLeader.user_id,
                        };
                        console.log("Expanded leader for talent", talent.id, ":", expanded.leader_id.user_id?.first_name, expanded.leader_id.user_id?.last_name);
                      } else {
                        expanded.leader_id = fetchedLeader;
                      }
                    } else {
                      console.warn("Leader not found for ID:", talent.leader_id);
                      expanded.leader_id = null;
                    }
                  } else if (typeof talent.leader_id === "object" && talent.leader_id !== null) {
                    // If leader_id is an object, expand its user_id
                    const leaderUserId = typeof talent.leader_id.user_id === "string" 
                      ? talent.leader_id.user_id 
                      : talent.leader_id.user_id?.id;
                    
                    if (leaderUserId) {
                      const fullLeaderUser = usersMap.get(leaderUserId);
                      if (fullLeaderUser) {
                        expanded.leader_id = {
                          ...talent.leader_id,
                          user_id: fullLeaderUser,
                        };
                      } else if (typeof talent.leader_id.user_id === "string") {
                        // If we couldn't find the user, set to null
                        expanded.leader_id = {
                          ...talent.leader_id,
                          user_id: null,
                        };
                      } else if (talent.leader_id.user_id && !talent.leader_id.user_id.first_name && !talent.leader_id.user_id.email) {
                        // If the object exists but has no data, set to null
                        expanded.leader_id = {
                          ...talent.leader_id,
                          user_id: null,
                        };
                      }
                    } else {
                      // If leader object exists but no user_id, try to fetch from leadersMap
                      const leaderId = talent.leader_id.id;
                      if (leaderId && leadersMap.has(leaderId)) {
                        const fetchedLeader = leadersMap.get(leaderId);
                        const fetchedLeaderUserId = typeof fetchedLeader.user_id === "string"
                          ? fetchedLeader.user_id
                          : fetchedLeader.user_id?.id;
                        if (fetchedLeaderUserId) {
                          const fullLeaderUser = usersMap.get(fetchedLeaderUserId);
                          expanded.leader_id = {
                            ...fetchedLeader,
                            user_id: fullLeaderUser || fetchedLeader.user_id,
                          };
                        } else {
                          expanded.leader_id = fetchedLeader;
                        }
                      }
                    }
                  }
                  
                  return expanded;
                });
              } else {
                const errorText = await usersResponse.text().catch(() => usersResponse.statusText);
                console.warn("Failed to fetch users:", usersResponse.status, errorText);
              }
            } catch (err) {
              console.error("Error expanding user relations:", err);
            }
          } else if (leaderIdsSet.size > 0) {
            // If we only have leaders but no users, still expand the leaders
            expandedTalents = response.data.map((talent: any) => {
              const expanded: any = { ...talent };
              
              if (typeof talent.leader_id === "number") {
                const fetchedLeader = leadersMap.get(talent.leader_id);
                if (fetchedLeader) {
                  expanded.leader_id = fetchedLeader;
                } else {
                  expanded.leader_id = null;
                }
              }
              
              return expanded;
            });
          }
          
          setTalents(expandedTalents);
          
          // Use filter_count if available (counts filtered results), otherwise use total_count
          // Prefer filter_count when filters are applied, total_count when no filters
          const hasFilters = Object.keys(combinedFilters).length > 0;
          const count = hasFilters 
            ? (response.meta?.filter_count ?? response.meta?.total_count ?? 0)
            : (response.meta?.total_count ?? response.meta?.filter_count ?? 0);
          
          // If count is 0 but we have data, it means the API didn't return meta
          // In this case, estimate based on current page and data length
          if (count === 0 && response.data.length > 0) {
            // If we got a full page, there might be more
            const estimatedCount = response.data.length === limit 
              ? (page * limit) + 1 // At least one more page
              : (page - 1) * limit + response.data.length;
            console.log("Setting estimated totalCount:", estimatedCount, "from data length:", response.data.length, "page:", page, "limit:", limit);
            setTotalCount(estimatedCount);
          } else {
            console.log("Setting totalCount from API:", count, "meta:", response.meta);
            setTotalCount(count);
          }
        }
      } catch (err) {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : "Erro ao carregar talentos"
          );
          setTalents([]);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadTalents();

    // Cleanup function to cancel request if component unmounts or dependencies change
    return () => {
      isCancelled = true;
    };
  }, [combinedFilters, page, limit]);

  const handleFiltersChange = (newFilters: TalentFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when filters change
  };

  const handleResetFilters = () => {
    setFilters({});
    setSearchTerm("");
    setPage(1);
  };

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to first page when search changes
  };

  // Calculate total pages - always show pagination if there are results
  const totalPages = totalCount > 0 ? Math.max(1, Math.ceil(totalCount / limit)) : 1;

  const handlePreviousPage = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (page > 1 && !isLoading) {
      console.log("Previous page clicked. Current page:", page, "->", page - 1);
      setPage((p) => {
        const newPage = Math.max(1, p - 1);
        console.log("Setting page to:", newPage);
        return newPage;
      });
    }
  };

  const handleNextPage = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    console.log("Next page clicked. Current page:", page, "Total pages:", totalPages, "Total count:", totalCount, "Limit:", limit);
    if (page < totalPages && !isLoading && totalPages > 1) {
      setPage((p) => {
        const newPage = Math.min(totalPages, p + 1);
        console.log("Setting page to:", newPage);
        return newPage;
      });
    } else {
      console.warn("Cannot go to next page:", { page, totalPages, isLoading, condition: page < totalPages && !isLoading && totalPages > 1 });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Skip to main content link for screen readers */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
      >
        Pular para o conteúdo principal
      </a>

      {/* Header */}
      <header
        role="banner"
        className="border-b border-border p-3 sm:p-4 sticky top-0 z-30 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
            <SidebarToggle
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              isOpen={isSidebarOpen}
            />
            <h1 className="text-xl sm:text-2xl font-bold truncate">
              Talents Interface
            </h1>
          </div>
          <div className="flex-shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onReset={handleResetFilters}
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          searchTerm={searchTerm}
          onSearchChange={handleSearch}
        />

        {/* Main Content */}
        <main
          id="main-content"
          role="main"
          className="flex-1 overflow-y-auto focus:outline-none"
          tabIndex={-1}
        >
          <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-4 sm:space-y-6">

            {/* Results Count */}
            {!isLoading && (
              <div className="text-sm text-muted-foreground animate-fade-in">
                {totalCount === 0
                  ? "Nenhum resultado encontrado"
                  : totalCount === 1
                  ? "1 talento encontrado"
                  : `${totalCount} talentos encontrados`}
              </div>
            )}

            {/* Talents List */}
            <ErrorBoundary>
              <TalentsList
                talents={talents}
                isLoading={isLoading}
                error={error}
                onRetry={() => {
                  // Trigger reload by updating a dependency
                  setPage((p) => p);
                }}
              />
            </ErrorBoundary>

            {/* Pagination - Always show when there are talents */}
            {talents.length > 0 && (
              <nav
                aria-label="Paginação de resultados"
                className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 pt-4 pb-4 animate-fade-in"
              >
                <button
                  onClick={handlePreviousPage}
                  disabled={page <= 1 || isLoading}
                  aria-label={`Ir para página anterior, página ${page - 1}`}
                  aria-disabled={page <= 1 || isLoading}
                  className={cn(
                    "px-4 py-2 rounded-md border border-border",
                    "hover:bg-accent hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-all duration-200 active:scale-95"
                  )}
                >
                  Anterior
                </button>
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <span
                    className="px-4 py-2 text-sm text-muted-foreground"
                    aria-current="page"
                  >
                    Página <span className="font-semibold">{page}</span> de{" "}
                    <span className="font-semibold">{totalPages || 1}</span>
                  </span>
                  {totalCount > 0 && (
                    <span className="text-xs text-muted-foreground">
                      ({totalCount} {totalCount === 1 ? "resultado" : "resultados"})
                    </span>
                  )}
                </div>
                <button
                  onClick={handleNextPage}
                  disabled={page >= totalPages || isLoading || totalPages <= 1}
                  aria-label={`Ir para próxima página, página ${page + 1}`}
                  aria-disabled={page >= totalPages || isLoading || totalPages <= 1}
                  className={cn(
                    "px-4 py-2 rounded-md border border-border",
                    "hover:bg-accent hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    "transition-all duration-200 active:scale-95"
                  )}
                >
                  Próxima
                </button>
              </nav>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
