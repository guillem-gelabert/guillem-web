import { SITE_NAME } from "@/lib/site";
import Whataboutisms from "./whataboutisms.mdx";
import styles from "./frontpage-post.module.css";

export function FrontpagePost() {
  return (
    <div className={styles.inset}>
      <article
        id="whataboutisms"
        aria-labelledby="what-about-whataboutisms"
        className={styles.post}
      >
        <header className={styles.byline}>Posted by {SITE_NAME}</header>
        <Whataboutisms />
      </article>
    </div>
  );
}
