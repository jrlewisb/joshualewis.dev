import { renderToStaticMarkup, renderToString } from "react-dom/server";
import App from "./App";
import { pageMeta } from "./pageMeta";
import { savedProjects } from "./projects";
import { matchRoute, type Route } from "./routes";
import { site } from "./site";

// Only used while building: scripts/prerender.ts writes each of these pages to a file.
const paths = ["/", ...savedProjects.map(({ slug }) => `/projects/${slug}`)];

export const pages = [
  ...paths.map((path) => ({
    file: `${path}/index.html`,
    head: renderToStaticMarkup(head(path)),
    body: renderToString(<App initialPath={path} />),
  })),
  {
    file: "/admin/index.html",
    head: renderToStaticMarkup(unlistedHead({ page: "admin" })),
    body: renderToString(<App initialPath="/admin" />),
  },
  {
    file: "404.html",
    head: renderToStaticMarkup(unlistedHead({ page: "notFound" })),
    body: renderToString(<App initialPath="/404" />),
  },
];

function head(path: string) {
  const { title, description } = pageMeta(matchRoute(path, savedProjects));
  const url = new URL(path, site.url).href;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary" />
    </>
  );
}

// For pages that search engines and link previews should ignore.
function unlistedHead(route: Route) {
  const { title, description } = pageMeta(route);
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="noindex" />
    </>
  );
}
