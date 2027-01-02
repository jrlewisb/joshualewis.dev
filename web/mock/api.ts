import type { IncomingMessage } from "node:http";
import type { Plugin } from "vite";
import type { AdminProject, Message, Project, ProjectInput } from "../src/api/contract.ts";

/*
 * A stand-in for the API that only exists in the dev server, so it can't reach a build.
 * It keeps everything in memory, and the admin password is "dev". It follows docs/api.md,
 * but has no rate limits, checks less, and only turns Markdown into headings and paragraphs.
 * Load a page with ?mock=slow or ?mock=fail to see those cases.
 */
type Reply = { status: number; json?: unknown; cookie?: string };

const COOKIE = "mock_admin=1";
const DATE = "2026-01-02T03:04:05Z";
const SUMMARY = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.";
const BODY = "## Lorem ipsum\n\nDolor sit amet, consectetur adipiscing elit.";

let nextId = 10;
let projects: AdminProject[] = [
  {
    id: 1,
    slug: "lorem-ipsum",
    title: "Dolor sit amet",
    summary: SUMMARY,
    body: BODY,
    isPublic: true,
    repo: "https://github.com/jrlewisb/placeholder",
    order: 1,
  },
  {
    id: 2,
    slug: "consectetur",
    title: "Consectetur",
    summary: SUMMARY,
    body: BODY,
    isPublic: false,
    repo: null,
    order: 2,
  },
];
let messages: Message[] = [
  { id: 3, email: "name@example.com", message: "Lorem ipsum dolor sit amet.", receivedAt: DATE },
];

const inOrder = () => projects.toSorted((a, b) => a.order - b.order);

function toPublic({ slug, title, summary, body, isPublic, repo }: AdminProject): Project {
  const bodyHtml = body
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .split(/\n{2,}/)
    .map((block) => (block.startsWith("## ") ? `<h2>${block.slice(3)}</h2>` : `<p>${block}</p>`))
    .join("\n");
  const shared = { slug, title, summary, bodyHtml };
  if (!isPublic || repo === null) return { ...shared, isPublic: false };
  const stats = { version: "v0.0.0", stars: 1234, forks: 56, updatedAt: DATE, syncedAt: DATE };
  return { ...shared, isPublic: true, repo, stats };
}

const invalid = (errors: Record<string, string[]>): Reply => ({ status: 400, json: { errors } });

function saveProject(id: number, input: ProjectInput): Reply {
  if (projects.some((other) => other.slug === input.slug && other.id !== id)) {
    return invalid({ slug: ["Another project uses this slug."] });
  }
  if (input.isPublic && !input.repo) return invalid({ repo: ["A public project needs a repo."] });
  const isNew = !projects.some((project) => project.id === id);
  const saved = { ...input, id };
  projects = [...projects.filter((project) => project.id !== id), saved];
  return { status: isNew ? 201 : 200, json: saved };
}

function answer(method: string, path: string, body: unknown, isAdmin: boolean): Reply {
  switch (`${method} ${path}`) {
    case "GET /projects":
      return { status: 200, json: inOrder().map(toPublic) };
    case "POST /messages": {
      const id = nextId++;
      messages = [{ ...(body as Message), id, receivedAt: new Date().toISOString() }, ...messages];
      return { status: 201, json: { id } };
    }
    case "POST /client-errors":
      console.log("client error", body);
      return { status: 204 };
    case "POST /admin/session":
      if ((body as { password: string }).password !== "dev") return { status: 401 };
      return { status: 204, cookie: `${COOKIE}; Path=/api; HttpOnly; SameSite=Strict` };
  }

  if (!path.startsWith("/admin/")) return { status: 404 };
  if (!isAdmin) return { status: 401 };
  const [collection, idText] = path.split(/\/(?=\d+$)/);
  const id = Number(idText);
  switch (`${method} ${collection}`) {
    case "DELETE /admin/session":
      return { status: 204, cookie: `${COOKIE}; Path=/api; Max-Age=0` };
    case "GET /admin/projects":
      return { status: 200, json: inOrder() };
    case "POST /admin/projects":
      return saveProject(nextId++, body as ProjectInput);
    case "PUT /admin/projects":
      return projects.some((project) => project.id === id) ? saveProject(id, body as ProjectInput) : { status: 404 };
    case "DELETE /admin/projects":
      projects = projects.filter((project) => project.id !== id);
      return { status: 204 };
    case "GET /admin/messages":
      return { status: 200, json: messages };
    case "DELETE /admin/messages":
      messages = messages.filter((message) => message.id !== id);
      return { status: 204 };
  }
  return { status: 404 };
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  let text = "";
  for await (const chunk of req) text += chunk;
  return text === "" ? undefined : JSON.parse(text);
}

export function mockApi(): Plugin {
  return {
    name: "mock-api",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api", async (req, res) => {
        // The browser sends the page's own address, including ?mock=, as the referer.
        const mode = URL.parse(req.headers.referer ?? "")?.searchParams.get("mock");
        const body = await readJson(req);
        if (mode === "slow") await new Promise((resolve) => setTimeout(resolve, 3000));

        const isAdmin = req.headers.cookie?.includes(COOKIE) ?? false;
        const reply: Reply =
          mode === "fail" ? { status: 500 } : answer(req.method ?? "GET", req.url ?? "/", body, isAdmin);
        res.statusCode = reply.status;
        if (reply.cookie) res.setHeader("Set-Cookie", reply.cookie);
        res.setHeader("Content-Type", "application/json");
        res.end(reply.json === undefined ? undefined : JSON.stringify(reply.json));
      });
    },
  };
}
