import { useCallback, useEffect, useState } from "react";

export function useFetch<T>(fetchData: (signal: AbortSignal) => Promise<T>, deps: unknown[] = []) {
  // The caller lists the values that identify the request.
  const request = useCallback(fetchData, deps);
  const [attempt, setAttempt] = useState(0);
  const reload = useCallback(() => setAttempt((value) => value + 1), []);
  const [result, setResult] = useState<{
    request: typeof request;
    attempt: number;
    data: T | null;
    error: string | null;
  }>();

  useEffect(() => {
    const controller = new AbortController();
    request(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ request, attempt, data, error: null });
      },
      (error: unknown) => {
        if (!controller.signal.aborted) {
          setResult({
            request,
            attempt,
            data: null,
            error: error instanceof Error ? error.message : "Could not load this content.",
          });
        }
      }
    );
    return () => controller.abort();
  }, [request, attempt]);

  const current = result?.request === request && result.attempt === attempt ? result : undefined;
  return { data: current?.data ?? null, error: current?.error ?? null, loading: !current, reload };
}
