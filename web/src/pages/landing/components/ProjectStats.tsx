import type { Ref } from "react";
import type { Project } from "@/api/contract";
import { statText } from "@/statText";
import styles from "./ProjectStats.module.css";
import { Readout, Readouts } from "@/components/common/Readouts";

type ProjectStatsProps = { project: Project; squaresRef: Ref<HTMLElement> };

// Widths are the longest expected values, so nothing moves when the numbers arrive.
export function ProjectStats({ project, squaresRef }: ProjectStatsProps) {
  const { stars, updated, version } = statText(project);
  return (
    <Readouts className={styles.stats}>
      <Readout label="Stars" width={6}>
        {stars}
      </Readout>
      <Readout label="Updated" width={12}>
        {updated}
      </Readout>
      <Readout label="Squares" width={5} valueRef={squaresRef}>
        --
      </Readout>
      <Readout label="Version" width={14} hidden={version === null}>
        {version}
      </Readout>
    </Readouts>
  );
}
