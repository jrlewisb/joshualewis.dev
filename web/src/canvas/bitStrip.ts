import { ACCENT, fitCanvas, hash, INK } from "./shared";

const CELL = 14;

// Rows of bits sliding past at different speeds. Large squares are 1, small ones are 0.
// The first `accentBits` bits are orange each time they come round.
export function drawBitStrip(canvas: HTMLCanvasElement, bits: string, accentBits: number, time: number): void {
  const { g, width, height } = fitCanvas(canvas);
  for (let row = 0; row * CELL < height; row++) {
    const shift = time * (1.1 + 2.2 * hash(row, 3)) + row * 37;
    const firstBit = Math.floor(shift);
    const y = row * CELL + CELL / 2;

    for (let column = 0; (column - 1) * CELL < width + CELL; column++) {
      const x = (column - (shift - firstBit)) * CELL;
      const bit = (firstBit + column) % bits.length;
      const on = bits[bit] === "1";
      const swell = 0.5 + 0.5 * Math.sin((x / width) * 9 + row * 0.35 - time * 0.7);
      const size = Math.max(0.1, swell * (on ? 1 : 0.4)) * (CELL - 1);
      g.fillStyle = on && bit < accentBits ? ACCENT : INK;
      g.fillRect(x - size / 2, y - size / 2, size, size);
    }
  }
}
