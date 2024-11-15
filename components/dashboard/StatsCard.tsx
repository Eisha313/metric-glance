'use client';

import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';
import { cn } from '@/lib/utils';
import { transitions, hoverEffects, focusRings } from '@/lib/animations';

interface StatsCardProps {
  title: string;
  value: string | number;
  change: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
  index?: number;
}

export function StatsCard({
  title,
  value,
  change,
  changeLabel = 'vs last period',
  icon,
  trend,
  className,
  index = 0,
}: StatsCardProps) {
  const isPositive = trend === 'up' || (trend === undefined && change >= 0);
  const isNegative = trend === 'down' || (trend === undefined && change < 0);

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-xl bg-white p-6 shadow-sm border border-gray-100',
        transitions.normal,
        hoverEffects.lift,
        focusRings.default,
        'group cursor-default',
        'animate-fadeIn',
        className
      )}
      style={{ animationDelay: `${index * 100}ms` }}
      tabIndex={0}
      role="region"
      aria-label={`${title}: ${value}`}
    >
      {/* Background gradient on hover */}
      <div 
        className={cn(
          'absolute inset-0 opacity-0 group-hover:opacity-100',
          transitions.slow,
          isPositive ? 'bg-gradient-to-br from-green-50/50 to-transparent' : '',
          isNegative ? 'bg-gradient-to-br from-red-50/50 to-transparent' : '',
          !isPositive && !isNegative ? 'bg-gradient-to-br from-gray-50/50 to-transparent' : ''
        )}
      />
      
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className={cn(
            'text-sm font-medium text-gray-500',
            transitions.fast,
            'group-hover:text-gray-700'
          )}>
            {title}
          </p>
          {icon && (
            <div className={cn(
              'rounded-lg bg-gray-50 p-2 text-gray-400',
              transitions.normal,
              'group-hover:bg-blue-50 group-hover:text-blue-500',
              'group-hover:scale-110'
            )}>
              {icon}
            </div>
          )}
        </div>
        
        <p className={cn(
          'mt-2 text-3xl font-bold text-gray-900',
          transitions.fast,
          'group-hover:text-gray-800'
        )}>
          {value}
        </p>
        
        <div className="mt-4 flex items-center gap-2">
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium',
              transitions.fast,
              isPositive && 'bg-green-50 text-green-700 group-hover:bg-green-100',
              isNegative && 'bg-red-50 text-red-700 group-hover:bg-red-100',
              !isPositive && !isNegative && 'bg-gray-50 text-gray-600 group-hover:bg-gray-100'
            )}
          >
            {isPositive && (
              <ArrowUpIcon 
                className={cn(
                  'h-3 w-3',
                  transitions.fast,
                  'group-hover:animate-bounce'
                )} 
                aria-hidden="true" 
              />
            )}
            {isNegative && (
              <ArrowDownIcon 
                className={cn(
                  'h-3 w-3',
                  transitions.fast,
                  'group-hover:animate-bounce'
                )} 
                aria-hidden="true" 
              />
            )}
            <span>{Math.abs(change)}%</span>
          </span>
          <span className="text-xs text-gray-400">{changeLabel}</span>
        </div>
      </div>
    </article>
  );
}

export default StatsCard;