'use client';

import React, { useState, useCallback, useRef } from 'react';
import LineChart from './LineChart';
import BarChart from './BarChart';
import ChartControls from './ChartControls';

interface DataPoint {
  name: string;
  value: number;
  previousValue?: number;
}

interface InteractiveChartProps {
  title: string;
  data: DataPoint[];
  color?: string;
  defaultChartType?: 'line' | 'bar';
}

export default function InteractiveChart({
  title,
  data,
  color = '#3B82F6',
  defaultChartType = 'line',
}: InteractiveChartProps) {
  const [chartType, setChartType] = useState<'line' | 'bar'>(defaultChartType);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [visibleRange, setVisibleRange] = useState({ start: 0, end: data.length });
  const chartRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = useCallback(() => {
    if (zoomLevel < 3) {
      const newZoom = zoomLevel + 0.5;
      setZoomLevel(newZoom);
      const dataLength = data.length;
      const visibleCount = Math.max(3, Math.floor(dataLength / newZoom));
      const center = Math.floor((visibleRange.start + visibleRange.end) / 2);
      const newStart = Math.max(0, center - Math.floor(visibleCount / 2));
      const newEnd = Math.min(dataLength, newStart + visibleCount);
      setVisibleRange({ start: newStart, end: newEnd });
    }
  }, [zoomLevel, data.length, visibleRange]);

  const handleZoomOut = useCallback(() => {
    if (zoomLevel > 1) {
      const newZoom = zoomLevel - 0.5;
      setZoomLevel(newZoom);
      const dataLength = data.length;
      const visibleCount = Math.min(dataLength, Math.floor(dataLength / newZoom));
      const center = Math.floor((visibleRange.start + visibleRange.end) / 2);
      const newStart = Math.max(0, center - Math.floor(visibleCount / 2));
      const newEnd = Math.min(dataLength, newStart + visibleCount);
      setVisibleRange({ start: newStart, end: newEnd });
    }
  }, [zoomLevel, data.length, visibleRange]);

  const handleReset = useCallback(() => {
    setZoomLevel(1);
    setVisibleRange({ start: 0, end: data.length });
  }, [data.length]);

  const handleExport = useCallback(() => {
    const exportData = {
      title,
      exportDate: new Date().toISOString(),
      data: data.slice(visibleRange.start, visibleRange.end),
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}-chart-data.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [title, data, visibleRange]);

  const visibleData = data.slice(visibleRange.start, visibleRange.end);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {zoomLevel > 1 && (
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {zoomLevel.toFixed(1)}x zoom
          </span>
        )}
      </div>
      
      <ChartControls
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onReset={handleReset}
        onExport={handleExport}
        chartType={chartType}
        onChartTypeChange={setChartType}
      />
      
      <div ref={chartRef} className="transition-all duration-300">
        {chartType === 'line' ? (
          <LineChart data={visibleData} color={color} />
        ) : (
          <BarChart data={visibleData} color={color} />
        )}
      </div>
      
      {visibleRange.end - visibleRange.start < data.length && (
        <div className="mt-4 flex items-center justify-center">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const shift = Math.floor((visibleRange.end - visibleRange.start) / 2);
                const newStart = Math.max(0, visibleRange.start - shift);
                const newEnd = newStart + (visibleRange.end - visibleRange.start);
                setVisibleRange({ start: newStart, end: newEnd });
              }}
              disabled={visibleRange.start === 0}
              className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-xs text-gray-500">
              Showing {visibleRange.start + 1}-{visibleRange.end} of {data.length}
            </span>
            <button
              onClick={() => {
                const shift = Math.floor((visibleRange.end - visibleRange.start) / 2);
                const newEnd = Math.min(data.length, visibleRange.end + shift);
                const newStart = newEnd - (visibleRange.end - visibleRange.start);
                setVisibleRange({ start: newStart, end: newEnd });
              }}
              disabled={visibleRange.end === data.length}
              className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
