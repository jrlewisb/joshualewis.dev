import { openSource } from "@content/open-source";
import { Barcode } from "./Barcode";
import styles from "./OpenSource.module.css";

export function OpenSource() {
  return (
    <section id="open-source" className={styles.openSource}>
      <h2>Open source</h2>
      <ul className={styles.list}>
        {openSource.map((repo) => (
          <li key={repo.name}>
            <a href={repo.url} className={styles.repo}>
              <span className={styles.name}>{repo.name}</span>
              <span>{repo.description}</span>
              <Barcode text={repo.name} height={34} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
