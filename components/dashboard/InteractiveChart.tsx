'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { LineChart } from './LineChart';
import { BarChart } from './BarChart';
import { ChartControls } from './ChartControls';
import { useChartExport } from '@/hooks/useChartExport';
import { processChartData, calculateMovingAverage, type DataPoint } from '@/lib/chartUtils';

interface InteractiveChartProps {
  title: string;
  data: Record<string, DataPoint[]>;
  defaultChartType?: 'line' | 'bar';
  showMovingAverage?: boolean;
  movingAverageWindow?: number;
}

export function InteractiveChart({
  title,
  data,
  defaultChartType = 'line',
  showMovingAverage = false,
  movingAverageWindow = 7,
}: InteractiveChartProps) {
  const [chartType, setChartType] = useState<'line' | 'bar'>(defaultChartType);
  const [enableMovingAverage, setEnableMovingAverage] = useState(showMovingAverage);
  const [selectedDatasets, setSelectedDatasets] = useState<Set<string>>(
    new Set(Object.keys(data))
  );

  const { chartRef, exportToPNG, exportToCSV, isExporting } = useChartExport();

  const processedData = useMemo(() => {
    const filteredData: Record<string, DataPoint[]> = {};
    
    Object.entries(data).forEach(([key, points]) => {
      if (selectedDatasets.has(key)) {
        if (enableMovingAverage) {
          const values = points.map(p => p.value);
          const smoothed = calculateMovingAverage(values, movingAverageWindow);
          filteredData[key] = points.map((point, i) => ({
            ...point,
            value: smoothed[i],
          }));
        } else {
          filteredData[key] = points;
        }
      }
    });

    return processChartData(filteredData);
  }, [data, selectedDatasets, enableMovingAverage, movingAverageWindow]);

  const toggleDataset = useCallback((datasetKey: string) => {
    setSelectedDatasets(prev => {
      const newSet = new Set(prev);
      if (newSet.has(datasetKey)) {
        if (newSet.size > 1) {
          newSet.delete(datasetKey);
        }
      } else {
        newSet.add(datasetKey);
      }
      return newSet;
    });
  }, []);

  const handleExportPNG = useCallback(() => {
    exportToPNG(`${title.toLowerCase().replace(/\s+/g, '-')}-chart`);
  }, [exportToPNG, title]);

  const handleExportCSV = useCallback(() => {
    const csvData = Object.entries(data).flatMap(([label, points]) =>
      points.map(point => ({
        dataset: label,
        date: point.date,
        value: point.value,
      }))
    );
    exportToCSV(csvData, `${title.toLowerCase().replace(/\s+/g, '-')}-data`);
  }, [exportToCSV, data, title]);

  const datasetKeys = Object.keys(data);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <ChartControls
          chartType={chartType}
          onChartTypeChange={setChartType}
          onExportPNG={handleExportPNG}
          onExportCSV={handleExportCSV}
          isExporting={isExporting}
        />
      </div>

      {datasetKeys.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {datasetKeys.map((key, index) => (
            <button
              key={key}
              onClick={() => toggleDataset(key)}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                selectedDatasets.has(key)
                  ? 'bg-blue-100 text-blue-700 border border-blue-300'
                  : 'bg-gray-100 text-gray-500 border border-gray-200'
              }`}
              aria-pressed={selectedDatasets.has(key)}
            >
              {key}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 mb-4">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={enableMovingAverage}
            onChange={(e) => setEnableMovingAverage(e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          Show {movingAverageWindow}-day moving average
        </label>
      </div>

      <div ref={chartRef} className="h-80">
        {chartType === 'line' ? (
          <LineChart
            labels={processedData.labels}
            datasets={processedData.datasets}
          />
        ) : (
          <BarChart
            labels={processedData.labels}
            datasets={processedData.datasets}
          />
        )}
      </div>

      {processedData.datasets.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-4 justify-center">
          {processedData.datasets.map((dataset) => (
            <div key={dataset.label} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: dataset.color }}
              />
              <span className="text-sm text-gray-600">{dataset.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}