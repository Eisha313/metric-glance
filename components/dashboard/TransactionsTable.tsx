'use client';

import { DataTable, Column } from './DataTable';
import { Transaction, transactionsData } from '@/lib/mockData';
import { cn } from '@/lib/utils';

const statusStyles = {
  completed: 'bg-green-100 text-green-800',
  pending: 'bg-yellow-100 text-yellow-800',
  failed: 'bg-red-100 text-red-800',
};

const columns: Column<Transaction>[] = [
  {
    key: 'id',
    label: 'Transaction ID',
    sortable: true,
  },
  {
    key: 'customer',
    label: 'Customer',
    sortable: true,
    render: (_, row) => (
      <div>
        <div className="font-medium text-gray-900">{row.customer}</div>
        <div className="text-gray-500 text-xs">{row.email}</div>
      </div>
    ),
  },
  {
    key: 'amount',
    label: 'Amount',
    sortable: true,
    render: (value) => (
      <span className="font-semibold">
        ${(value as number).toFixed(2)}
      </span>
    ),
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (value) => (
      <span
        className={cn(
          'px-2.5 py-1 rounded-full text-xs font-medium capitalize',
          statusStyles[value as keyof typeof statusStyles]
        )}
      >
        {value as string}
      </span>
    ),
  },
  {
    key: 'date',
    label: 'Date',
    sortable: true,
    render: (value) => (
      <span className="text-gray-600">
        {new Date(value as string).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </span>
    ),
  },
];

interface TransactionsTableProps {
  className?: string;
}

export function TransactionsTable({ className }: TransactionsTableProps) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          View all
        </button>
      </div>
      <DataTable data={transactionsData} columns={columns} />
    </div>
  );
}
