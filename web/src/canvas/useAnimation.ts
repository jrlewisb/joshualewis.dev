import type { RefObject } from 'react'

export type Draw = (canvas: HTMLCanvasElement, time: number) => void

// TODO: placeholder that draws nothing, so the canvases stay blank. Write this in the animation step.
export function useAnimation(_canvasRef: RefObject<HTMLCanvasElement | null>, _draw: Draw, _running = true) {}
