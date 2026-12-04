import type { CSSProperties } from "react";
import { publishedFor } from "@/lib/content";
import { postPath } from "@/lib/locales";
import { NOTES } from "@/lib/notes";
import { projectCard, WORK, type WorkShot } from "@/lib/work";
import { PairGrid } from "./pair-grid";
import { SphereShading } from "./sphere-shading";
import styles from "./more-work.module.css";

const [featured, ...otherProjects] = WORK;
const projects = [...otherProjects, featured];
const notesByHref = new Map(NOTES.map((note) => [note.href, note]));

// Each pair's hover colour: its own hue, at the featured badge's saturation
// and lightness. The badge is #EE0000, hsl(0 100% 46.7%)
// (landing-seam.module.css), so the hues start there and step round the
// wheel evenly, one per pair in list order — the first pair hovers the
// badge's own red. The type is black or white, whichever reads better on
// that hue by WCAG contrast: a yellow wants black, a blue wants white.
//
// Written as custom properties on the <li>; more-work.module.css only says
// that hover uses them.
const BADGE_SATURATION = 1;
const BADGE_LIGHTNESS = 0xee / 0xff / 2; // #EE0000: max 0.933, min 0

function hslToRgb(hue: number): [number, number, number] {
  const chroma = (1 - Math.abs(2 * BADGE_LIGHTNESS - 1)) * BADGE_SATURATION;
  const x = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = BADGE_LIGHTNESS - chroma / 2;
  const [r, g, b] =
    hue < 60 ? [chroma, x, 0]
    : hue < 120 ? [x, chroma, 0]
    : hue < 180 ? [0, chroma, x]
    : hue < 240 ? [0, x, chroma]
    : hue < 300 ? [x, 0, chroma]
    : [chroma, 0, x];
  return [r + m, g + m, b + m];
}

function luminance([r, g, b]: [number, number, number]) {
  const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function hoverStyle(index: number, pairCount: number): CSSProperties {
  const hue = (index * 360) / pairCount;
  const rgb = hslToRgb(hue);
  const l = luminance(rgb);
  // Contrast against black is (L + 0.05) / 0.05, against white 1.05 / (L + 0.05).
  const type = (l + 0.05) / 0.05 >= 1.05 / (l + 0.05) ? "#000" : "#fff";
  const hex = rgb.map((c) => Math.round(c * 255).toString(16).padStart(2, "0")).join("");
  return { "--pair-hover": `#${hex}`, "--pair-hover-type": type } as CSSProperties;
}

// The circle, the same for a project and a note. Its border-radius is the
// mask, and the fill behind the picture is what shows while shot is null.
// aria-hidden only when it is that fill — an empty box says nothing a screen
// reader should hear; a real thumbnail carries its alt.
//
// Every circle carries the sphere shading, a picture or not: a shadow map
// and a highlight map, 1-bit, dithered at the circle's own size
// (sphere-shading.tsx), over the grey capture and under the colour one.
// Their light follows the mouse. Over an empty circle they shade the pair's
// own fill.
function PairCircle({ shot }: { shot: WorkShot | null }) {
  return (
    <div
      className={`seam-pair-circle ${styles.circle}`}
      aria-hidden={shot === null ? "true" : undefined}
      style={shot ? {
        "--pair-shot-scale": shot.zoom,
        "--pair-shot-position": shot.position,
      } as CSSProperties : undefined}
    >
      {shot === null ? null : (
        // eslint-disable-next-line @next/next/no-img-element -- no `sharp` at runtime; see components/portrait.tsx
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          className={`seam-pair-shot ${styles.shot}`}
        />
      )}
      <SphereShading
        shadowClassName={`seam-pair-shade ${styles.shade}`}
        highlightClassName={`seam-pair-shade ${styles.shade}`}
      />
      {shot === null ? (
        // No picture, so no colour capture to fade in: the hover colour
        // itself fades in instead, on the same layer and timing as a
        // capture's (.reveal), so every circle in the grid changes the same
        // way.
        <div className={`seam-pair-reveal ${styles.reveal} ${styles.revealFill}`} />
      ) : shot.reveal ? (
        // eslint-disable-next-line @next/next/no-img-element -- decorative duplicate of the described image
        <img
          src={shot.reveal.src}
          alt=""
          aria-hidden="true"
          width={shot.reveal.width}
          height={shot.reveal.height}
          loading="lazy"
          className={`seam-pair-reveal ${styles.shot} ${styles.reveal}`}
        />
      ) : null}
    </div>
  );
}

function ArticlePair({ title, href, body, tags, shot, kind, style }: {
  title: string;
  href: string;
  body: string;
  tags: readonly string[];
  shot: WorkShot | null;
  kind: "project" | "post";
  style: CSSProperties;
}) {
  return (
    <li className={`seam-pair ${styles.pair}${kind === "post" ? " seam-pair-note" : ""}`} style={style}>
      <a
        className={`seam-pair-cover ${styles.cover} seam-pair-link`}
        href={href}
        aria-label={kind === "post" ? `Read: ${title}` : `To project: ${title}`}
      >
        <PairCircle shot={shot} />
        <div className={`seam-pair-square ${styles.square}`}>
          <div className={`seam-pair-copy ${styles.copy}`}>
            <h3 className={`seam-pair-title ${styles.title}`}>{title}</h3>
            <p className={`seam-pair-body ${styles.body}`}>{body}</p>
            {tags.length > 0 && (
              <div className={`seam-pair-foot ${styles.foot}`}>
                <p className={`seam-pair-tags ${styles.tags}`}>
                  {tags.map((tag) => <span key={tag} className={styles.tag}>{tag}</span>)}
                </p>
              </div>
            )}
          </div>
        </div>
      </a>
    </li>
  );
}

export async function MoreWork() {
  const posts = (await publishedFor("en")).flatMap(({ slug }) => {
    const note = notesByHref.get(postPath(slug));
    return note ? [note] : [];
  });
  const pairCount = projects.length + posts.length;

  return (
    <PairGrid
      projects={projects.map((entry, index) => {
        const { body, tags } = projectCard(entry);
        return (
          <ArticlePair
            key={entry.href}
            title={entry.title}
            href={entry.href}
            body={body}
            tags={tags}
            shot={entry.shot}
            kind="project"
            style={hoverStyle(index, pairCount)}
          />
        );
      })}
      posts={posts.map((note, index) => (
        <ArticlePair
          key={note.href}
          title={note.title}
          href={note.href}
          body={note.subtitle}
          tags={note.tags}
          shot={note.shot}
          kind="post"
          style={hoverStyle(projects.length + index, pairCount)}
        />
      ))}
    />
  );
}
