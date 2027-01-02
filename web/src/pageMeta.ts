import type { Route } from "./routes";
import { site } from "./site";

export type PageMeta = { title: string; description: string };

export function pageMeta(route: Route): PageMeta {
  switch (route.page) {
    case "home":
      return { title: site.name, description: site.description };
    case "admin":
      return { title: `Admin | ${site.name}`, description: "For the site’s owner." };
    case "project":
      return { title: `${route.project.title} | ${site.name}`, description: route.project.summary };
    case "notFound":
      return { title: `Page not found | ${site.name}`, description: "There is no page at this address." };
  }
}
