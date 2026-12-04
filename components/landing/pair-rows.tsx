"use client";

import { useLayoutEffect } from "react";

// Read the auto-fill grid after layout. Pairs sharing an offsetTop share
// a row. With one track, start with a light, circle-first pair.
export function PairRows({ listSelector }: { listSelector: string }) {
  useLayoutEffect(() => {
    const list = document.querySelector<HTMLElement>(listSelector);
    if (!list) return;

    const mark = () => {
      const singleTrack = getComputedStyle(list).gridTemplateColumns.split(" ").length === 1;
      let row = -1;
      let column = 0;
      let top: number | null = null;
      for (const pair of Array.from(list.children) as HTMLElement[]) {
        if (pair.offsetTop !== top) {
          top = pair.offsetTop;
          row += 1;
          column = 0;
        }
        const circleFirst = (row % 2 === 0) === singleTrack;
        pair.toggleAttribute("data-flipped", circleFirst);
        pair.dataset.tone = circleFirst === (column % 2 === 0) ? "light" : "dark";
        column += 1;
      }
    };

    mark();
    const observer = new ResizeObserver(mark);
    observer.observe(list);
    return () => observer.disconnect();
  }, [listSelector]);

  return null;
}
