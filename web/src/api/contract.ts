/*
 * What the site expects from the API. docs/api.md describes the same contract in full.
 * PROVISIONAL until the API exists: if the contract changes, change it here and there.
 */

export const urls = {
  projects: "/api/projects",
  messages: "/api/messages",
  clientErrors: "/api/client-errors",
  adminSession: "/api/admin/session",
  adminProjects: "/api/admin/projects",
  adminMessages: "/api/admin/messages",
};

export type Stats = {
  version: string | null; // null when there is no release
  stars: number;
  forks: number;
  updatedAt: string; // ISO 8601, like every date here
  syncedAt: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  bodyHtml: string;
} & ({ isPublic: true; repo: string; stats: Stats | null } | { isPublic: false });

export type NewMessage = { email: string; message: string };
export const MAX_EMAIL = 254;
export const MAX_MESSAGE = 4000;

export type ProjectInput = {
  slug: string;
  title: string;
  summary: string;
  body: string; // Markdown
  isPublic: boolean;
  repo: string | null;
  order: number;
};
export type AdminProject = ProjectInput & { id: number };

export type Message = NewMessage & { id: number; receivedAt: string };

// Skips bad entries, so one broken project doesn't blank the others.
export const parseProjects = (json: unknown) => list(json).filter(isProject);
export const parseAdminProjects = (json: unknown) => list(json).filter(isAdminProject);
export const parseMessages = (json: unknown) => list(json).filter(isMessage);

// Proof that a message was saved. A badly set up proxy can answer 200 without the API ever seeing it.
export const isSavedMessage = (json: unknown) => isObject(json) && Number.isFinite(json.id);

function list(json: unknown): unknown[] {
  if (!Array.isArray(json)) throw new Error("Expected a list");
  return json;
}

function isProject(value: unknown): value is Project {
  if (!isObject(value) || !hasText(value, ["slug", "title", "summary", "bodyHtml"])) return false;
  if (!/^[a-z0-9-]+$/.test(String(value.slug))) return false;
  if (value.isPublic === false) return true;
  return value.isPublic === true && isHttps(value.repo) && (value.stats === null || isStats(value.stats));
}

function isStats(value: unknown): value is Stats {
  return (
    isObject(value) &&
    (value.version === null || typeof value.version === "string") &&
    Number.isFinite(value.stars) &&
    Number.isFinite(value.forks) &&
    isDate(value.updatedAt) &&
    isDate(value.syncedAt)
  );
}

function isAdminProject(value: unknown): value is AdminProject {
  return (
    isObject(value) &&
    hasText(value, ["slug", "title", "summary", "body"]) &&
    typeof value.isPublic === "boolean" &&
    (value.repo === null || typeof value.repo === "string") &&
    Number.isFinite(value.order) &&
    Number.isFinite(value.id)
  );
}

function isMessage(value: unknown): value is Message {
  return (
    isObject(value) && hasText(value, ["email", "message"]) && isDate(value.receivedAt) && Number.isFinite(value.id)
  );
}

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const hasText = (value: Record<string, unknown>, keys: string[]) => keys.every((key) => typeof value[key] === "string");
const isDate = (value: unknown) => typeof value === "string" && !Number.isNaN(Date.parse(value));
const isHttps = (value: unknown) => typeof value === "string" && URL.parse(value)?.protocol === "https:";
