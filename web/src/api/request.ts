export class ApiError extends Error {
  status: number;
  problems: string[];

  constructor(status: number, problems: string[]) {
    super(`The API returned ${status}`);
    this.status = status;
    this.problems = problems;
  }
}

type Options = { method?: "GET" | "POST" | "PUT" | "DELETE"; body?: unknown; signal?: AbortSignal };

// TODO: placeholder that always fails. Write this in the API step.
export async function request(_url: string, _options: Options = {}): Promise<unknown> {
  throw new Error("request() is not written yet");
}
