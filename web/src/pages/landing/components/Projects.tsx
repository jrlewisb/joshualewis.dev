import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/api/contract";
import { Link } from "@/router";
import { Artwork } from "@/components/common/Artwork";
import { Chevrons } from "@/components/common/Chevrons";
import styles from "./Projects.module.css";
import { ProjectStats } from "@/pages/landing/components/ProjectStats";
import { Readout, Readouts } from "@/components/common/Readouts";
import { writeReadout } from "@/components/common/writeReadout";

export function Projects({ projects }: { projects: Project[] }) {
  const squares = useRef<number[]>([]);
  const totalRef = useRef<HTMLElement>(null);

  const writeTotal = useCallback(() => {
    writeReadout(
      totalRef,
      squares.current.reduce((sum, n) => sum + n, 0),
    );
  }, []);

  const onDraw = useCallback(
    (index: number, count: number) => {
      squares.current[index] = count;
      writeTotal();
    },
    [writeTotal],
  );

  // The API can return fewer projects than the saved copy, so forget rows that have gone.
  useEffect(() => {
    if (squares.current.length <= projects.length) return;
    squares.current.length = projects.length;
    writeTotal();
  }, [projects.length, writeTotal]);

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.heading}>
        <h2>Projects</h2>
        <div className={styles.summary}>
          <Chevrons />
          <Readouts>
            <Readout label="Marks drawn" valueRef={totalRef}>
              --
            </Readout>
          </Readouts>
        </div>
      </div>
      <div>
        {projects.map((project, index) => (
          <ProjectRow key={project.slug} project={project} index={index} onDraw={onDraw} />
        ))}
      </div>
    </section>
  );
}

type ProjectRowProps = {
  project: Project;
  index: number;
  onDraw: (index: number, squares: number) => void;
};

function ProjectRow({ project, index, onDraw }: ProjectRowProps) {
  const [playing, setPlaying] = useState(false);
  const squaresRef = useRef<HTMLElement>(null);

  const onArtworkDraw = useCallback(
    (squares: number) => {
      writeReadout(squaresRef, squares);
      onDraw(index, squares);
    },
    [index, onDraw],
  );

  const page = `/projects/${project.slug}`;
  return (
    <article
      className={styles.row}
      onMouseEnter={() => setPlaying(true)}
      onMouseLeave={() => setPlaying(false)}
      onFocus={() => setPlaying(true)}
      onBlur={() => setPlaying(false)}
    >
      <div className={styles.picture}>
        <Artwork index={index} playing={playing} onDraw={onArtworkDraw} />
      </div>
      <div className={styles.text}>
        <span aria-hidden="true" className={styles.number}>
          {index + 1}
        </span>
        <h3>
          <Link to={page}>{project.title}</Link>
        </h3>
        <p>{project.summary}</p>
        <ProjectStats project={project} squaresRef={squaresRef} />
        <p className={styles.links}>
          <Link to={page} aria-label={`Read more about ${project.title}`}>
            Read more
          </Link>
          {project.isPublic && (
            <a href={project.repo} aria-label={`Source of ${project.title}`}>
              Source
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
