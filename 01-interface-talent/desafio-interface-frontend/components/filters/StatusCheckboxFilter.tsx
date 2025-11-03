import React from "react";

type StatusOption = {
  value: string;
  label: string;
};

type StatusCheckboxFilterProps = {
  options: readonly StatusOption[];
  selectedValues: Set<string>;
  onToggle: (value: string) => void;
};

export function StatusCheckboxFilter({
  options,
  selectedValues,
  onToggle,
}: StatusCheckboxFilterProps) {
  return (
    <div className="space-y-2">
      {options.map((option) => (
        <label
          key={option.value}
          className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-2 rounded transition-colors"
        >
          <input
            type="checkbox"
            checked={selectedValues.has(option.value)}
            onChange={() => onToggle(option.value)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {option.label}
          </span>
        </label>
      ))}
    </div>
  );
}
