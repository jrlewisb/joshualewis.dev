import './App.css'
import { usePageTransition, useRouterLocation, Link } from './router';

import { Admin } from './pages/Admin'
import { Landing } from './pages/Landing'
import { NotFound } from './pages/NotFound'
import { ProjectPage } from './pages/ProjectPage'

import { matchRoute, type Route } from './routes'

function Page({ route }: { route: Route }) {
    switch (route.page) {
        case 'home':
            return <Landing />;
        case 'admin':
            return <Admin />;
        case 'project':
            return <ProjectPage />;
        case 'notFound':
            return <NotFound />;
    }
}

function App({ initialPath }: { initialPath: string }) {
  const location = useRouterLocation(initialPath);
  usePageTransition(location);
  const route = matchRoute(location.path);

  //tabIndex needs to be set to -1 to allow programmatic focus without affecting tab order
  //investigate if this can be done in a better manner
  return (
    <>
      <nav>
        <Link to="/">Home</Link> <Link to="/projects/test">Project</Link>{' '}
        <Link to="/admin">Admin</Link> <Link to="/nope">Missing</Link>
      </nav>
      <main tabIndex={-1}>
        <Page route={route} />
      </main>
    </>
  )
}

export default App