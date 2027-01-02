import { useCallback, useEffect, useState } from "react";
import { request } from "./request";

type Result<T> = { data?: T; error?: unknown };

export function useApi<T>(url: string, parse: (json: unknown) => T) {
  const [result, setResult] = useState<Result<T>>({});
  const [loads, setLoads] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    request(url, { signal: controller.signal })
      .then((json): Result<T> => ({ data: parse(json) }))
      .catch((error: unknown): Result<T> => ({ error }))
      .then((next) => {
        if (!controller.signal.aborted) setResult(next);
      });
    return () => controller.abort();
  }, [url, parse, loads]);

  const reload = useCallback(() => setLoads((count) => count + 1), []);
  return { ...result, reload };
}
