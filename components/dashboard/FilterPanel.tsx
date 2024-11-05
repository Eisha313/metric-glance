'use client';

import { useDashboard } from '@/context/DashboardContext';

interface FilterOption {
  value: string;
  label: string;
}

const metricOptions: FilterOption[] = [
  { value: 'all', label: 'All Metrics' },
  { value: 'revenue', label: 'Revenue' },
  { value: 'visitors', label: 'Visitors' },
  { value: 'orders', label: 'Orders' },
  { value: 'conversion', label: 'Conversion Rate' },
];

const statusOptions: FilterOption[] = [
  { value: 'all', label: 'All Status' },
  { value: 'completed', label: 'Completed' },
  { value: 'pending', label: 'Pending' },
  { value: 'cancelled', label: 'Cancelled' },
];

export default function FilterPanel() {
  const { filters, setFilters } = useDashboard();

  const handleMetricChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, metricType: e.target.value });
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ ...filters, status: e.target.value });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, searchQuery: e.target.value });
  };

  const clearFilters = () => {
    setFilters({
      metricType: 'all',
      status: 'all',
      searchQuery: '',
    });
  };

  const hasActiveFilters =
    filters.metricType !== 'all' ||
    filters.status !== 'all' ||
    filters.searchQuery !== '';

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <input
            type="text"
            id="search"
            placeholder="Search transactions..."
            value={filters.searchQuery}
            onChange={handleSearchChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="min-w-[150px]">
          <label htmlFor="metricType" className="block text-sm font-medium text-gray-700 mb-1">
            Metric Type
          </label>
          <select
            id="metricType"
            value={filters.metricType}
            onChange={handleMetricChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            {metricOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[150px]">
          <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            id="status"
            value={filters.status}
            onChange={handleStatusChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {hasActiveFilters && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Active filters:</span>
            {filters.metricType !== 'all' && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                {metricOptions.find((o) => o.value === filters.metricType)?.label}
              </span>
            )}
            {filters.status !== 'all' && (
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                {statusOptions.find((o) => o.value === filters.status)?.label}
              </span>
            )}
            {filters.searchQuery && (
              <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs">
                "{filters.searchQuery}"
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}