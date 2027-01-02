import { useRef, type ReactNode } from "react";
import { Annotations } from "./Annotations";
import styles from "./Backdrop.module.css";

// The grid behind every page, and the small drawings on top of it.
export function Backdrop({ path, children }: { path: string; children: ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null);
  return (
    <div className={styles.page}>
      <div ref={contentRef}>{children}</div>
      {/* The key starts it afresh on each page, so old tags never sit on a new page. */}
      <Annotations key={path} contentRef={contentRef} />
    </div>
  );
}
