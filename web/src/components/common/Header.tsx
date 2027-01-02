import { Link } from "@/router";
import { site } from "@/site";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Link to="/">{site.name}</Link>
      <nav aria-label="Main" className={styles.nav}>
        <Link to="/#about">About me</Link>
        <Link to="/#projects">Projects</Link>
        <Link to="/#open-source">Open source</Link>
        <Link to="/#contact">Contact me</Link>
      </nav>
    </header>
  );
}
