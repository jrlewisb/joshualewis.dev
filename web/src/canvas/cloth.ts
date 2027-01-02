import { fitCanvas } from "./shared";

// From lightest to darkest.
const CHARACTERS = " .':-=+*oxk#%@";
const TONES = ["#a5a5a3", "#5e5e5d", "#111111"];

// Height of the cloth at a point. Waves are bent by other waves, which makes the folds.
function clothHeight(x: number, y: number, t: number): number {
  const a = x + 0.55 * Math.sin(y * 1.7 + t * 0.6) + 0.22 * Math.sin(y * 3.9 - x * 1.3 + t);
  const b = y + 0.45 * Math.sin(a * 1.4 - t * 0.4);
  return Math.sin(a * 2.3 + b * 0.9) + 0.45 * Math.sin(a * 5.1 - b * 2.2 + t * 0.5) + 0.18 * Math.sin(b * 9 + a * 4);
}

// How much light a point catches, 0 to 1, from the slope of the cloth there.
function light(x: number, y: number, t: number): number {
  const h = clothHeight(x, y, t);
  const dx = clothHeight(x + 0.03, y, t) - h;
  const dy = clothHeight(x, y + 0.03, t) - h;
  const facing = (0.62 * dx + 0.25 * dy + 0.055) / Math.sqrt(dx * dx + dy * dy + 0.008);
  return Math.max(0, Math.min(1, facing * 0.72 + 0.12 * h + 0.14));
}

// Draws the cloth in text characters and returns how many were drawn, not counting blanks.
export function drawCloth(canvas: HTMLCanvasElement, time: number): number {
  const { g, width, height } = fitCanvas(canvas);
  const small = width < 600;
  const scale = small ? 190 : 330;
  const t = 4 + time * 0.36;

  g.font = `500 ${small ? 8 : 10}px "JetBrains Mono", Menlo, monospace`;
  g.textBaseline = "top";
  const cellWidth = g.measureText("MMMMMMMMMM").width / 10;
  const cellHeight = small ? 7.5 : 9;
  const columns = Math.ceil(width / cellWidth);
  const rows = Math.ceil(height / cellHeight);

  let drawn = 0;
  for (let row = 0; row < rows; row++) {
    // One string per tone, so a row takes 3 draw calls instead of one per character.
    const lines = TONES.map(() => "");
    for (let column = 0; column < columns; column++) {
      const dark = 1 - light((column * cellWidth) / scale, (row * cellHeight) / scale, t);
      const tone = dark < 0.4 ? 0 : dark < 0.7 ? 1 : 2;
      const step = Math.min(CHARACTERS.length - 1, Math.floor(dark * dark * CHARACTERS.length));
      if (step > 0) drawn++;
      for (let i = 0; i < lines.length; i++) lines[i] += i === tone ? CHARACTERS[step] : " ";
    }
    lines.forEach((line, i) => {
      g.fillStyle = TONES[i];
      g.fillText(line, 0, row * cellHeight);
    });
  }
  return drawn;
}
