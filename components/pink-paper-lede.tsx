"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function PinkPaperLede({ children }: { children: ReactNode }) {
  const lede = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prose = lede.current?.querySelector<HTMLElement>(":scope > .prose-site");
    if (!prose) return;
    const interruptions = Array.from(prose.querySelectorAll<HTMLElement>(":scope > .pp-figure, :scope > ul, :scope > aside.pp-box"));
    let frame = 0;

    const clearColumnHeight = () => {
      prose.style.removeProperty("height");
      prose.style.removeProperty("column-fill");
    };

    const resetLayout = () => {
      clearColumnHeight();
      prose.style.removeProperty("column-count");
      for (const block of interruptions) block.style.removeProperty("padding-bottom");
    };

    const fillColumns = () => {
      resetLayout();
      const { columnCount, lineHeight, minHeight } = getComputedStyle(prose);
      if (columnCount === "auto") return true;
      const line = parseFloat(lineHeight);
      const roundToLine = (height: number) => Math.ceil((height - 0.05) / line) * line;
      const overflows = () => prose.scrollWidth > prose.clientWidth + 1;
      const alignParagraphs = () => {
        for (const block of interruptions) {
          block.style.removeProperty("padding-bottom");
          const paragraph = block.nextElementSibling;
          if (paragraph?.tagName !== "P") continue;

          const top = paragraph.getClientRects()[0].top - prose.getBoundingClientRect().top;
          const padding = parseFloat(getComputedStyle(block).paddingBottom);
          block.style.paddingBottom = `${padding + Math.max(0, roundToLine(top) - top)}px`;
        }
      };

      if (columnCount === "3") {
        prose.style.columnCount = "2";
        prose.style.height = `${roundToLine(parseFloat(minHeight))}px`;
        prose.style.columnFill = "auto";
        alignParagraphs();
        if (!overflows()) return true;
        resetLayout();
      }

      const height = roundToLine(prose.getBoundingClientRect().height);
      prose.style.height = `${height}px`;
      prose.style.columnFill = "auto";
      alignParagraphs();
      if (overflows()) {
        prose.style.height = `${height + line * 2}px`;
        alignParagraphs();
        if (overflows()) {
          clearColumnHeight();
          return false;
        }
      }
      return true;
    };

    const scheduleFill = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!fillColumns()) frame = requestAnimationFrame(fillColumns);
      });
    };

    scheduleFill();
    window.addEventListener("resize", scheduleFill);
    document.fonts.addEventListener("loadingdone", scheduleFill);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", scheduleFill);
      document.fonts.removeEventListener("loadingdone", scheduleFill);
      resetLayout();
    };
  }, [children]);

  return <div ref={lede} className="pp-lede">{children}</div>;
}
