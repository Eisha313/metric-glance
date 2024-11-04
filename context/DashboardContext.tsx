'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type DateRange = '7d' | '30d' | '90d' | '1y';

interface DashboardState {
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  selectedMetric: string | null;
  setSelectedMetric: (metric: string | null) => void;
}

const DashboardContext = createContext<DashboardState | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [dateRange, setDateRange] = useState<DateRange>('30d');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const value: DashboardState = {
    dateRange,
    setDateRange,
    isLoading,
    setIsLoading,
    selectedMetric,
    setSelectedMetric,
  };

  return (
    <DashboardContext.Provider value={value}>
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
