import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/tokens.css";
import "./styles/global.css";
import App from "./App.tsx";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
);

// Built pages already contain their HTML. The dev server's page starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
