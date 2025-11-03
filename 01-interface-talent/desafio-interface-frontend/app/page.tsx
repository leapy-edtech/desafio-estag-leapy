import TalentCard from "@/components/TalentCard";
import type { Talent, TalentFilters } from "@/types/talent";
import FiltersLayoutClient from "@/components/FiltersLayoutClient";
import ThemeToggle from "@/components/ThemeToggle";
import { fetchTalentsWithRoles } from "@/lib/api/talents";
import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic"; // Renderização dinâmica para garantir o Server Side.

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

type TalentsApiResponse = {
  data: Talent[];
  meta?: { total_count?: number; filter_count?: number };
};

// Fallback chain: NEXT_PUBLIC (browser) -> DIRECTUS_URL (server) -> localhost:8055 (fallback).
function getEnvBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_DIRECTUS_URL ||
    process.env.DIRECTUS_URL ||
    "http://localhost:8055"
  );
}

async function fetchTalentsServer(
  filters: TalentFilters
): Promise<TalentsApiResponse> {
  const baseUrl = getEnvBaseUrl();
  return fetchTalentsWithRoles(baseUrl, filters);
}

function parseSearchParams(
  sp?: Record<string, string | string[] | undefined>
): TalentFilters {
  const get = (k: string) =>
    typeof sp?.[k] === "string" ? (sp?.[k] as string) : undefined;
  const num = (k: string) => {
    const v = get(k);
    if (!v) return undefined;
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  };

  return {
    search: get("search") || undefined,
    department: get("department") || undefined,
    current_status: (get("current_status") as any) || undefined,
    pdi_plan_ready: get("pdi_plan_ready")
      ? get("pdi_plan_ready") === "true"
      : undefined,
    orchestrator_state: (get("orchestrator_state") as any) || undefined,
    leader_id: num("leader_id"),
    target_role_id: num("target_role_id"),
    match_gte: num("match_gte"),
    match_lte: num("match_lte"),
    start_date_gte: get("start_date_gte") || undefined,
    start_date_lte: get("start_date_lte") || undefined,
    page: num("page") || 1,
    limit: num("limit") || 12,
    sort: (() => {
      const s = sp?.["sort"];
      if (!s) return ["-date_updated"];
      return Array.isArray(s) ? (s as string[]) : [s as string];
    })(),
  };
}

function buildUrlWith(
  sp: Record<string, string | number | undefined>,
  changes: Record<string, string | number | undefined>
): string {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(sp))
    if (v !== undefined && v !== "") params.set(k, String(v));
  for (const [k, v] of Object.entries(changes)) {
    if (v === undefined || v === "") params.delete(k);
    else params.set(k, String(v));
  }
  return `/?${params.toString()}`;
}

export default async function HomePage({ searchParams }: PageProps) {
  const sp = await searchParams;
  const filters = parseSearchParams(sp || {});
  let talentos: Talent[] = [];
  let total = 0;
  let errorMessage: string | null = null;

  try {
    const resp = await fetchTalentsServer(filters);
    talentos = resp.data || [];
    total =
      // Coalescência nula ao invés de OR para lidar com o 0 como resposta.
      resp.meta?.filter_count ?? resp.meta?.total_count ?? talentos.length;
  } catch (e: any) {
    errorMessage = e?.message || "Falha ao carregar dados";
  }

  const currentPage = filters.page || 1;
  const limit = filters.limit || 12;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const currentParams: Record<string, string | number | undefined> = {
    search: filters.search,
    department: filters.department,
    current_status: filters.current_status,
    pdi_plan_ready:
      filters.pdi_plan_ready !== undefined
        ? String(filters.pdi_plan_ready)
        : undefined,
    orchestrator_state: filters.orchestrator_state || undefined,
    leader_id: filters.leader_id,
    target_role_id: filters.target_role_id,
    match_gte: filters.match_gte,
    match_lte: filters.match_lte,
    start_date_gte: filters.start_date_gte,
    start_date_lte: filters.start_date_lte,
    limit,
    page: currentPage,
    sort: (filters.sort && filters.sort[0]) || "-date_updated",
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Skip Navigation Link - Acessibilidade */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      {/* Header */}
      <header
        role="banner"
        className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30 shadow-sm"
      >
        <div className="px-4 py-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                Interface de Talentos
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Gerenciamento de estagiários e programas de desenvolvimento
              </p>
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
                <span className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {total}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {total === 1 ? "talento" : "talentos"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Layout com Sidebar (client) */}
      <FiltersLayoutClient initialFilters={filters}>
        <main
          id="main-content"
          role="main"
          className="container mx-auto px-4 py-8"
        >
          {errorMessage ? (
            <div className="my-8 p-4 rounded-lg border border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-900/20 text-red-700 dark:text-red-300">
              <p className="font-semibold">Erro ao buscar dados</p>
              <p className="text-sm mt-1">{errorMessage}</p>
            </div>
          ) : talentos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="text-6xl mb-4">
                <Image
                  src="/icons/search.png"
                  alt="Search"
                  width={64}
                  height={64}
                />
              </div>
              <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Nenhum talento encontrado
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-center max-w-md">
                Tente ajustar os filtros ou verifique os dados cadastrados no
                Directus.
              </p>
            </div>
          ) : (
            <>
              {/* Contador mobile */}
              <div className="md:hidden mb-6 flex items-center gap-2 px-4 py-3 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800">
                <span className="text-2xl font-bold text-teal-600 dark:text-teal-400">
                  {total}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {total === 1 ? "talento" : "talentos"}
                </span>
              </div>

              {/* Grid de Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
                {talentos.map((talento) => (
                  <TalentCard key={talento.id} talent={talento} />
                ))}
              </div>

              {/* Paginação */}
              <nav
                role="navigation"
                aria-label="Navegação de páginas"
                className="mt-8 flex items-center justify-between"
              >
                <Link
                  href={buildUrlWith(currentParams, {
                    page: Math.max(1, currentPage - 1),
                  })}
                  className={`px-4 py-2 rounded-md border text-sm ${
                    currentPage <= 1
                      ? "opacity-50 cursor-not-allowed border-gray-200 dark:border-gray-800"
                      : "border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                  aria-disabled={currentPage <= 1}
                  aria-label="Ir para página anterior"
                >
                  Anterior
                </Link>
                <p
                  className="text-sm text-gray-600 dark:text-gray-400"
                  aria-current="page"
                >
                  Página <span className="font-medium">{currentPage}</span> de{" "}
                  <span className="font-medium">{totalPages}</span>
                </p>
                <Link
                  href={buildUrlWith(currentParams, {
                    page: Math.min(totalPages, currentPage + 1),
                  })}
                  className={`px-4 py-2 rounded-md border text-sm ${
                    currentPage >= totalPages
                      ? "opacity-50 cursor-not-allowed border-gray-200 dark:border-gray-800"
                      : "border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                  aria-disabled={currentPage >= totalPages}
                  aria-label="Ir para próxima página"
                >
                  Próxima
                </Link>
              </nav>
            </>
          )}
        </main>
      </FiltersLayoutClient>

      <footer
        role="contentinfo"
        className="mt-20 py-8 border-t border-gray-200 dark:border-gray-800"
      >
        <div className="container mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Interface de Talentos - Leapy</p>
          <p>João Mansano</p>
        </div>
      </footer>
    </div>
  );
}
