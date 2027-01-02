import { useCallback, useRef } from "react";
import { artworkBackground, drawArtwork } from "@/canvas/signals";
import { useAnimation } from "@/canvas/useAnimation";
import styles from "./Artwork.module.css";

type ArtworkProps = {
  index: number;
  playing: boolean;
  // Must keep the same identity between renders. Called after every drawing.
  onDraw?: (squares: number) => void;
};

export function Artwork({ index, playing, onDraw }: ArtworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(
    (canvas: HTMLCanvasElement, time: number) => {
      const squares = drawArtwork(canvas, index, time);
      onDraw?.(squares);
    },
    [index, onDraw],
  );
  useAnimation(canvasRef, draw, playing);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={styles.artwork}
      style={{ background: artworkBackground(index) }}
    />
  );
}
