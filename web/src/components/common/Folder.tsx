import type { ReactNode } from "react";
import styles from "./Folder.module.css";

type FolderProps = {
  title: string;
  tab: "left" | "right";
  color: "grey" | "orange";
  children: ReactNode;
};

export function Folder({ title, tab, color, children }: FolderProps) {
  return (
    <div data-panel className={styles.container}>
      <div className={`${styles.folder} ${styles[tab]} ${styles[color]}`}>
        <h2 className={styles.title}>{title}</h2>
        {children}
      </div>
    </div>
  );
}
