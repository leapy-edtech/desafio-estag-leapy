"use client";

import React, { useState, PropsWithChildren } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import type { TalentFilters } from "@/types/talent";

type FiltersLayoutClientProps = PropsWithChildren<{
  initialFilters: TalentFilters;
}>;

export default function FiltersLayoutClient({
  initialFilters,
  children,
}: FiltersLayoutClientProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="relative">
      <FilterSidebar
        initialFilters={initialFilters}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((v) => !v)}
      />

      <div
        className={`pt-8 transition-all duration-300 ${
          isCollapsed ? "pl-12" : "pl-80"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
