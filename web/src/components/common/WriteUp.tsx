import Markdown from "react-markdown";
import styles from "./WriteUp.module.css";

// Shows a project's Markdown. Raw HTML in it is never rendered, so don't add rehype-raw.
export function WriteUp({ markdown }: { markdown: string }) {
  return (
    <div className={styles.writeUp}>
      <Markdown>{markdown}</Markdown>
    </div>
  );
}
