export const AXES = ["arousal", "valence", "dominance"] as const;
export const TICK_VALUES = [-1, 0, 1] as const;
export type PadBands = Record<(typeof AXES)[number], number>;

export const BAND_LABELS = ["−1 to <−0.5", "−0.5 to <0", "0 to <0.5", "0.5 to 1", "All"];
export const ALL_BANDS: PadBands = { arousal: 4, valence: 4, dominance: 4 };

// Mehrabian's PAD temperament octants, in arousal/valence/dominance order.
export const OCTANTS = [
  ["Disdainful", -1, -1, 1],
  ["Bored", -1, -1, -1],
  ["Hostile", 1, -1, 1],
  ["Anxious", 1, -1, -1],
  ["Relaxed", -1, 1, 1],
  ["Docile", -1, 1, -1],
  ["Exuberant", 1, 1, 1],
  ["Dependent", 1, 1, -1],
] as const;

export function bandForScore(value: number) {
  return Math.max(0, Math.min(3, Math.floor((value + 1) * 2)));
}

export function cellKey({ arousal, valence, dominance }: PadBands) {
  return `${arousal},${valence},${dominance}`;
}
