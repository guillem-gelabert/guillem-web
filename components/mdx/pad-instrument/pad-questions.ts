import { OCTANTS, type PadBands } from "../pad-cube/pad-values";

type Axis = keyof PadBands;
type Pair = readonly [axis: Axis, left: string, right: string, direction: 1 | -1];

// Mehrabian (1980), Table 2.4, p. 25. Three pairs per dimension face each way.
const ITEMS: readonly Pair[] = [
  ["valence", "unhappy", "happy", 1],
  ["arousal", "stimulated", "relaxed", -1],
  ["dominance", "controlled", "controlling", 1],
  ["valence", "pleased", "annoyed", -1],
  ["arousal", "calm", "excited", 1],
  ["dominance", "influential", "influenced", -1],
  ["arousal", "sluggish", "frenzied", 1],
  ["valence", "contented", "melancholic", -1],
  ["dominance", "cared for", "in control", 1],
  ["arousal", "jittery", "dull", -1],
  ["dominance", "important", "awed", -1],
  ["valence", "unsatisfied", "satisfied", 1],
  ["dominance", "submissive", "dominant", 1],
  ["valence", "hopeful", "despairing", -1],
  ["arousal", "sleepy", "wide awake", 1],
  ["dominance", "autonomous", "guided", -1],
  ["arousal", "aroused", "unaroused", -1],
  ["valence", "bored", "relaxed", 1],
];

export const RESULT_AXES = [
  { axis: "valence", name: "Pleasure", low: "displeased", high: "pleased", color: "#2555a7" },
  { axis: "arousal", name: "Arousal", low: "calm", high: "aroused", color: "#a82d23" },
  { axis: "dominance", name: "Dominance", low: "guided", high: "in control", color: "#216833" },
] as const;

export const PAIRS = RESULT_AXES.flatMap(({ axis }) => ITEMS.filter(([itemAxis]) => itemAxis === axis));
export const PART_SIZE = 6;
export const PART_COUNT = RESULT_AXES.length;
export const CHOICES = [-4, -3, -2, -1, 0, 1, 2, 3, 4] as const;
export const SCORE_UNITS = PART_SIZE * 4;

export function scoreAnswers(answers: readonly (number | null)[]): PadBands | null {
  const scores: PadBands = { valence: 0, arousal: 0, dominance: 0 };
  for (const [index, [axis, , , direction]] of PAIRS.entries()) {
    const answer = answers[index];
    if (answer == null) return null;
    scores[axis] += answer * direction;
  }
  for (const { axis } of RESULT_AXES) scores[axis] /= SCORE_UNITS;
  return scores;
}

export function moodFor(scores: PadBands) {
  return OCTANTS.find(([, arousal, valence, dominance]) =>
    Math.sign(scores.arousal) === arousal &&
    Math.sign(scores.valence) === valence &&
    Math.sign(scores.dominance) === dominance
  )?.[0] ?? "On the boundary";
}

export function signedScore(score: number) {
  return score === 0 ? "0.00" : `${score < 0 ? "−" : "+"}${Math.abs(score).toFixed(2)}`;
}
