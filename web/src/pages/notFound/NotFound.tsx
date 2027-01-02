import { PageHeading } from "@/components/common/PageHeading";
import { Link } from "@/router";
import styles from "./NotFound.module.css";

export function NotFound() {
  return (
    <div className={styles.page}>
      <PageHeading title="Page not found">
        There is no page at this address. <Link to="/">Go to the home page</Link>
      </PageHeading>
    </div>
  );
}
