import { useState, type SubmitEvent } from "react";
import { urls, type AdminProject, type ProjectInput } from "@/api/contract";
import { WriteUp } from "@/components/common/WriteUp";
import { ApiError, request } from "@/api/request";
import { Folder } from "@/components/common/Folder";
import styles from "@/components/common/Form.module.css";

type ProjectEditorProps = {
  project: AdminProject | null; // null adds a new one
  nextOrder: number;
  onSaved: () => void;
  onCancel: () => void;
};

export function ProjectEditor({ project, nextOrder, onSaved, onCancel }: ProjectEditorProps) {
  const [problem, setProblem] = useState("");
  const [body, setBody] = useState(project?.body ?? "");

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setProblem("");
    try {
      await request(project ? `${urls.adminProjects}/${project.id}` : urls.adminProjects, {
        method: project ? "PUT" : "POST",
        body: readInput(e.currentTarget),
      });
      onSaved();
    } catch (error) {
      setProblem(describe(error));
    }
  };

  return (
    <>
      <Folder title={project ? "Edit project" : "New project"} tab="left" color="orange">
        <form className={`${styles.form} ${styles.inFolder}`} onSubmit={onSubmit}>
          <label>
            Title
            <input name="title" defaultValue={project?.title} required autoFocus />
          </label>
          <label>
            Slug, the last part of its address
            <input name="slug" defaultValue={project?.slug} pattern="[a-z0-9\-]+" title="a-z, 0-9 and -" required />
          </label>
          <label>
            Summary
            <textarea name="summary" rows={2} defaultValue={project?.summary} required />
          </label>
          <label>
            Write-up, in Markdown
            <textarea name="body" rows={14} value={body} onChange={(e) => setBody(e.target.value)} required />{" "}
          </label>
          <label>
            Repo address, needed if public
            <input
              type="url"
              name="repo"
              pattern="https://.+"
              title="Starts with https://"
              defaultValue={project?.repo ?? ""}
            />
          </label>
          <label>
            Position on the landing page
            <input type="number" name="order" defaultValue={project?.order ?? nextOrder} required />
          </label>
          <label className={styles.check}>
            <input type="checkbox" name="isPublic" defaultChecked={project?.isPublic} />
            Code is public
          </label>
          <div className={styles.buttons}>
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          </div>
          <p role="alert" className={styles.status}>
            {problem}
          </p>
        </form>
      </Folder>
      <h2>Preview</h2>
      <WriteUp markdown={body} />
    </>
  );
}

function readInput(form: HTMLFormElement): ProjectInput {
  const data = new FormData(form);
  const text = (name: string) => String(data.get(name)).trim();
  return {
    title: text("title"),
    slug: text("slug"),
    summary: text("summary"),
    body: text("body"),
    repo: text("repo") || null,
    order: Number(text("order")),
    isPublic: data.has("isPublic"),
  };
}

function describe(error: unknown): string {
  if (!(error instanceof ApiError)) return "Couldn’t confirm that this was saved.";
  if (error.status === 401) return "Not saved. Your login ended: log in again in another tab, then save here.";
  return ["Not saved.", ...error.problems].join(" ");
}
