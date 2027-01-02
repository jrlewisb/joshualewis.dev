import { ACCENT, fitCanvas, hash, INK, PANEL } from "./shared";

// Strength of a signal, 0 to 1, at a point and time. The short side of the canvas runs from -1 to 1.
type Signal = (x: number, y: number, t: number) => number;

// Two sources sending out ripples that add up and cancel.
const interference: Signal = (x, y, t) => {
  const a = Math.hypot(x + 0.75, y);
  const b = Math.hypot(x - 0.75, y);
  return 0.5 + 0.25 * (Math.sin(17 * a - t * 5) + Math.sin(17 * b - t * 5));
};

// Bars of different heights, like a sound level display.
const spectrum: Signal = (x, y, t) => {
  const bar = Math.floor((x + 3) * 8);
  const height =
    0.15 +
    1.45 * Math.pow(hash(bar, 7), 1.5) * (0.6 + 0.4 * Math.cos(x * 1.5)) * (0.72 + 0.28 * Math.sin(t * 7 + bar * 1.9));
  return 0.85 - y < height ? 0.92 : 0.07;
};

// A fast wave whose height follows a slower one.
const carrier: Signal = (x, y, t) => {
  const envelope = 0.16 + 0.72 * Math.abs(Math.sin(x * 2.1 + 0.5 - t * 0.9));
  const height = envelope * Math.abs(Math.sin(x * 21 - t * 5));
  return Math.abs(y) < height ? 1 - (0.45 * Math.abs(y)) / height : 0.07;
};

// Blocks moving along lanes at different speeds.
const packets: Signal = (x, y, t) => {
  const lane = Math.floor(y * 9);
  const speed = 1 + 2 * hash(lane, 1);
  const block = Math.floor((x + 3 + t * 0.28 * speed) * 5 * speed);
  return hash(block, lane) > 0.52 ? 0.95 : 0.1;
};

// A rising tone and the fainter tones above it.
const chirp: Signal = (x, y, t) => {
  const u = ((x + 1.6 + t * 0.35) % 3.4) - 1.6;
  const pitch = -0.85 + 0.42 * Math.pow(Math.max(0, u + 1.5), 1.1) + 0.07 * Math.sin(u * 9);
  let strength = 0.05;
  for (let n = 1; n < 5; n++) {
    const distance = (-y + 0.85 - (pitch + 0.85) * n - 0.1) / 0.055;
    strength += Math.exp(-distance * distance) / Math.sqrt(n);
  }
  return Math.min(1, strength);
};

// One pulse spreading out from the middle.
const pulse: Signal = (x, y, t) => {
  const r = Math.hypot(x * 0.9, y);
  return Math.max(0.04, Math.exp(-r * r * 0.9) * (0.5 + 0.5 * Math.cos(r * 24 - t * 7)));
};

const ARTWORKS = [
  { signal: interference, background: INK, ink: "#f3f3f2" },
  { signal: spectrum, background: PANEL, ink: INK },
  { signal: carrier, background: "#ffffff", ink: INK },
  { signal: packets, background: ACCENT, ink: INK },
  { signal: chirp, background: PANEL, ink: INK },
  { signal: pulse, background: INK, ink: "#f3f3f2" },
];

// Where the picture changes from lines to squares, as a share of its width.
const SEAMS = [0.42, 0.62, 0.36, 0.55];

export function artworkBackground(index: number): string {
  return ARTWORKS[index % ARTWORKS.length].background;
}

// Draws one signal two ways: scan lines, then squares. Returns the number of squares.
export function drawArtwork(canvas: HTMLCanvasElement, index: number, time: number): number {
  const { g, width, height } = fitCanvas(canvas);
  const { signal, ink } = ARTWORKS[index % ARTWORKS.length];
  const seam = width * SEAMS[index % SEAMS.length];
  const scale = height / 2;
  g.fillStyle = ink;

  drawScanLines({ g, signal, time, right: seam, width, height, pitch: 7 });

  let squares = 0;
  for (let y = 5; y < height; y += 10) {
    for (let x = seam + 6; x < width; x += 10) {
      const size = Math.min(1, signal((x - width / 2) / scale, (y - height / 2) / scale, time)) * 9;
      if (size <= 0.8) continue;
      g.fillRect(x - size / 2, y - size / 2, size, size);
      squares++;
    }
  }
  g.fillRect(seam, 0, 1.5, height);
  return squares;
}

export function drawBand(canvas: HTMLCanvasElement): void {
  const { g, width, height } = fitCanvas(canvas);
  g.fillStyle = INK;
  drawScanLines({ g, signal: carrier, time: 0, right: width, width, height, pitch: 8 });
}

type ScanLines = {
  g: CanvasRenderingContext2D;
  signal: Signal;
  time: number;
  right: number;
  width: number;
  height: number;
  pitch: number;
};

// Horizontal lines that get thicker where the signal is stronger.
function drawScanLines({ g, signal, time, right, width, height, pitch }: ScanLines): void {
  const scale = height / 2;
  for (let y = pitch / 2; y < height; y += pitch) {
    for (let x = 0; x < right; x += 2) {
      const strength = Math.min(1, signal((x - width / 2) / scale, (y - height / 2) / scale, time));
      const thickness = strength * (pitch - 1.2);
      if (thickness > 0.6) g.fillRect(x, y - thickness / 2, 2.2, thickness);
    }
  }
}
