import { parseAdminProjects, urls } from "@/api/contract";
import { ApiError, request } from "@/api/request";
import { useApi } from "@/api/useApi";
import { PageHeading } from "@/components/common/PageHeading";
import styles from "./Admin.module.css";
import { LoginForm } from "./components/LoginForm";
import { ProjectList } from "./components/ProjectList";

export function Admin({ onProjectsChange }: { onProjectsChange: () => void }) {
  const { data: projects, error, reload } = useApi(urls.adminProjects, parseAdminProjects);
  const needsLogin = error instanceof ApiError && error.status === 401;

  const logOut = async () => {
    try {
      await request(urls.adminSession, { method: "DELETE" });
      reload();
    } catch {
      window.alert("Couldn't confirm that you were logged out");
    }
  };

  const onChange = () => {
    reload();
    onProjectsChange();
  };

  return (
    <div className={styles.page}>
      <PageHeading title="Admin">
        {projects && (
          <button type="button" className={styles.logOut} onClick={logOut}>
            Log out
          </button>
        )}
        {!projects && !needsLogin && (error ? "Couldn't reach the API." : "Loading…")}
      </PageHeading>
      {needsLogin && <LoginForm onLogin={reload} />}
      {projects && <ProjectList projects={projects} onChange={onChange} />}
    </div>
  );
}
