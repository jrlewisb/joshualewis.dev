import type { ReactNode } from "react";
import { Chevrons } from "./Chevrons";
import styles from "./PageHeading.module.css";

// The large title and opening line of every page except the landing page.
export function PageHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className={styles.heading}>
        <h1>{title}</h1>
        <Chevrons />
      </div>
      <p className={styles.lead}>{children}</p>
    </>
  );
}
