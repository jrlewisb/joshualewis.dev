import { useState } from "react";
import { urls, type AdminProject } from "@/api/contract";
import styles from "./AdminList.module.css";
import { DeleteButton } from "../DeleteButton";
import { ProjectEditor } from "../ProjectEditor";

export function ProjectList({ projects, onChange }: { projects: AdminProject[]; onChange: () => void }) {
  const [editing, setEditing] = useState<AdminProject | "new" | null>(null);

  if (editing) {
    return (
      <ProjectEditor
        project={editing === "new" ? null : editing}
        nextOrder={Math.max(0, ...projects.map(({ order }) => order)) + 1}
        onCancel={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          onChange();
        }}
      />
    );
  }

  return (
    <section className={styles.section}>
      <h2>Projects</h2>
      <ul className={styles.list}>
        {projects.map((project) => (
          <li key={project.id}>
            <h3>{project.title}</h3>
            <div className={styles.actions}>
              <button type="button" aria-label={`Edit ${project.title}`} onClick={() => setEditing(project)}>
                Edit
              </button>
              <DeleteButton name={project.title} url={`${urls.adminProjects}/${project.id}`} onDeleted={onChange} />
            </div>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setEditing("new")}>
        Add a project
      </button>
    </section>
  );
}
