'use client';
import useSWR from 'swr';

export default function useFetchWithError(key, fetcher, options = {}) {
  const { data, error, ...rest } = useSWR(key, fetcher, {
    ...options,
    onError: (err, key, config) => {
      if (err.status === 404) {
        console.log('Не найдено:', key);
      } else if (err.status === 500) {
        console.log('Ошибка сервера:', key);
      }
      options.onError?.(err, key, config);
    }
  });

  return {
    data,
    error,
    isNotFound: error?.status === 404,
    isServerError: error?.status === 500,
    ...rest
  };
}