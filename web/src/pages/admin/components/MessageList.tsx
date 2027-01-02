import { parseMessages, urls } from "@/api/contract";
import { useApi } from "@/api/useApi";
import styles from "./AdminList.module.css";
import { DeleteButton } from "../DeleteButton";

const dateTime = new Intl.DateTimeFormat("en-AU", { dateStyle: "medium", timeStyle: "short" });

export function MessageList() {
  const { data: messages, error, reload } = useApi(urls.adminMessages, parseMessages);
  return (
    <section className={styles.section}>
      <h2>Messages</h2>
      {!messages && <p>{error ? "Couldn’t load messages." : "Loading…"}</p>}
      {messages?.length === 0 && <p>No messages.</p>}
      <ul className={styles.list}>
        {messages?.map(({ id, email, message, receivedAt }) => (
          <li key={id}>
            <div>
              <h3>
                <a href={`mailto:${email}`}>{email}</a>
              </h3>
              <p>{dateTime.format(new Date(receivedAt))}</p>
              <p className={styles.message}>{message}</p>
            </div>
            <div className={styles.actions}>
              <DeleteButton name={`the message from ${email}`} url={`${urls.adminMessages}/${id}`} onDeleted={reload} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
