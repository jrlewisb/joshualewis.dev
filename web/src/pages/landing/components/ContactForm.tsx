import { useState, type SubmitEvent } from "react";
import { isSavedMessage, MAX_EMAIL, MAX_MESSAGE, urls, type NewMessage } from "@/api/contract";
import { ApiError, request } from "@/api/request";
import { site } from "@/site";
import styles from "@/components/common/Form.module.css";
import { Readout, Readouts } from "@/components/common/Readouts";

type Status = "editing" | "sending" | "sent" | "refused" | "tooMany" | "unknown";

const notes: Record<Status, string> = {
  editing: "",
  sending: "Sending…",
  sent: "Message sent.",
  refused: "Not sent.",
  tooMany: "Not sent. Too many messages from here, so try again later.",
  // No usable answer came back, so it may or may not have arrived.
  unknown: "Couldn’t confirm that your message was sent.",
};

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("editing");
  const [problems, setProblems] = useState<string[]>([]);

  const onSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const email = String(new FormData(e.currentTarget).get("email"));
    setStatus("sending");
    setProblems([]);
    try {
      const body: NewMessage = { email, message };
      const reply = await request(urls.messages, { method: "POST", body });
      if (!isSavedMessage(reply)) return setStatus("unknown");
      setStatus("sent");
      setMessage("");
    } catch (error) {
      if (!(error instanceof ApiError)) return setStatus("unknown");
      setStatus(error.status === 429 ? "tooMany" : "refused");
      setProblems(error.problems);
    }
  };

  const failed = status === "refused" || status === "tooMany" || status === "unknown";
  // Before the script loads, the form opens the visitor's email app instead.
  return (
    <form
      className={styles.form}
      onSubmit={onSubmit}
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
    >
      <label>
        Email
        <input type="email" name="email" autoComplete="email" maxLength={MAX_EMAIL} required />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          maxLength={MAX_MESSAGE}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>
      <button type="submit">Send message</button>
      <p role="status" className={styles.status}>
        {[notes[status], ...problems].join(" ")}
        {failed && (
          <>
            {" "}
            Email <a href={`mailto:${site.email}`}>{site.email}</a> instead.
          </>
        )}
      </p>
      <Readouts>
        <Readout label="Characters typed">{message.length}</Readout>
      </Readouts>
    </form>
  );
}
