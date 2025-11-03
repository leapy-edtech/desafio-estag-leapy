import React, { ReactNode } from "react";

type FilterSectionProps = {
  title: string;
  icon?: ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  children: ReactNode;
};

export function FilterSection({
  title,
  icon,
  isExpanded,
  onToggle,
  children,
}: FilterSectionProps) {
  const sectionId = `filter-section-${title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")}`;

  return (
    <div className="space-y-2">
      <button
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={sectionId}
        className="w-full flex items-center justify-between text-left font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
      >
        <span className="flex items-center gap-2">
          {icon}
          {title}
        </span>
        <span aria-hidden="true" className="text-sm">
          {isExpanded ? "▼" : "▶"}
        </span>
      </button>

      {isExpanded && (
        <div id={sectionId} className="pl-6 pr-2 space-y-2">
          {children}
        </div>
      )}
    </div>
  );
}
