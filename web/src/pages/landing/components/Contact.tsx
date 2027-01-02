import { useRef } from "react";
import { drawBand } from "@/canvas/signals";
import { useAnimation } from "@/canvas/useAnimation";
import { site } from "@/site";
import styles from "./Contact.module.css";
import { ContactForm } from "./ContactForm";
import { Folder } from "@/components/common/Folder";

export function Contact() {
  const bandRef = useRef<HTMLCanvasElement>(null);
  useAnimation(bandRef, drawBand, false);

  return (
    <section id="contact" className={styles.contact}>
      <Folder title="Contact me" tab="left" color="orange">
        <canvas ref={bandRef} aria-hidden="true" className={styles.band} />
        <div className={styles.columns}>
          <div>
            <a href={`mailto:${site.email}`} className={styles.email}>
              {site.email}
            </a>
            <p className={styles.links}>
              <a href={site.github}>GitHub</a>
              <a href={site.linkedin}>LinkedIn</a>
              <span>{site.name}, 2027</span>
            </p>
          </div>
          <ContactForm />
        </div>
      </Folder>
    </section>
  );
}
