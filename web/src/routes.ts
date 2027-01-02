import type { Project } from "@/api/contract";

export type Route = { page: "home" } | { page: "admin" } | { page: "project"; project: Project } | { page: "notFound" };

export function matchRoute(path: string, projects: Project[]): Route {
  const cleanPath = path.replace(/\/+$/, "") || "/";
  if (cleanPath === "/") return { page: "home" };
  if (cleanPath === "/admin") return { page: "admin" };

  const project = projects.find(({ slug }) => cleanPath === `/projects/${slug}`);
  return project ? { page: "project", project } : { page: "notFound" };
}
