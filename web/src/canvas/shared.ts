// The same colours as --ink, --accent and --panel in tokens.css. Canvas code can't use CSS variables directly.
export const INK = "#151515";
export const ACCENT = "#eb6f2d";
export const PANEL = "#dededc";

// Matches the drawing buffer to the canvas's size on screen, sharp up to 2x displays, and clears it.
export function fitCanvas(canvas: HTMLCanvasElement) {
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas is not available");

  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const density = Math.min(2, window.devicePixelRatio);
  const bufferWidth = Math.round(width * density);
  const bufferHeight = Math.round(height * density);
  // Setting a canvas's size reallocates it, so only do that when it changed.
  if (canvas.width !== bufferWidth) canvas.width = bufferWidth;
  if (canvas.height !== bufferHeight) canvas.height = bufferHeight;

  g.setTransform(density, 0, 0, density, 0, 0);
  g.clearRect(0, 0, width, height);
  return { g, width, height };
}

// A repeatable "random" number from 0 to 1 for a pair of numbers.
export function hash(a: number, b: number): number {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
