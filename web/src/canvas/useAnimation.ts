import { useEffect, useRef, type RefObject } from 'react'

export type Draw = (canvas: HTMLCanvasElement, time: number) => void

const FRAMES_PER_SECOND = 16;
const FRAME_SECONDS = 1 / FRAMES_PER_SECOND;

export function useAnimation(canvasRef: RefObject<HTMLCanvasElement | null>, draw: Draw, running = true) {
    const time = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        let request = 0;
        let lastDraw = 0;
        const redraw = () => draw(canvas, time.current);

        const tick = (now: number) => {
            request = requestAnimationFrame(tick);
            const elapsedSeconds = (now - lastDraw) / 1000;
            if (elapsedSeconds < FRAME_SECONDS) return; 
            time.current += Math.min(elapsedSeconds, FRAME_SECONDS * 2);
            lastDraw = now;
            redraw();
        }

        redraw();
        if (running) request = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(request);
        
    }, [canvasRef, draw, running]);
}


