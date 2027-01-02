import type { Project } from "./api/contract";

export const REDACTED = "[REDACTED]"; // the project isn't public
const MISSING = "--"; // still loading, or the API failed

const date = new Intl.DateTimeFormat("en-AU", { dateStyle: "medium" });
const dateTime = new Intl.DateTimeFormat("en-AU", { dateStyle: "medium", timeStyle: "short", hourCycle: "h23" });

/** The text for every stat of a project. `version` is null when there is no release to show. */
export function statText(project: Project) {
  if (!project.isPublic || !project.stats) {
    const text = project.isPublic ? MISSING : REDACTED;
    return { version: text, stars: text, forks: text, updated: text, synced: text };
  }
  const { version, stars, forks, updatedAt, syncedAt } = project.stats;
  return {
    version,
    stars: stars.toLocaleString("en-AU"),
    forks: forks.toLocaleString("en-AU"),
    updated: date.format(new Date(updatedAt)),
    synced: dateTime.format(new Date(syncedAt)),
  };
}
