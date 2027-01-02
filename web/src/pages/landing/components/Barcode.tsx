import { BAR_PITCH, barcodePath, toBits } from "@/canvas/bits";
import styles from "./Barcode.module.css";

export function Barcode({ text, height }: { text: string; height: number }) {
  const bits = toBits(text);
  return (
    <svg
      aria-hidden="true"
      className={styles.barcode}
      height={height}
      viewBox={`0 0 ${bits.length * BAR_PITCH} ${height}`}
      preserveAspectRatio="none"
    >
      <path d={barcodePath(bits, height)} />
    </svg>
  );
}
