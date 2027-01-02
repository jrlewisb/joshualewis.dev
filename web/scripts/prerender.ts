import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

// Runs after both Vite builds. Puts each rendered page into a copy of the built index.html.
type Page = { file: string; head: string; body: string };

const root = join(import.meta.dirname, "..");
const { pages }: { pages: Page[] } = await import(join(root, "build/server/entry-server.js"));
const template = await readFile(join(root, "build/client/index.html"), "utf8");

function fill(html: string, slot: string, content: string): string {
  if (!html.includes(slot)) throw new Error(`index.html has no ${slot}`);
  // A function, because "$" has a special meaning in replacement text.
  return html.replace(slot, () => content);
}

for (const { file, head, body } of pages) {
  const withHead = fill(template, "<title>Joshua Lewis</title>", head);
  const html = fill(withHead, '<div id="root"></div>', `<div id="root">${body}</div>`);
  const path = join(root, "build/client", file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html);
  console.log(`prerendered ${join("build/client", file)}`);
}
