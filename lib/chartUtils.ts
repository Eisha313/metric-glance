import { format, parseISO, subDays, eachDayOfInterval, startOfDay } from 'date-fns';

export interface DataPoint {
  date: string;
  value: number;
  label?: string;
}

export interface ChartDataset {
  label: string;
  data: number[];
  color: string;
}

export interface ProcessedChartData {
  labels: string[];
  datasets: ChartDataset[];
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

export function formatPercentage(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
}

export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

export function aggregateByPeriod(
  data: DataPoint[],
  period: 'day' | 'week' | 'month'
): DataPoint[] {
  const grouped = new Map<string, number>();

  data.forEach((point) => {
    const date = parseISO(point.date);
    let key: string;

    switch (period) {
      case 'day':
        key = format(date, 'yyyy-MM-dd');
        break;
      case 'week':
        key = format(date, "yyyy-'W'ww");
        break;
      case 'month':
        key = format(date, 'yyyy-MM');
        break;
    }

    const existing = grouped.get(key) || 0;
    grouped.set(key, existing + point.value);
  });

  return Array.from(grouped.entries()).map(([date, value]) => ({
    date,
    value,
  }));
}

export function fillMissingDates(
  data: DataPoint[],
  startDate: Date,
  endDate: Date
): DataPoint[] {
  const dateMap = new Map(
    data.map((point) => [format(parseISO(point.date), 'yyyy-MM-dd'), point.value])
  );

  const allDates = eachDayOfInterval({ start: startDate, end: endDate });

  return allDates.map((date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return {
      date: dateStr,
      value: dateMap.get(dateStr) || 0,
    };
  });
}

export function calculateMovingAverage(
  data: number[],
  window: number
): number[] {
  if (window <= 0 || window > data.length) return data;

  return data.map((_, index) => {
    const start = Math.max(0, index - window + 1);
    const slice = data.slice(start, index + 1);
    return slice.reduce((sum, val) => sum + val, 0) / slice.length;
  });
}

export function normalizeData(data: number[]): number[] {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;

  if (range === 0) return data.map(() => 0.5);

  return data.map((value) => (value - min) / range);
}

export function getChartColors(count: number): string[] {
  const baseColors = [
    '#3B82F6', // blue
    '#10B981', // green
    '#F59E0B', // amber
    '#EF4444', // red
    '#8B5CF6', // purple
    '#EC4899', // pink
    '#06B6D4', // cyan
    '#F97316', // orange
  ];

  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    colors.push(baseColors[i % baseColors.length]);
  }
  return colors;
}

export function processChartData(
  rawData: Record<string, DataPoint[]>,
  dateFormat: string = 'MMM d'
): ProcessedChartData {
  const entries = Object.entries(rawData);
  if (entries.length === 0) {
    return { labels: [], datasets: [] };
  }

  const [, firstDataset] = entries[0];
  const labels = firstDataset.map((point) =>
    format(parseISO(point.date), dateFormat)
  );

  const colors = getChartColors(entries.length);

  const datasets: ChartDataset[] = entries.map(([label, data], index) => ({
    label,
    data: data.map((point) => point.value),
    color: colors[index],
  }));

  return { labels, datasets };
}

export function getDateRangePresets(): Record<string, { start: Date; end: Date }> {
  const today = startOfDay(new Date());

  return {
    'Last 7 days': {
      start: subDays(today, 6),
      end: today,
    },
    'Last 14 days': {
      start: subDays(today, 13),
      end: today,
    },
    'Last 30 days': {
      start: subDays(today, 29),
      end: today,
    },
    'Last 90 days': {
      start: subDays(today, 89),
      end: today,
    },
  };
}