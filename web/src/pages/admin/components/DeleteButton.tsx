import { request } from "@/api/request";

type DeleteButtonProps = { name: string; url: string; onDeleted: () => void };

export function DeleteButton({ name, url, onDeleted }: DeleteButtonProps) {
  const onClick = async () => {
    if (!window.confirm(`Delete ${name}? This can’t be undone.`)) return;
    try {
      await request(url, { method: "DELETE" });
      onDeleted();
    } catch {
      window.alert(`Couldn’t confirm that ${name} was deleted. Reload the page to check.`);
    }
  };
  return (
    <button type="button" aria-label={`Delete ${name}`} onClick={onClick}>
      Delete
    </button>
  );
}
