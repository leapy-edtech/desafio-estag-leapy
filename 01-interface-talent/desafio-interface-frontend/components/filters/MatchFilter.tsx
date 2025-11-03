import React from "react";
import {
  validateMatchRange,
  normalizeMatchToDecimal,
  normalizeMatchToPercentage,
} from "@/lib/utils/validators";

type MatchFilterProps = {
  minValue: number;
  maxValue: number;
  onChange: (min: number, max: number) => void;
};

export function MatchFilter({
  minValue,
  maxValue,
  onChange,
}: MatchFilterProps) {
  return (
    <div className="space-y-3">
      <div>
        <label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">
          Mínimo (%):
        </label>
        <input
          type="number"
          min="0"
          max="100"
          step="1"
          placeholder="0"
          value={normalizeMatchToPercentage(minValue)}
          onChange={(e) => {
            const value = validateMatchRange(Number(e.target.value));
            onChange(normalizeMatchToDecimal(value), maxValue);
          }}
          onBlur={(e) => {
            if (e.target.value === "") {
              onChange(0, maxValue);
            }
          }}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>
      <div>
        <label className="text-xs text-gray-600 dark:text-gray-400 mb-1 block">
          Máximo (%):
        </label>
        <input
          type="number"
          min="0"
          max="100"
          step="1"
          placeholder="100"
          value={normalizeMatchToPercentage(maxValue)}
          onChange={(e) => {
            const value = validateMatchRange(Number(e.target.value));
            onChange(minValue, normalizeMatchToDecimal(value));
          }}
          onBlur={(e) => {
            if (e.target.value === "") {
              onChange(minValue, 1);
            }
          }}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 italic">
        💡 Filtra talentos por compatibilidade com o cargo
      </div>
    </div>
  );
}
