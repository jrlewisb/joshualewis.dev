import type { RefObject } from "react";

// Changes a readout's text directly, so values that change many times a second don't re-render React.
export function writeReadout(ref: RefObject<HTMLElement | null>, value: number | string) {
  if (ref.current) ref.current.textContent = value.toLocaleString("en-AU");
}
