"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { PairRows } from "./pair-rows";
import seamStyles from "./landing-seam.module.css";
import styles from "./more-work.module.css";

const filters = ["All", "Projects", "Posts"] as const;
type Filter = (typeof filters)[number];
const majority = 0.500001;

export function PairGrid({ projects, posts }: { projects: ReactNode[]; posts: ReactNode[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const listRef = useRef<HTMLOListElement>(null);
  const entries = filter === "Projects" ? projects : filter === "Posts" ? posts : [...projects, ...posts];

  useEffect(() => {
    const pairs = listRef.current?.querySelectorAll(".seam-pair");
    if (!pairs) return;

    const touch = window.matchMedia("(hover: none) and (pointer: coarse)");
    const observer = new IntersectionObserver((changes) => {
      for (const { target, intersectionRatio } of changes) {
        target.toggleAttribute("data-in-view", touch.matches && intersectionRatio >= majority);
      }
    }, { threshold: majority });

    const update = () => {
      observer.disconnect();
      for (const pair of pairs) {
        pair.removeAttribute("data-in-view");
        if (touch.matches) observer.observe(pair);
      }
    };
    update();
    touch.addEventListener("change", update);
    return () => {
      touch.removeEventListener("change", update);
      observer.disconnect();
    };
  }, [filter]);

  return (
    <>
      <div id="seam-more-title" className={`seam-more-title ${seamStyles.moreTitle}`}>
        <div className={styles.filters} role="group" aria-label="Filter work">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              aria-controls="seam-pairs"
              aria-pressed={option === filter}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      <ol
        id="seam-pairs"
        ref={listRef}
        role="list"
        className={`seam-more-list ${styles.list}`}
        style={{ "--pair-count": entries.length } as CSSProperties}
      >
        {entries}
      </ol>
      <PairRows key={`rows:${filter}`} listSelector="#seam-pairs" />
    </>
  );
}
