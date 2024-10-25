'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

interface BarChartData {
  label: string;
  value: number;
  color?: string;
}

interface BarChartProps {
  data: BarChartData[];
  title?: string;
  height?: number;
  showValues?: boolean;
  className?: string;
}

export function BarChart({
  data,
  title,
  height = 300,
  showValues = true,
  className,
}: BarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const maxValue = Math.max(...data.map((d) => d.value));
  const defaultColors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-orange-500',
    'bg-pink-500',
    'bg-cyan-500',
    'bg-yellow-500',
    'bg-red-500',
  ];

  const formatValue = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`;
    }
    return `$${value}`;
  };

  return (
    <div className={cn('bg-white rounded-xl shadow-sm border border-gray-100 p-6', className)}>
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-6">{title}</h3>
      )}
      
      <div className="flex items-end justify-between gap-2" style={{ height }}>
        {data.map((item, index) => {
          const barHeight = (item.value / maxValue) * 100;
          const colorClass = item.color || defaultColors[index % defaultColors.length];
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={item.label}
              className="flex-1 flex flex-col items-center gap-2"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Value label */}
              {showValues && (
                <span
                  className={cn(
                    'text-xs font-medium transition-opacity duration-200',
                    isHovered ? 'text-gray-900' : 'text-gray-500'
                  )}
                >
                  {formatValue(item.value)}
                </span>
              )}
              
              {/* Bar */}
              <div className="w-full flex justify-center" style={{ height: height - 60 }}>
                <div
                  className={cn(
                    'w-full max-w-[40px] rounded-t-md transition-all duration-300 cursor-pointer',
                    colorClass,
                    isHovered ? 'opacity-100 scale-105' : 'opacity-80'
                  )}
                  style={{ height: `${barHeight}%` }}
                />
              </div>
              
              {/* Label */}
              <span
                className={cn(
                  'text-xs text-center transition-colors duration-200 truncate w-full',
                  isHovered ? 'text-gray-900 font-medium' : 'text-gray-500'
                )}
              >
                {item.label}
              </span>
            </div>
          );
        })}n      </div>

      {/* Tooltip */}
      {hoveredIndex !== null && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">{data[hoveredIndex].label}</span>
            <span className="text-sm font-semibold text-gray-900">
              {formatValue(data[hoveredIndex].value)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default BarChart;