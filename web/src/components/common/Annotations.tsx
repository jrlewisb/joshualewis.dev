import type { RefObject } from "react";
import { useEffect, useRef, useState } from "react";
import { annotate, boxWithin, type Annotations as Drawings } from "@/canvas/annotations";
import styles from "./Annotations.module.css";

const SETTLE_MS = 260;
const TURN_MS = 6500;
const TURNS = 3;
const INSPECTED = "h1,h2,h3,p,a,dl,canvas,input,textarea,button";

//Annotations are the name for the effect wherein a page's elements, and outlines appear under the cursor for visual flair

export function Annotations({ contentRef }: { contentRef: RefObject<HTMLElement | null> }) {
  const [drawings, setDrawings] = useState<Drawings>({ tags: [], squares: [] });
  const [turn, setTurn] = useState(0);
  const cornersRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    let timer = 0;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => setDrawings(annotate(content)), SETTLE_MS);
    });
    observer.observe(content);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [contentRef]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = setInterval(() => {
      if (!document.hidden && !reducedMotion.matches) setTurn((current) => (current + 1) % TURNS);
    }, TURN_MS);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    const corners = cornersRef.current;
    if (!content || !corners) return;
    let current: Element | null = null;

    const inspect = (e: PointerEvent) => {
      const found = e.target instanceof Element ? e.target.closest(INSPECTED) : null;
      if (found === current) return;
      current = found;
      if (found) corners.setAttribute("d", cornersPath(content, found));
      corners.style.opacity = found ? "1" : "0";
    };

    const hide = () => {
      current = null;
      corners.style.opacity = "0";
    };
    //investigate if it's more efficient to just put a single event listener on the window rather than every single component
    content.addEventListener("pointermove", inspect);
    content.addEventListener("pointerleave", hide);
    window.addEventListener("resize", hide);
    return () => {
      content.removeEventListener("pointermove", inspect);
      content.removeEventListener("pointerleave", hide);
      window.removeEventListener("resize", hide);
    };
  }, [contentRef]);

  return (
    <svg aria-hidden="true" className={styles.annotations}>
      {drawings.squares.map(({ x, y, size, color }) => (
        <rect key={`${x} ${y}`} x={x} y={y} width={size} height={size} fill={color} />
      ))}
      {drawings.tags.map((tag, i) => (
        <g key={i} className={styles.tag} opacity={i % TURNS === turn ? 1 : 0}>
          <path d={tag.line} />
          <text x={tag.x} y={tag.y}>
            {tag.text}
          </text>
        </g>
      ))}
      <path ref={cornersRef} className={styles.corners} />
    </svg>
  );
}

function cornersPath(root: HTMLElement, element: Element): string {
  const gap = 5;
  const arm = 11;
  const box = boxWithin(root, element);
  const left = Math.max(2, box.x - gap);
  const top = box.y - gap;
  const right = Math.min(root.clientWidth - 2, box.x + box.width + gap);
  const bottom = box.y + box.height + gap;
  return `M${left} ${top + arm}V${top}H${left + arm}M${right} ${bottom - arm}V${bottom}H${right - arm}`;
}
