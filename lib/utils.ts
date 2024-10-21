import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function calculatePercentageChange(
  current: number,
  previous: number
): number {
  // Handle edge cases
  if (previous === 0) {
    if (current === 0) return 0;
    return current > 0 ? 100 : -100; // Cap at 100% when previous is 0
  }
  
  if (!isFinite(current) || !isFinite(previous)) {
    return 0;
  }

  const change = ((current - previous) / Math.abs(previous)) * 100;
  
  // Ensure we return a finite number
  if (!isFinite(change)) return 0;
  
  return change;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}
