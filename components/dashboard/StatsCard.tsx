'use client';

import { cn } from '@/lib/utils';
import { ArrowUpIcon, ArrowDownIcon, MinusIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  format?: 'number' | 'currency' | 'percentage';
}

export function StatsCard({
  title,
  value,
  change,
  changeLabel = 'vs last period',
  icon,
  format = 'number',
}: StatsCardProps) {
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
        return `${val.toFixed(1)}%`;
      case 'number':
      default:
        return new Intl.NumberFormat('en-US').format(val);
    }
  };

  const getChangeIndicator = () => {
    if (change === undefined || change === null) return null;
    
    // Handle edge case where change is exactly 0
    if (change === 0) {
      return {
        icon: <MinusIcon className="w-4 h-4" />,
        color: 'text-gray-500',
        bgColor: 'bg-gray-100',
      };
    }
    
    // Handle NaN or Infinity cases
    if (!isFinite(change)) {
      return {
        icon: <MinusIcon className="w-4 h-4" />,
        color: 'text-gray-500',
        bgColor: 'bg-gray-100',
      };
    }

    if (change > 0) {
      return {
        icon: <ArrowUpIcon className="w-4 h-4" />,
        color: 'text-green-600',
        bgColor: 'bg-green-100',
      };
    }

    return {
      icon: <ArrowDownIcon className="w-4 h-4" />,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    };
  };

  const formatChangeValue = (val: number): string => {
    if (!isFinite(val)) return 'N/A';
    const absVal = Math.abs(val);
    const sign = val > 0 ? '+' : val < 0 ? '-' : '';
    return `${sign}${absVal.toFixed(1)}%`;
  };

  const changeIndicator = getChangeIndicator();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        {icon && (
          <div className="p-2 bg-gray-100 rounded-lg">
            {icon}
          </div>
        )}
      </div>
      
      <div className="mt-4">
        <span className="text-3xl font-bold text-gray-900">
          {formatValue(value)}
        </span>
      </div>

      {changeIndicator && change !== undefined && (
        <div className="mt-4 flex items-center gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
              changeIndicator.bgColor,
              changeIndicator.color
            )}
          >
            {changeIndicator.icon}
            {formatChangeValue(change)}
          </span>
          <span className="text-xs text-gray-500">{changeLabel}</span>
        </div>
      )}
    </div>
  );
}
