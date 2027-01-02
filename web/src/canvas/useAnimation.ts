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
        let onScreen = false;
        let stopped = false;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        const redraw = () => draw(canvas, time.current);

        const tick = (now: number) => {
            request = requestAnimationFrame(tick);
            const elapsedSeconds = (now - lastDraw) / 1000;
            if (elapsedSeconds < FRAME_SECONDS) return;
            time.current += Math.min(elapsedSeconds, FRAME_SECONDS * 2);
            lastDraw = now;
            redraw();
        };

        const startOrStop = () => {
            cancelAnimationFrame(request);
            if (running && onScreen && !reducedMotion.matches) {
                request = requestAnimationFrame(tick);
            }
        };

        const resizeObserver = new ResizeObserver(redraw);
        resizeObserver.observe(canvas);

        const screenObserver = new IntersectionObserver((entries) => {
            onScreen = entries[entries.length - 1].isIntersecting;
            startOrStop();
        });
        screenObserver.observe(canvas);

        reducedMotion.addEventListener('change', startOrStop);

        void document.fonts.ready.then(() => {
            if (!stopped) redraw();
        });

        return () => {
            stopped = true;
            cancelAnimationFrame(request);
            resizeObserver.disconnect();
            screenObserver.disconnect();
            reducedMotion.removeEventListener('change', startOrStop);
        };
        
    }, [canvasRef, draw, running]);
}


