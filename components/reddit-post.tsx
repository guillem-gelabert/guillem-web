import type { ReactNode } from "react";
import Link from "next/link";
import { UI } from "@/lib/locales";
import styles from "./reddit-post.module.css";

type RedditPostProps = {
  title: string;
  meta: ReactNode;
  children: ReactNode;
};

export function RedditPost({ title, meta, children }: RedditPostProps) {
  return (
    <main className={styles.page}>
      <div className={styles.topBar}>
        <Link href="/" className={styles.home}>{UI.en.homeLink}</Link>
      </div>
      <article aria-labelledby="post-title" className={styles.post}>
        <div className={styles.threadRail} aria-hidden="true">
          <span>g</span>
        </div>
        <header className={styles.header}>
          <div className={styles.byline}>
            <span>Posted by <strong>u/guillem</strong></span>
            <span className={styles.metaSeparator} aria-hidden="true">·</span>
            {meta}
          </div>
          <h1 id="post-title">{title}</h1>
        </header>
        <div className={styles.body}>{children}</div>
      </article>
    </main>
  );
}
