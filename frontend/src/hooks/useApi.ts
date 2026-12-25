import { useState } from "react";

export function useApi<TArgs extends unknown[], TResult>(
  fn: (...args: TArgs) => Promise<TResult> | TResult,
) {
  const [loading, setLoading] = useState(false);

  const call = async (...args: TArgs): Promise<TResult> => {
    setLoading(true);
    try {
      const res = await fn(...args);
      return res;
    } finally {
      setLoading(false);
    }
  };

  return { call, loading };
}