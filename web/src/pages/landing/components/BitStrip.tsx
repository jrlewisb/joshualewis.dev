import { useCallback, useRef } from "react";
import { toBits } from "@/canvas/bits";
import { drawBitStrip } from "@/canvas/bitStrip";
import { useAnimation } from "@/canvas/useAnimation";
import styles from "./BitStrip.module.css";
import { Readout, Readouts } from "@/components/common/Readouts";

// `accent` is the start of the text to show in orange.
export function BitStrip({ text, accent }: { text: string; accent: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bits = toBits(text);
  const accentBits = toBits(accent).length;

  const draw = useCallback(
    (canvas: HTMLCanvasElement, time: number) => drawBitStrip(canvas, bits, accentBits, time),
    [bits, accentBits],
  );
  useAnimation(canvasRef, draw);

  return (
    <div className={styles.strip}>
      <Readouts className={styles.readouts}>
        <Readout label="Bits in this strip">{bits.length}</Readout>
        <Readout label="Characters">{text.length}</Readout>
      </Readouts>
      <canvas ref={canvasRef} aria-hidden="true" className={styles.canvas} />
    </div>
  );
}
