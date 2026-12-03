import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { NOTES } from "@/lib/notes";
import { SITE_URL } from "@/lib/site";
import { PostVote } from "./post-vote";
import styles from "./reddit-post.module.css";

type RedditPostProps = {
  title: string;
  pathname: string;
  meta: ReactNode;
  children: ReactNode;
};

export function RedditPost({ title, pathname, meta, children }: RedditPostProps) {
  const related = NOTES.filter((note) => note.href !== pathname);
  const share = new URL("https://www.reddit.com/submit");
  share.searchParams.set("url", new URL(pathname, SITE_URL).href);
  share.searchParams.set("title", title);

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <span className={styles.wordmark}>guillem</span>
        <Link href="/" className={styles.home}>
          <span className={styles.homeIcon} aria-hidden="true" />
          Home
        </Link>
        <a href={share.href} className={styles.share}>
          <Image src="/reddit-share.png" alt="" width={22} height={22} unoptimized />
          Share on Reddit
        </a>
      </header>
      <main className={styles.layout}>
        <article aria-labelledby="post-title" className={styles.post}>
          <div className={styles.threadRail}>
            <PostVote pathname={pathname} />
          </div>
          <header className={styles.header}>
            <div className={styles.byline}>
              <span className={styles.author}>
                <span className={styles.avatar} aria-hidden="true">GG</span>
                <span>Posted by <strong>u/guillem</strong></span>
              </span>
              <span className={styles.metaSeparator} aria-hidden="true">·</span>
              {meta}
            </div>
            <h1 id="post-title">{title}</h1>
          </header>
          <div className={styles.body}>{children}</div>
        </article>
        {related.length > 0 && (
          <aside className={styles.related} aria-labelledby="more-writing">
            <h2 id="more-writing">More writing</h2>
            <ul role="list">
              {related.map((note) => (
                <li key={note.href}>
                  <Link href={note.href}>{note.title}</Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </main>
    </div>
  );
}
