/**
 * Centralized formatting utilities for consistent data display across the dashboard
 */

export type DateFormatStyle = 'short' | 'medium' | 'long' | 'relative';
export type NumberFormatStyle = 'decimal' | 'currency' | 'percent' | 'compact';

const dateFormatters: Record<DateFormatStyle, Intl.DateTimeFormat> = {
  short: new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }),
  medium: new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }),
  long: new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }),
  relative: new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }),
};

const numberFormatters: Record<NumberFormatStyle, Intl.NumberFormat> = {
  decimal: new Intl.NumberFormat('en-US'),
  currency: new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }),
  percent: new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }),
  compact: new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
  }),
};

export function formatDate(
  date: Date | string,
  style: DateFormatStyle = 'medium'
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (style === 'relative') {
    return formatRelativeDate(dateObj);
  }
  
  return dateFormatters[style].format(dateObj);
}

export function formatRelativeDate(date: Date): string {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));

  if (diffInMinutes < 1) {
    return 'Just now';
  }
  if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`;
  }
  if (diffInHours < 24) {
    return `${diffInHours}h ago`;
  }
  if (diffInDays === 1) {
    return 'Yesterday';
  }
  if (diffInDays < 7) {
    return `${diffInDays}d ago`;
  }
  
  return dateFormatters.short.format(date);
}

export function formatNumber(
  value: number,
  style: NumberFormatStyle = 'decimal'
): string {
  return numberFormatters[style].format(value);
}

export function formatCurrency(value: number): string {
  return formatNumber(value, 'currency');
}

export function formatPercent(value: number): string {
  // Convert from decimal (0.15) to percent display
  return formatNumber(value / 100, 'percent');
}

export function formatCompact(value: number): string {
  return formatNumber(value, 'compact');
}

export function formatChange(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function formatBytes(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  let unitIndex = 0;
  let size = bytes;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${Math.round(seconds)}s`;
  }
  if (seconds < 3600) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.round(seconds % 60);
    return secs > 0 ? `${minutes}m ${secs}s` : `${minutes}m`;
  }
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 3)}...`;
}