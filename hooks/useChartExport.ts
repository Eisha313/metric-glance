import { useCallback } from 'react';

interface ExportOptions {
  format: 'json' | 'csv';
  filename: string;
}

export function useChartExport<T extends Record<string, unknown>>() {
  const exportToJSON = useCallback((data: T[], filename: string) => {
    const exportData = {
      exportDate: new Date().toISOString(),
      recordCount: data.length,
      data,
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `${filename}.json`);
  }, []);

  const exportToCSV = useCallback((data: T[], filename: string) => {
    if (data.length === 0) return;
    
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header];
          if (typeof value === 'string' && value.includes(',')) {
            return `"${value}"`;
          }
          return String(value ?? '');
        }).join(',')
      ),
    ];
    
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    downloadBlob(blob, `${filename}.csv`);
  }, []);

  const exportChart = useCallback((data: T[], options: ExportOptions) => {
    if (options.format === 'json') {
      exportToJSON(data, options.filename);
    } else {
      exportToCSV(data, options.filename);
    }
  }, [exportToJSON, exportToCSV]);

  return { exportToJSON, exportToCSV, exportChart };
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
