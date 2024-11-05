'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

export interface DateRange {
  start: Date;
  end: Date;
  label: string;
}

export interface Filters {
  metricType: string;
  status: string;
  searchQuery: string;
}

interface DashboardContextType {
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
  filters: Filters;
  setFilters: (filters: Filters) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [dateRange, setDateRange] = useState<DateRange>({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    end: new Date(),
    label: 'Last 30 days',
  });

  const [filters, setFilters] = useState<Filters>({
    metricType: 'all',
    status: 'all',
    searchQuery: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  return (
    <DashboardContext.Provider
      value={{
        dateRange,
        setDateRange,
        filters,
        setFilters,
        isLoading,
        setIsLoading,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}