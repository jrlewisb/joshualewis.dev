import { ACCENT, hash, INK } from "./shared";

export type Box = { x: number; y: number; width: number; height: number };
export type Tag = { text: string; x: number; y: number; line: string };
export type Square = { x: number; y: number; size: number; color: string };
export type Annotations = { tags: Tag[]; squares: Square[] };

// Anything a tag or square must not touch.
const SOLID = "h1,h2,h3,p,a,dl,ul,ol,pre,span,label,button,input,textarea,canvas,svg,img,table,[data-solid]";
const TAGGED = "h1,h2,h3,section,article,canvas,form,input,textarea,button,nav,dl,p";

const FONT_WIDTH = 6.7;
const TAG_HEIGHT = 13;
const TRIES_PER_TAG = 30;

export function boxWithin(root: HTMLElement, element: Element): Box {
  const origin = root.getBoundingClientRect();
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left - origin.left, y: top - origin.top, width, height };
}

function touches(a: Box, b: Box, gapX: number, gapY = gapX): boolean {
  return (
    a.x < b.x + b.width + gapX &&
    a.x + a.width + gapX > b.x &&
    a.y < b.y + b.height + gapY &&
    a.y + a.height + gapY > b.y
  );
}

// Measures the real page, then finds empty places for element tags and small grid squares.
export function annotate(root: HTMLElement): Annotations {
  const page = { x: 0, y: 0, width: root.clientWidth, height: root.scrollHeight };
  const boxes = (selector: string) =>
    [...root.querySelectorAll(selector)]
      .map((element) => boxWithin(root, element))
      .filter((box) => box.width > 4 && box.height > 4);

  const solid = boxes(SOLID);
  const tags = placeTags(root, page, solid);
  // Tags may sit in the empty parts of a panel, but squares belong to the grid behind it.
  const squares = placeSquares(page, [...solid, ...boxes("[data-panel]"), ...tags.map(({ box }) => box)]);
  return { tags: tags.map(({ tag }) => tag), squares };
}

type PlacedTag = { tag: Tag; box: Box };

function placeTags(root: HTMLElement, page: Box, solid: Box[]): PlacedTag[] {
  const share = page.width < 860 ? 0.35 : 0.62;
  const placed: PlacedTag[] = [];

  const isFree = (box: Box, gap: number) =>
    box.x > 8 &&
    box.y > 8 &&
    box.x + box.width < page.width - 8 &&
    box.y + box.height < page.height - 8 &&
    !solid.some((other) => touches(box, other, gap)) &&
    !placed.some((other) => touches(box, other.box, gap));

  const isCrowded = (box: Box) =>
    placed.some(({ box: other }) => Math.abs(other.y - box.y) < 120 && Math.abs(other.x - box.x) < 420);

  root.querySelectorAll(TAGGED).forEach((element, i) => {
    if (hash(i, 11) > share) return;
    const box = boxWithin(root, element);
    const isClosing = hash(i, 5) > 0.76 && element.matches("section,article,form,nav");
    const text = tagText(element, box, isClosing, hash(i, 6) > 0.5);

    for (let attempt = 0; attempt < TRIES_PER_TAG; attempt++) {
      const spot = trySpot(box, text.length * FONT_WIDTH, isClosing, i, attempt);
      if (!isFree(spot.box, 9) || isCrowded(spot.box) || (spot.lineBox && !isFree(spot.lineBox, 0))) continue;
      placed.push({
        box: spot.box,
        tag: { text, x: Math.round(spot.box.x), y: Math.round(spot.box.y + 10.5), line: spot.line },
      });
      break;
    }
  });
  return placed;
}

function tagText(element: Element, box: Box, isClosing: boolean, showSize: boolean): string {
  const name = element.tagName.toLowerCase();
  if (isClosing) return `</${name}>`;
  const id = element.id ? ` id="${element.id}"` : "";
  const size = showSize ? ` ${Math.round(box.width)} × ${Math.round(box.height)}` : "";
  return `<${name}${id}>${size}`;
}

type Spot = { box: Box; line: string; lineBox?: Box };

// One possible place for a tag at a corner of its element: beside it, above or below it on a line, or with no line.
function trySpot(target: Box, width: number, isClosing: boolean, i: number, attempt: number): Spot {
  const height = TAG_HEIGHT;
  const right = hash(i, attempt + 20) > 0.5;
  const low = isClosing || hash(i, attempt + 50) > 0.6;
  const x = right ? target.x + target.width : target.x;
  const y = low ? target.y + target.height : target.y;
  const length = 12 + 44 * hash(i, attempt + 80);
  const start = `M${x.toFixed(1)} ${y.toFixed(1)}`;

  switch (Math.floor(3 * hash(i, attempt + 90))) {
    case 0: {
      const end = right ? x + length : x - length;
      return {
        box: { x: right ? end + 6 : end - width - 6, y: y - height / 2, width, height },
        line: `${start}H${end.toFixed(1)}`,
        lineBox: { x: right ? x + 3 : end, y: y - 1, width: length - 3, height: 2 },
      };
    }
    case 1: {
      const drop = length * 0.7;
      const end = low ? y + drop : y - drop;
      return {
        box: { x: right ? x - width - 6 : x + 6, y: low ? end - height + 3 : end - 3, width, height },
        line: `${start}V${end.toFixed(1)}`,
        lineBox: { x: x - 1, y: low ? y + 3 : end, width: 2, height: drop - 3 },
      };
    }
    default:
      return { box: { x: right ? x - width : x, y: low ? y + 12 : y - 12 - height, width, height }, line: "" };
  }
}

// A few filled squares, all on corners of the background grid. The grid itself is CSS, in Backdrop.module.css.
function placeSquares(page: Box, solid: Box[]): Square[] {
  const cell = page.width < 860 ? 44 : 60;
  const squares: Square[] = [];
  for (let y = cell / 2, row = 0; y < page.height; y += cell, row++) {
    for (let x = cell / 2, column = 0; x < page.width; x += cell, column++) {
      if (hash(column, row + 3) > 0.045) continue;
      const size = 5 + 5 * Math.floor(3 * hash(column, row + 9));
      const box = { x, y, width: size, height: size };
      if (x + size > page.width || y + size > page.height || solid.some((other) => touches(box, other, 26, 14)))
        continue;
      const color = hash(column, row + 5) > 0.8 ? ACCENT : hash(column, row + 6) > 0.6 ? "#a9a9a7" : INK;
      squares.push({ x, y, size, color });
    }
  }
  return squares;
}
