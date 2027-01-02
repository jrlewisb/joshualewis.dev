import { Header } from "@/components/common/Header";
import { usePageTransition, useRouterLocation } from "./router";

import { Admin } from "./pages/admin/Admin";
import { Landing } from "./pages/landing/Landing";
import { NotFound } from "./pages/notFound/NotFound";
import { ProjectPage } from "./pages/projects/ProjectPage";

import { matchRoute, type Route } from "./routes";
import { Backdrop } from "./components/common/Backdrop";

import { parseProjects, urls, type Project } from "@/api/contract";
import { useApi } from "@/api/useApi";

function Page({ route, projects }: { route: Route; projects: Project[] }) {
  switch (route.page) {
    case "home":
      return <Landing projects={projects} />;
    case "admin":
      return <Admin />;
    case "project":
      return <ProjectPage />;
    case "notFound":
      return <NotFound />;
  }
}

function App({ initialPath }: { initialPath: string }) {
  const location = useRouterLocation(initialPath);
  usePageTransition(location);
  const { data: projects = [] } = useApi(urls.projects, parseProjects);
  const route = matchRoute(location.path);

  //tabIndex needs to be set to -1 to allow programmatic focus without affecting tab order
  //investigate if this can be done in a better manner
  return (
    <>
      <Backdrop path={location.path}>
        <Header />
        <main tabIndex={-1}>
          <Page route={route} projects={projects} />
        </main>
      </Backdrop>
    </>
  );
}

export default App;
