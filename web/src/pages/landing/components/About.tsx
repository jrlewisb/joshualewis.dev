import { about } from "@content/about";
import { site } from "@/site";
import styles from "./About.module.css";
import { Barcode } from "./Barcode";
import { Folder } from "@/components/common/Folder";

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.picture}>
        <div data-solid className={styles.photo}>
          Photo placeholder
        </div>
        <Barcode text={site.name} height={74} />
      </div>
      <Folder title="About me" tab="right" color="grey">
        <div className={styles.body}>
          <p className={styles.lead}>{about.lead}</p>
          <div className={styles.columns}>
            <p>{about.first}</p>
            <p>
              {about.second} <a href={site.resume}>Download resume</a>
            </p>
          </div>
        </div>
      </Folder>
    </section>
  );
}
