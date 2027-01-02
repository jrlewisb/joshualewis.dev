export class ApiError extends Error {
  status: number;
  problems: string[];

  constructor(status: number, problems: string[]) {
    super(`The API returned ${status}`);
    this.status = status;
    this.problems = problems;
  }
}

// Reads ASP.NET's validation errors: { "errors": { "slug": ["Already used."] } }
function readProblems(text: string): string[] {
  try {
    const errors: unknown = JSON.parse(text)?.errors;
    if (typeof errors !== "object" || errors === null) return [];
    return Object.values(errors)
      .flat()
      .filter((problem) => typeof problem === "string");
  } catch {
    return [];
  }
}

type Options = { method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown; signal?: AbortSignal };

const TIMEOUT_MS = 10000;
export async function request(url: string, { method = "GET", body, signal }: Options = {}): Promise<unknown> {
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const response = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  const text = await response.text();
  if (!response.ok) throw new ApiError(response.status, readProblems(text));
  return text === "" ? null : JSON.parse(text);
}
