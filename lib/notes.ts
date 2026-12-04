import type { WorkShot } from "./work";

export type NoteEntry = {
  title: string;
  subtitle: string;
  href: string;
  shot: WorkShot | null;
  tags: readonly string[];
};

/** Card copy and artwork for posts selected for the homepage. */
export const NOTES: readonly NoteEntry[] = [
  {
    title: "What about whataboutisms?",
    subtitle:
      "— The USSR imprisons political dissidents.\n" +
      "— And in the USA they are lynching Negroes.\n" +
      "Is this really a fallacy? When is it legitimate to bring a different subject into the discussion? Can attacking the counterparty ever strengthen your argument?",
    href: "/what-about-whataboutisms",
    tags: ["rhetoric", "fallacies"],
    shot: {
      src: "/work/whataboutisms-shrug-bw.png",
      width: 640,
      height: 640,
      reveal: {
        src: "/work/whataboutisms-shrug-dither.png",
        width: 279,
        height: 279,
      },
      alt: "A shrugging emoji with both hands raised.",
    },
  },
  {
    title: "How are you doing?",
    subtitle: "If a \"Good, thank you\" isn't accurate enough the PAD model represents emotional states across three dimensions: Pleasure (happy vs sad), Arousal (tired vs energized) and Dominance (in control vs controlled).",
    href: "/pad-emotional-state-model",
    tags: ["three.js", "psychology", "interactive"],
    shot: {
      src: "/work/pad-mood-cube-bw.png",
      width: 1534,
      height: 1366,
      zoom: 1.45,
      position: "61.3% 50%",
      reveal: {
        src: "/work/pad-mood-cube-dither.png",
        width: 455,
        height: 405,
      },
      alt: "A dotted cube mapping moods along pleasure, arousal and dominance.",
    },
  },
  {
    title: "What Are Embeddings",
    subtitle: "Embeddings are a fundamental part of LLMs, it's how they represent meaning. But the concept is way older (and more familiar) that one would think. This visual exploration uses common examples to illustrate embeddings.",
    href: "/what-are-embeddings",
    tags: ["three.js", "AI", "interactive"],
    shot: {
      src: "/work/what-are-embeddings-radar-bw.png",
      width: 888,
      height: 884,
      reveal: {
        src: "/work/what-are-embeddings-dither.png",
        width: 280,
        height: 279,
      },
      alt: "Two overlapping player ratings on a six-axis radar chart over a floodlit football stadium.",
    },
  },
  {
    title: "John Hempton on the Financials of A.I.",
    subtitle: "My thoughts and learnings about a hedge fund manager's view on AI and Data-Centers as an investment.",
    href: "/the-worst-business-in-the-world",
    tags: ["TIL", "economics", "blogpost"],
    // His portrait run through DeepDream (scripts/deepdream-tile.py, photo
    // mode) until it is mostly the network's dog faces and eyes.
    shot: {
      src: "/work/hempton-dream-bw.png",
      width: 640,
      height: 640,
      reveal: {
        src: "/work/hempton-dream-dither.png",
        width: 279,
        height: 279,
      },
      alt: "John Hempton's portrait run through DeepDream until only the outline of his head is left, filled with dog faces and eyes.",
    },
  },
];
