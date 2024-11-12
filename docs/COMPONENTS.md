# Component Usage Guide

This guide documents all reusable components in the Metric Glance dashboard.

## Table of Contents

- [Layout Components](#layout-components)
- [Dashboard Components](#dashboard-components)
- [UI Components](#ui-components)
- [Accessibility](#accessibility)

---

## Layout Components

### Header

```tsx
import { Header } from '@/components/layout/Header';

<Header />
```

The main application header with navigation and user actions.

### Sidebar

```tsx
import { Sidebar } from '@/components/layout/Sidebar';

<Sidebar />
```

Navigation sidebar with collapsible menu items.

---

## Dashboard Components

### StatsCard

Displays a single metric with change indicator.

```tsx
import { StatsCard } from '@/components/dashboard/StatsCard';

<StatsCard
  title="Total Revenue"
  value="$45,231"
  change={12.5}
  changeType="positive"
  icon={<DollarIcon />}
/>
```

#### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `title` | `string` | Yes | Card title |
| `value` | `string \| number` | Yes | Primary value to display |
| `change` | `number` | Yes | Percentage change |
| `changeType` | `'positive' \| 'negative' \| 'neutral'` | Yes | Change direction |
| `icon` | `ReactNode` | No | Optional icon |

### StatsGrid

Grid layout for multiple StatsCards.

```tsx
import { StatsGrid } from '@/components/dashboard/StatsGrid';

<StatsGrid stats={statsData} columns={4} />
```

### LineChart

Interactive line chart for trend visualization.

```tsx
import { LineChart } from '@/components/dashboard/LineChart';

<LineChart
  data={revenueData}
  xKey="date"
  yKey="value"
  color="#3b82f6"
  showGrid={true}
/>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `MetricData[]` | Required | Chart data |
| `xKey` | `string` | `'label'` | X-axis data key |
| `yKey` | `string` | `'value'` | Y-axis data key |
| `color` | `string` | `'#3b82f6'` | Line color |
| `showGrid` | `boolean` | `true` | Show grid lines |
| `height` | `number` | `300` | Chart height |

### BarChart

Bar chart for comparison visualization.

```tsx
import { BarChart } from '@/components/dashboard/BarChart';

<BarChart
  data={visitorData}
  xKey="date"
  yKey="value"
  barColor="#10b981"
/>
```

### InteractiveChart

Advanced chart component with zoom, pan, and export capabilities.

```tsx
import { InteractiveChart } from '@/components/dashboard/InteractiveChart';

<InteractiveChart
  data={revenueData}
  type="line"
  enableZoom={true}
  enablePan={true}
  enableExport={true}
/>
```

### DataTable

Base data table component.

```tsx
import { DataTable } from '@/components/dashboard/DataTable';

<DataTable
  columns={columns}
  data={data}
  sortable={true}
  paginated={true}
  pageSize={10}
/>
```

### AccessibleDataTable

Enhanced data table with full keyboard navigation and screen reader support.

```tsx
import { AccessibleDataTable } from '@/components/dashboard/AccessibleDataTable';

<AccessibleDataTable
  columns={columns}
  data={data}
  caption="Recent transactions"
  ariaLabel="Transactions table"
/>
```

### TransactionsTable

Pre-configured table for displaying transactions.

```tsx
import { TransactionsTable } from '@/components/dashboard/TransactionsTable';

<TransactionsTable
  transactions={transactions}
  onRowClick={(transaction) => handleClick(transaction)}
/>
```

### DateRangeSelector

Date range picker for filtering data.

```tsx
import { DateRangeSelector } from '@/components/dashboard/DateRangeSelector';

<DateRangeSelector
  value={dateRange}
  onChange={setDateRange}
  presets={['today', '7d', '30d', '90d', 'custom']}
/>
```

### FilterPanel

Filter controls panel.

```tsx
import { FilterPanel } from '@/components/dashboard/FilterPanel';

<FilterPanel
  filters={filters}
  onFilterChange={handleFilterChange}
  onReset={handleReset}
/>
```

### ChartControls

Chart interaction controls (zoom, export, etc.).

```tsx
import { ChartControls } from '@/components/dashboard/ChartControls';

<ChartControls
  onZoomIn={handleZoomIn}
  onZoomOut={handleZoomOut}
  onReset={handleReset}
  onExport={handleExport}
/>
```

---

## UI Components

### Card

Base card component for content containers.

```tsx
import { Card } from '@/components/ui/Card';

<Card>
  <Card.Header>Title</Card.Header>
  <Card.Body>Content</Card.Body>
  <Card.Footer>Actions</Card.Footer>
</Card>
```

### Button

Styled button component.

```tsx
import { Button } from '@/components/ui/Button';

<Button variant="primary" size="md" onClick={handleClick}>
  Click Me
</Button>
```

#### Variants

- `primary` - Blue filled button
- `secondary` - Gray filled button
- `outline` - Border only
- `ghost` - No background
- `danger` - Red for destructive actions

#### Sizes

- `sm` - Small
- `md` - Medium (default)
- `lg` - Large

### Skeleton

Loading placeholder component.

```tsx
import { Skeleton } from '@/components/ui/Skeleton';

<Skeleton width="100%" height={200} />
<Skeleton variant="text" lines={3} />
<Skeleton variant="circle" size={40} />
```

### SkipLink

Accessibility skip navigation link.

```tsx
import { SkipLink } from '@/components/ui/SkipLink';

<SkipLink href="#main-content">Skip to main content</SkipLink>
```

### LoadingOverlay

Full-screen or container loading overlay.

```tsx
import { LoadingOverlay } from '@/components/dashboard/LoadingOverlay';

<LoadingOverlay isLoading={isLoading} message="Loading data..." />
```

---

## Accessibility

All components are built with accessibility in mind:

- **Keyboard Navigation**: Full keyboard support for all interactive elements
- **Screen Readers**: Proper ARIA labels and live regions
- **Focus Management**: Visible focus indicators and logical focus order
- **Color Contrast**: WCAG 2.1 AA compliant color ratios
- **Reduced Motion**: Respects `prefers-reduced-motion` preference

### Using SkipLink

Always include the SkipLink component at the top of your layout:

```tsx
import { SkipLink } from '@/components/ui/SkipLink';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SkipLink href="#main-content">Skip to main content</SkipLink>
        <Header />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
```
