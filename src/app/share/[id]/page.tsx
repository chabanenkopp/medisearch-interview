import type { SharePageProps } from "./share.types";
import { getQuestionTitle } from "./share.utils";
import styles from "./page.module.css";

export { generateMetadata } from "./share.utils";

/** Display the selected question as the only content on the page. */
const SharePage = ({ params }: SharePageProps) => (
  <main className={styles.page}>
    <h1 className={styles.title}>{getQuestionTitle(params.id)}</h1>
  </main>
);

export default SharePage;
