import type { ReactNode, Ref } from "react";
import styles from "./Readouts.module.css";

// A row of small label and value pairs. `className` lets a section change how they are laid out.
export function Readouts({ className = "", children }: { className?: string; children: ReactNode }) {
  return <dl className={`${styles.readouts} ${className}`}>{children}</dl>;
}

type ReadoutProps = {
  label: string;
  children: ReactNode;
  // For values written with writeReadout().
  valueRef?: Ref<HTMLElement>;
  // Space to reserve for the value, in characters.
  width?: number;
  // Hides the readout but keeps its space.
  hidden?: boolean;
};

export function Readout({ label, children, valueRef, width = 0, hidden = false }: ReadoutProps) {
  return (
    <div className={styles.readout} style={{ visibility: hidden ? "hidden" : undefined }}>
      <dt>{label}</dt>
      <dd ref={valueRef} style={{ minWidth: `${width}ch` }}>
        {children}
      </dd>
    </div>
  );
}
