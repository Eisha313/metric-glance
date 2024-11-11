'use client';

import React, { useState, useMemo } from 'react';
import { useTableKeyboardNav } from '@/hooks/useTableKeyboardNav';
import { cn } from '@/lib/utils';

export interface Column<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
  width?: string;
  ariaLabel?: string;
}

interface AccessibleDataTableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: Column<T>[];
  caption?: string;
  onRowActivate?: (row: T, index: number) => void;
  onSelectionChange?: (selectedRows: T[]) => void;
  emptyMessage?: string;
  className?: string;
}

export function AccessibleDataTable<T extends Record<string, unknown>>({
  data,
  columns,
  caption,
  onRowActivate,
  onSelectionChange,
  emptyMessage = 'No data available',
  className,
}: AccessibleDataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: 'asc' | 'desc';
  }>({ key: null, direction: 'asc' });

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key!];
      const bValue = b[sortConfig.key!];

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const {
    tableRef,
    focusedCell,
    selectedRows,
    handleKeyDown,
    getCellProps,
    getRowProps,
  } = useTableKeyboardNav({
    rowCount: sortedData.length,
    columnCount: columns.length,
    onRowActivate: (rowIndex) => {
      onRowActivate?.(sortedData[rowIndex], rowIndex);
    },
  });

  React.useEffect(() => {
    if (onSelectionChange) {
      const selectedData = Array.from(selectedRows).map((index) => sortedData[index]);
      onSelectionChange(selectedData);
    }
  }, [selectedRows, sortedData, onSelectionChange]);

  const handleSort = (key: keyof T) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const getSortAriaLabel = (column: Column<T>) => {
    if (!column.sortable) return undefined;
    if (sortConfig.key !== column.key) return `Sort by ${column.header}`;
    return `Sorted ${sortConfig.direction === 'asc' ? 'ascending' : 'descending'}, click to sort ${sortConfig.direction === 'asc' ? 'descending' : 'ascending'}`;
  };

  if (sortedData.length === 0) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="text-center py-8 text-gray-500 dark:text-gray-400"
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <div
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {selectedRows.size > 0
          ? `${selectedRows.size} row${selectedRows.size > 1 ? 's' : ''} selected`
          : 'No rows selected'}
      </div>
      <table
        ref={tableRef}
        role="grid"
        aria-rowcount={sortedData.length}
        aria-colcount={columns.length}
        onKeyDown={handleKeyDown}
        className="w-full text-sm text-left text-gray-500 dark:text-gray-400"
      >
        {caption && (
          <caption className="p-4 text-lg font-semibold text-left text-gray-900 dark:text-white">
            {caption}
          </caption>
        )}
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr role="row">
            {columns.map((column, colIndex) => (
              <th
                key={String(column.key)}
                scope="col"
                role="columnheader"
                aria-sort={
                  sortConfig.key === column.key
                    ? sortConfig.direction === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : undefined
                }
                aria-label={column.ariaLabel || getSortAriaLabel(column)}
                className={cn(
                  'px-6 py-3',
                  column.sortable && 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600',
                  column.width
                )}
                onClick={() => column.sortable && handleSort(column.key)}
                tabIndex={column.sortable ? 0 : undefined}
                onKeyDown={(e) => {
                  if (column.sortable && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleSort(column.key);
                  }
                }}
              >
                <div className="flex items-center gap-2">
                  {column.header}
                  {column.sortable && (
                    <span aria-hidden="true" className="text-gray-400">
                      {sortConfig.key === column.key ? (
                        sortConfig.direction === 'asc' ? '↑' : '↓'
                      ) : (
                        '↕'
                      )}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              {...getRowProps(rowIndex)}
              className={cn(
                'bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600',
                selectedRows.has(rowIndex) && 'bg-blue-50 dark:bg-blue-900/20',
                focusedCell?.row === rowIndex && 'ring-2 ring-inset ring-blue-500'
              )}
            >
              {columns.map((column, colIndex) => (
                <td
                  key={String(column.key)}
                  {...getCellProps(rowIndex, colIndex)}
                  className={cn(
                    'px-6 py-4',
                    focusedCell?.row === rowIndex &&
                      focusedCell?.col === colIndex &&
                      'outline outline-2 outline-blue-500 outline-offset-[-2px]'
                  )}
                >
                  {column.render
                    ? column.render(row[column.key], row)
                    : String(row[column.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400" aria-hidden="true">
        Use arrow keys to navigate, Space to select, Enter to activate row, Ctrl+A to select all, Escape to clear
      </div>
    </div>
  );
}
