import styles from "./Chevrons.module.css";

const shape = "h8l10 11l-10 11h-8l10 -11z";

export function Chevrons() {
  return (
    <svg aria-hidden="true" className={styles.chevrons} width="132" height="22" viewBox="0 0 132 22">
      {[0, 19, 38, 57, 76, 95, 114].map((x) => (
        <path key={x} d={`M${x} 0${shape}`} />
      ))}
    </svg>
  );
}
