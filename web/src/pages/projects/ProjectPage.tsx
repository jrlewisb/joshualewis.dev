import type { Project } from "@/api/contract";
import { Artwork } from "@/components/common/Artwork";
import { PageHeading } from "@/components/common/PageHeading";
import { WriteUp } from "@/components/common/WriteUp";
import { Link } from "@/router";
import styles from "./ProjectPage.module.css";
import { ProjectStatus } from "./ProjectStatus";

export function ProjectPage({ project, projects }: { project: Project; projects: Project[] }) {
  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <div className={styles.page}>
      <article>
        <PageHeading title={project.title}>{project.summary}</PageHeading>
        <div className={styles.picture}>
          <Artwork index={index} playing />
        </div>
        <div className={styles.columns}>
          <ProjectStatus project={project} />
          <WriteUp markdown={project.body} />
        </div>
      </article>
      <nav aria-label="More projects" className={styles.more}>
        {previous && (
          <Link to={`/projects/${previous.slug}`}>
            <span>Previous project</span>
            <strong>{previous.title}</strong>
          </Link>
        )}
        {next && (
          <Link to={`/projects/${next.slug}`} className={styles.next}>
            <span>Next project</span>
            <strong>{next.title}</strong>
          </Link>
        )}
      </nav>
    </div>
  );
}
