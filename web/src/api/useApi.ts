type Result<T> = { data?: T; error?: unknown };

// TODO: placeholder that never loads anything. Write this in the API step.
export function useApi<T>(_url: string, _parse: (json: unknown) => T): Result<T> & { reload: () => void } {
  return { reload: () => {} };
}
