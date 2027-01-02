import saved from "@content/projects.json";
import { parseProjects } from "@/api/contract";

export const savedProjects = parseProjects(saved);
