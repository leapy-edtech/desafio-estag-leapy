export function validateMatchRange(value: number): number {
  if (value < 0) return 0;
  if (value > 100) return 100;
  return value;
}

export function normalizeMatchToDecimal(percentage: number): number {
  return percentage / 100;
}

export function normalizeMatchToPercentage(decimal: number): number {
  return Math.round(decimal * 100);
}
