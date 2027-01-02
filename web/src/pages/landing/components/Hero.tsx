import { useCallback, useEffect, useRef, type RefObject } from "react";
import { drawCloth } from "@/canvas/cloth";
import { useAnimation } from "@/canvas/useAnimation";
import { site } from "@/site";
import { Chevrons } from "@/components/common/Chevrons";
import styles from "./Hero.module.css";
import { Readout, Readouts } from "@/components/common/Readouts";
import { writeReadout } from "@/components/common/writeReadout";

export function Hero() {
  const [firstName, lastName] = site.name.split(" ");
  const artRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<HTMLElement>(null);
  const charactersRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<HTMLElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<HTMLElement>(null);
  const frames = useRef(0);

  const draw = useCallback((canvas: HTMLCanvasElement, time: number) => {
    writeReadout(charactersRef, drawCloth(canvas, time));
    writeReadout(frameRef, ++frames.current);
  }, []);

  useAnimation(artRef, draw);
  usePointerReadout(pointerRef);
  usePageReadouts(pageRef, elementsRef);

  return (
    <section className={styles.hero}>
      <h1 className={styles.name}>
        {firstName} <br />
        {lastName}
      </h1>
      <canvas ref={artRef} aria-hidden="true" className={styles.art} />
      <div aria-hidden="true" className={styles.side}>
        <Readouts className={styles.readouts}>
          <Readout label="Frame" valueRef={frameRef}>
            --
          </Readout>
          <Readout label="Characters" valueRef={charactersRef}>
            --
          </Readout>
          <Readout label="Pointer" valueRef={pointerRef}>
            none
          </Readout>
          <Readout label="Page" valueRef={pageRef}>
            --
          </Readout>
          <Readout label="Elements" valueRef={elementsRef}>
            --
          </Readout>
        </Readouts>
      </div>
      <div className={styles.tagline}>
        <span>{site.tagline}</span>
        <Chevrons />
      </div>
    </section>
  );
}

// Shows where the pointer is on the page, including after a scroll with the pointer held still.
function usePointerReadout(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    let pointer: { x: number; y: number } | null = null;
    const write = () => {
      const { scrollX, scrollY } = window;
      writeReadout(ref, pointer ? `${Math.round(pointer.x + scrollX)}, ${Math.round(pointer.y + scrollY)}` : "none");
    };
    const move = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      write();
    };
    const leave = () => {
      pointer = null;
      write();
    };
    const page = document.documentElement;
    page.addEventListener("pointermove", move);
    page.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", write, { passive: true });
    return () => {
      page.removeEventListener("pointermove", move);
      page.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", write);
    };
  }, [ref]);
}

// Measures the page again whenever its size changes.
function usePageReadouts(pageRef: RefObject<HTMLElement | null>, elementsRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      const { clientWidth, scrollHeight } = document.documentElement;
      writeReadout(pageRef, `${clientWidth} × ${scrollHeight.toLocaleString("en-AU")}`);
      writeReadout(elementsRef, document.querySelectorAll("header *, main *").length);
    });
    observer.observe(document.body);
    return () => observer.disconnect();
  }, [pageRef, elementsRef]);
}
