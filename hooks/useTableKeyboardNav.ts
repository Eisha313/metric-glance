import { useCallback, useRef, useState, useEffect, KeyboardEvent } from 'react';

interface UseTableKeyboardNavOptions {
  rowCount: number;
  columnCount: number;
  onRowSelect?: (rowIndex: number) => void;
  onRowActivate?: (rowIndex: number) => void;
}

interface CellPosition {
  row: number;
  col: number;
}

export function useTableKeyboardNav({
  rowCount,
  columnCount,
  onRowSelect,
  onRowActivate,
}: UseTableKeyboardNavOptions) {
  const [focusedCell, setFocusedCell] = useState<CellPosition | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
  const tableRef = useRef<HTMLTableElement>(null);

  const moveFocus = useCallback(
    (direction: 'up' | 'down' | 'left' | 'right') => {
      if (!focusedCell) {
        setFocusedCell({ row: 0, col: 0 });
        return;
      }

      let newRow = focusedCell.row;
      let newCol = focusedCell.col;

      switch (direction) {
        case 'up':
          newRow = Math.max(0, focusedCell.row - 1);
          break;
        case 'down':
          newRow = Math.min(rowCount - 1, focusedCell.row + 1);
          break;
        case 'left':
          newCol = Math.max(0, focusedCell.col - 1);
          break;
        case 'right':
          newCol = Math.min(columnCount - 1, focusedCell.col + 1);
          break;
      }

      setFocusedCell({ row: newRow, col: newCol });
    },
    [focusedCell, rowCount, columnCount]
  );

  const toggleRowSelection = useCallback(
    (rowIndex: number) => {
      setSelectedRows((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(rowIndex)) {
          newSet.delete(rowIndex);
        } else {
          newSet.add(rowIndex);
        }
        return newSet;
      });
      onRowSelect?.(rowIndex);
    },
    [onRowSelect]
  );

  const selectAllRows = useCallback(() => {
    const allRows = new Set(Array.from({ length: rowCount }, (_, i) => i));
    setSelectedRows(allRows);
  }, [rowCount]);

  const clearSelection = useCallback(() => {
    setSelectedRows(new Set());
  }, []);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLTableElement>) => {
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          moveFocus('up');
          break;
        case 'ArrowDown':
          event.preventDefault();
          moveFocus('down');
          break;
        case 'ArrowLeft':
          event.preventDefault();
          moveFocus('left');
          break;
        case 'ArrowRight':
          event.preventDefault();
          moveFocus('right');
          break;
        case ' ':
          event.preventDefault();
          if (focusedCell) {
            toggleRowSelection(focusedCell.row);
          }
          break;
        case 'Enter':
          event.preventDefault();
          if (focusedCell) {
            onRowActivate?.(focusedCell.row);
          }
          break;
        case 'Home':
          event.preventDefault();
          if (event.ctrlKey) {
            setFocusedCell({ row: 0, col: 0 });
          } else {
            setFocusedCell((prev) => (prev ? { ...prev, col: 0 } : { row: 0, col: 0 }));
          }
          break;
        case 'End':
          event.preventDefault();
          if (event.ctrlKey) {
            setFocusedCell({ row: rowCount - 1, col: columnCount - 1 });
          } else {
            setFocusedCell((prev) =>
              prev ? { ...prev, col: columnCount - 1 } : { row: 0, col: columnCount - 1 }
            );
          }
          break;
        case 'a':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            selectAllRows();
          }
          break;
        case 'Escape':
          event.preventDefault();
          clearSelection();
          setFocusedCell(null);
          break;
      }
    },
    [moveFocus, focusedCell, toggleRowSelection, onRowActivate, rowCount, columnCount, selectAllRows, clearSelection]
  );

  useEffect(() => {
    if (focusedCell && tableRef.current) {
      const cell = tableRef.current.querySelector(
        `[data-row="${focusedCell.row}"][data-col="${focusedCell.col}"]`
      ) as HTMLElement;
      cell?.focus();
    }
  }, [focusedCell]);

  const getCellProps = useCallback(
    (rowIndex: number, colIndex: number) => ({
      'data-row': rowIndex,
      'data-col': colIndex,
      tabIndex: focusedCell?.row === rowIndex && focusedCell?.col === colIndex ? 0 : -1,
      'aria-selected': selectedRows.has(rowIndex),
      role: 'gridcell',
    }),
    [focusedCell, selectedRows]
  );

  const getRowProps = useCallback(
    (rowIndex: number) => ({
      'aria-selected': selectedRows.has(rowIndex),
      'aria-rowindex': rowIndex + 1,
      role: 'row',
      className: selectedRows.has(rowIndex) ? 'bg-blue-50 dark:bg-blue-900/20' : '',
    }),
    [selectedRows]
  );

  return {
    tableRef,
    focusedCell,
    selectedRows,
    handleKeyDown,
    getCellProps,
    getRowProps,
    toggleRowSelection,
    selectAllRows,
    clearSelection,
  };
}
