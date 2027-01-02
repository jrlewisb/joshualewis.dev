import { useState, type SubmitEvent } from "react";
import { urls } from "@/api/contract";
import { ApiError, request } from "@/api/request";
import { Folder } from "@/components/common/Folder";
import styles from "@/components/common/Form.module.css";

const reasons: Record<number, string> = {
  401: "Wrong password.",
  429: "Too many tries. Wait a while, then try again.",
};

export function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [problem, setProblem] = useState("");

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    setProblem("");
    try {
      await request(urls.adminSession, { method: "POST", body: { password } });
      onLogin();
    } catch (error) {
      setProblem((error instanceof ApiError && reasons[error.status]) || "Couldn’t log in.");
    }
  };

  return (
    <Folder title="Log in" tab="left" color="orange">
      <form className={`${styles.form} ${styles.inFolder}`} onSubmit={onSubmit}>
        <label>
          Password
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
        <button type="submit">Log in</button>
        <p role="alert" className={styles.status}>
          {problem}
        </p>
      </form>
    </Folder>
  );
}
