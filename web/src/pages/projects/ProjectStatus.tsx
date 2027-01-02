import type { Project } from "@/api/contract";
import { REDACTED, statText } from "@/statText";
import { Folder } from "@/components/common/Folder";
import styles from "./ProjectStatus.module.css";
import { Readout, Readouts } from "@/components/common/Readouts";

export function ProjectStatus({ project }: { project: Project }) {
  const text = statText(project);
  return (
    <Folder title="Status" tab="left" color="grey">
      <Readouts className={styles.status}>
        <Readout label="GitHub">
          {project.isPublic ? <a href={project.repo}>{new URL(project.repo).pathname.slice(1)}</a> : REDACTED}
        </Readout>
        <Readout label="Last updated">{text.updated}</Readout>
        <Readout label="Stars">{text.stars}</Readout>
        <Readout label="Forks">{text.forks}</Readout>
        <Readout label="Last synced">{text.synced}</Readout>
        <Readout label="Version" hidden={text.version === null}>
          {text.version}
        </Readout>
      </Readouts>
    </Folder>
  );
}
