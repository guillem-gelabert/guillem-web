"use client";

import { useSyncExternalStore } from "react";
import styles from "./reddit-post.module.css";

type Vote = -1 | 0 | 1;

const changes = new EventTarget();
const sessionVotes = new Map<string, Vote>();

function subscribe(onChange: () => void) {
  changes.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    changes.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readVote(key: string): Vote {
  const sessionVote = sessionVotes.get(key);
  if (sessionVote !== undefined) return sessionVote;

  try {
    const saved = localStorage.getItem(key);
    if (saved === "1") return 1;
    if (saved === "-1") return -1;
    return 0;
  } catch {
    return 0;
  }
}

export function PostVote({ pathname }: { pathname: string }) {
  const key = `post-vote:${pathname}`;
  const vote = useSyncExternalStore(subscribe, () => readVote(key), (): Vote => 0);

  function toggle(value: 1 | -1) {
    const next = readVote(key) === value ? 0 : value;
    try {
      localStorage.setItem(key, String(next));
      sessionVotes.delete(key);
    } catch {
      sessionVotes.set(key, next);
    }
    changes.dispatchEvent(new Event("change"));
  }

  return (
    <div className={styles.vote} role="group" aria-label="Your vote">
      <button
        type="button"
        className={styles.upvote}
        aria-label="Upvote"
        aria-pressed={vote === 1}
        onClick={() => toggle(1)}
      >
        <span aria-hidden="true" />
      </button>
      <output aria-label="Your vote value">{vote === -1 ? "−1" : vote}</output>
      <button
        type="button"
        className={styles.downvote}
        aria-label="Downvote"
        aria-pressed={vote === -1}
        onClick={() => toggle(-1)}
      >
        <span aria-hidden="true" />
      </button>
    </div>
  );
}
