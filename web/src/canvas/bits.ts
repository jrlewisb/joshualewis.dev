// UTF-8, so curly quotes and accents still become whole 8-bit bytes.
export function toBits(text: string): string {
  return Array.from(new TextEncoder().encode(text), (byte) => byte.toString(2).padStart(8, "0")).join("");
}

export const BAR_PITCH = 4;

// An SVG path with one bar per bit: a wide bar for 1, a thin bar for 0.
export function barcodePath(bits: string, height: number): string {
  return Array.from(bits, (bit, i) => {
    const x = i * BAR_PITCH;
    return bit === "1" ? `M${x} 0h4v${height}h-4z` : `M${x + 1} 0h1v${height}h-1z`;
  }).join("");
}
