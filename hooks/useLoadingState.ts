'use client';

import { useState, useCallback, useEffect } from 'react';

interface UseLoadingStateOptions {
  initialLoading?: boolean;
  minimumLoadingTime?: number;
}

export function useLoadingState(options: UseLoadingStateOptions = {}) {
  const { initialLoading = false, minimumLoadingTime = 300 } = options;
  const [isLoading, setIsLoading] = useState(initialLoading);
  const [loadingStartTime, setLoadingStartTime] = useState<number | null>(null);

  const startLoading = useCallback(() => {
    setIsLoading(true);
    setLoadingStartTime(Date.now());
  }, []);

  const stopLoading = useCallback(() => {
    if (loadingStartTime) {
      const elapsed = Date.now() - loadingStartTime;
      const remaining = minimumLoadingTime - elapsed;

      if (remaining > 0) {
        setTimeout(() => {
          setIsLoading(false);
          setLoadingStartTime(null);
        }, remaining);
      } else {
        setIsLoading(false);
        setLoadingStartTime(null);
      }
    } else {
      setIsLoading(false);
    }
  }, [loadingStartTime, minimumLoadingTime]);

  const withLoading = useCallback(
    async <T>(asyncFn: () => Promise<T>): Promise<T> => {
      startLoading();
      try {
        const result = await asyncFn();
        return result;
      } finally {
        stopLoading();
      }
    },
    [startLoading, stopLoading]
  );

  return {
    isLoading,
    startLoading,
    stopLoading,
    withLoading,
  };
}

export function useSimulatedLoading(duration: number = 1000) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  return isLoading;
}

export function useDataFetching<T>(
  fetchFn: () => Promise<T>,
  dependencies: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const { isLoading, withLoading } = useLoadingState({ initialLoading: true });

  const refetch = useCallback(async () => {
    setError(null);
    try {
      const result = await withLoading(fetchFn);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An error occurred'));
    }
  }, [fetchFn, withLoading]);

  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return {
    data,
    error,
    isLoading,
    refetch,
  };
}