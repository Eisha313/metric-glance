# Metric Glance API Documentation

This document outlines the data structures, utilities, and APIs used throughout the Metric Glance dashboard.

## Table of Contents

- [Data Types](#data-types)
- [Mock Data API](#mock-data-api)
- [Utility Functions](#utility-functions)
- [Chart Utilities](#chart-utilities)
- [Formatters](#formatters)

---

## Data Types

### MetricData

```typescript
interface MetricData {
  label: string;
  value: number;
  date: string;
}
```

### Transaction

```typescript
interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}
```

### StatsCard Data

```typescript
interface StatsCardProps {
  title: string;
  value: string | number;
  change: number; // Percentage change
  changeType: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
}
```

---

## Mock Data API

### `lib/mockData.ts`

Provides sample data for development and testing.

#### `revenueData: MetricData[]`

Monthly revenue data for the past 6 months.

```typescript
import { revenueData } from '@/lib/mockData';
// Returns array of { label, value, date }
```

#### `visitorData: MetricData[]`

Daily visitor statistics.

#### `transactions: Transaction[]`

Recent transaction records.

#### `statsOverview: StatsCardProps[]`

Pre-configured stats cards data.

---

## Utility Functions

### `lib/utils.ts`

#### `cn(...classes: ClassValue[]): string`

Merges Tailwind CSS classes using `clsx` and `tailwind-merge`.

```typescript
import { cn } from '@/lib/utils';

cn('px-4 py-2', isActive && 'bg-blue-500', className);
```

---

## Chart Utilities

### `lib/chartUtils.ts`

#### `calculateChartDimensions(containerWidth: number): ChartDimensions`

Calculates responsive chart dimensions based on container width.

```typescript
const dimensions = calculateChartDimensions(800);
// { width: 800, height: 400, margin: { top: 20, right: 30, bottom: 30, left: 40 } }
```

#### `formatChartData(data: MetricData[], options?: FormatOptions): FormattedData[]`

Transforms raw data for chart rendering.

#### `getChartColors(theme: 'light' | 'dark'): ColorPalette`

Returns theme-appropriate color palette for charts.

---

## Formatters

### `lib/formatters.ts`

#### `formatCurrency(value: number, locale?: string): string`

Formats numbers as currency.

```typescript
formatCurrency(1234.56); // "$1,234.56"
formatCurrency(1234.56, 'de-DE'); // "1.234,56 €"
```

#### `formatNumber(value: number, options?: FormatOptions): string`

Formats numbers with locale-aware separators.

#### `formatPercentage(value: number, decimals?: number): string`

Formats numbers as percentages.

```typescript
formatPercentage(0.1234); // "12.34%"
formatPercentage(0.1234, 1); // "12.3%"
```

#### `formatDate(date: string | Date, format?: string): string`

Formats dates using various presets.

```typescript
formatDate('2024-01-15'); // "Jan 15, 2024"
formatDate('2024-01-15', 'short'); // "1/15/24"
formatDate('2024-01-15', 'long'); // "January 15, 2024"
```

#### `formatRelativeTime(date: string | Date): string`

Returns human-readable relative time.

```typescript
formatRelativeTime('2024-01-15'); // "2 days ago"
```

---

## Dashboard Context

### `context/DashboardContext.tsx`

Provides global state management for dashboard filters and settings.

#### Usage

```typescript
import { useDashboard } from '@/context/DashboardContext';

function MyComponent() {
  const { dateRange, setDateRange, filters, setFilters } = useDashboard();
  
  return (
    // Component JSX
  );
}
```

#### Available State

| Property | Type | Description |
|----------|------|-------------|
| `dateRange` | `DateRange` | Currently selected date range |
| `filters` | `FilterState` | Active filter configuration |
| `isLoading` | `boolean` | Global loading state |
| `refreshData` | `() => void` | Trigger data refresh |

---

## Custom Hooks

### `useChartExport(chartRef: RefObject<HTMLElement>)`

Provides chart export functionality.

```typescript
const { exportAsPNG, exportAsSVG, exportAsCSV } = useChartExport(chartRef);
```

### `useTableKeyboardNav(tableRef: RefObject<HTMLTableElement>)`

Enables keyboard navigation for data tables.

### `useLoadingState(initialState?: boolean)`

Manages loading states with automatic timeout handling.

```typescript
const { isLoading, startLoading, stopLoading } = useLoadingState();
```
