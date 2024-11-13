'use client';

import { ArrowUpIcon, ArrowDownIcon, MinusIcon } from '@heroicons/react/24/solid';
import { Tooltip } from '../ui/Tooltip';
import { formatPercentage, formatCompactNumber } from '@/lib/formatters';

interface StatsCardProps {
  title: string;
  value: string | number;
  change: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  format?: 'number' | 'currency' | 'percentage';
  loading?: boolean;
}

export function StatsCard({
  title,
  value,
  change,
  changeLabel = 'vs last period',
  icon,
  format = 'number',
  loading = false,
}: StatsCardProps) {
  const isPositive = change > 0;
  const isNeutral = change === 0;
  const isNegative = change < 0;

  const formatValue = (val: string | number): string => {
    if (typeof val === 'string') return val;
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
        }).format(val);
      case 'percentage':
        return `${val}%`;
      default:
        return formatCompactNumber(val);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="h-4 bg-gray-200 rounded w-24"></div>
          <div className="h-8 w-8 bg-gray-200 rounded-lg"></div>
        </div>
        <div className="h-8 bg-gray-200 rounded w-32 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-20"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 card-hover group">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">
          {title}
        </h3>
        {icon && (
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 group-hover:bg-indigo-100 transition-colors">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900 tracking-tight">
            {formatValue(value)}
          </p>
          
          <Tooltip content={`${formatPercentage(Math.abs(change))} ${changeLabel}`}>
            <div className="flex items-center mt-2 cursor-help">
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                  isPositive
                    ? 'bg-green-100 text-green-800'
                    : isNegative
                    ? 'bg-red-100 text-red-800'
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {isPositive && <ArrowUpIcon className="w-3 h-3 mr-1" />}
                {isNegative && <ArrowDownIcon className="w-3 h-3 mr-1" />}
                {isNeutral && <MinusIcon className="w-3 h-3 mr-1" />}
                {formatPercentage(Math.abs(change))}
              </span>
              <span className="ml-2 text-xs text-gray-500 hidden sm:inline">
                {changeLabel}
              </span>
            </div>
          </Tooltip>
        </div>

        <div className="hidden sm:block">
          <svg className="w-16 h-12 text-gray-200" viewBox="0 0 64 48">
            <path
              d={isPositive 
                ? "M0 48 L16 36 L32 40 L48 24 L64 16" 
                : isNegative 
                ? "M0 16 L16 24 L32 20 L48 36 L64 48"
                : "M0 24 L64 24"
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={isPositive ? 'text-green-300' : isNegative ? 'text-red-300' : 'text-gray-300'}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
