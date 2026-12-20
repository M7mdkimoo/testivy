export type LetterScaleId = "4.0" | "4.3" | "5.0";
export type ScaleId = LetterScaleId | "100";

export const LETTERS = [
  "A+",
  "A",
  "A-",
  "B+",
  "B",
  "B-",
  "C+",
  "C",
  "C-",
  "D+",
  "D",
  "D-",
  "F",
] as const;

export type Letter = (typeof LETTERS)[number];

/** Midpoint percentage we use for each letter when converting between systems. */
export const ANCHORS: Record<Letter, number> = {
  "A+": 98,
  A: 95,
  "A-": 92,
  "B+": 88,
  B: 85,
  "B-": 82,
  "C+": 78,
  C: 75,
  "C-": 72,
  "D+": 68,
  D: 65,
  "D-": 62,
  F: 55,
};

export const LETTER_SCALES: Record<
  LetterScaleId,
  { label: string; short: string; max: number; points: Record<Letter, number> }
> = {
  "4.0": {
    label: "4.0 scale",
    short: "4.0",
    max: 4,
    points: {
      "A+": 4.0,
      A: 4.0,
      "A-": 3.7,
      "B+": 3.3,
      B: 3.0,
      "B-": 2.7,
      "C+": 2.3,
      C: 2.0,
      "C-": 1.7,
      "D+": 1.3,
      D: 1.0,
      "D-": 0.7,
      F: 0,
    },
  },
  "4.3": {
    label: "4.3 scale",
    short: "4.3",
    max: 4.3,
    points: {
      "A+": 4.3,
      A: 4.0,
      "A-": 3.7,
      "B+": 3.3,
      B: 3.0,
      "B-": 2.7,
      "C+": 2.3,
      C: 2.0,
      "C-": 1.7,
      "D+": 1.3,
      D: 1.0,
      "D-": 0.7,
      F: 0,
    },
  },
  "5.0": {
    label: "5.0 scale",
    short: "5.0",
    max: 5,
    points: {
      "A+": 5.0,
      A: 5.0,
      "A-": 4.7,
      "B+": 4.3,
      B: 4.0,
      "B-": 3.7,
      "C+": 3.3,
      C: 3.0,
      "C-": 2.7,
      "D+": 2.3,
      D: 2.0,
      "D-": 1.7,
      F: 0,
    },
  },
};

export const SCALE_META: Record<
  ScaleId,
  { label: string; short: string; max: number; numeric: boolean }
> = {
  "4.0": { label: "4.0 GPA scale", short: "4.0", max: 4, numeric: false },
  "4.3": { label: "4.3 GPA scale", short: "4.3", max: 4.3, numeric: false },
  "5.0": { label: "5.0 GPA scale", short: "5.0", max: 5, numeric: false },
  "100": { label: "100-point scale", short: "100", max: 100, numeric: true },
};

export const SCALE_IDS: ScaleId[] = ["4.0", "4.3", "5.0", "100"];

/**
 * Conversion anchors for a scale, as (value on that scale, percentage) pairs,
 * sorted by value. Letter scales use the letter midpoints in ANCHORS; the
 * 100-point scale is already a percentage.
 */
export function anchorPairs(scale: ScaleId): { v: number; pct: number }[] {
  if (scale === "100") {
    return [
      { v: 0, pct: 0 },
      { v: 100, pct: 100 },
    ];
  }
  const s = LETTER_SCALES[scale];
  const byValue = new Map<number, number>();
  for (const letter of LETTERS) {
    const v = s.points[letter];
    const pct = ANCHORS[letter];
    const existing = byValue.get(v);
    if (existing === undefined || pct < existing) byValue.set(v, pct);
  }
  return [...byValue.entries()]
    .map(([v, pct]) => ({ v, pct }))
    .sort((a, b) => a.v - b.v);
}

/** Value on a scale -> estimated percentage, linear between anchors. */
export function toPercent(value: number, scale: ScaleId): number {
  const pairs = anchorPairs(scale);
  const lo = pairs[0];
  const hi = pairs[pairs.length - 1];
  const clamped = Math.min(Math.max(value, lo.v), hi.v);
  for (let i = 1; i < pairs.length; i++) {
    const a = pairs[i - 1];
    const b = pairs[i];
    if (clamped <= b.v) {
      if (b.v === a.v) return b.pct;
      const t = (clamped - a.v) / (b.v - a.v);
      return a.pct + t * (b.pct - a.pct);
    }
  }
  return hi.pct;
}

/** Estimated percentage -> value on a scale, linear between anchors. */
export function fromPercent(pct: number, scale: ScaleId): number {
  const pairs = anchorPairs(scale);
  const lo = pairs[0];
  const hi = pairs[pairs.length - 1];
  const clamped = Math.min(Math.max(pct, lo.pct), hi.pct);
  for (let i = 1; i < pairs.length; i++) {
    const a = pairs[i - 1];
    const b = pairs[i];
    if (clamped <= b.pct) {
      if (b.pct === a.pct) return b.v;
      const t = (clamped - a.pct) / (b.pct - a.pct);
      return a.v + t * (b.v - a.v);
    }
  }
  return hi.v;
}

export function convert(value: number, from: ScaleId, to: ScaleId): number {
  if (from === to) return value;
  return fromPercent(toPercent(value, from), to);
}

export interface CourseInput {
  credits: number;
  points: number | null;
}

export interface GpaResult {
  value: number;
  credits: number;
  count: number;
}

/**
 * Weighted: sum(points x credits) / sum(credits).
 * Unweighted: sum(points) / number of graded courses.
 * Rows without a grade are ignored; rows with 0 credits carry no weight.
 */
export function computeGpa(courses: CourseInput[], weighted: boolean): GpaResult {
  const graded = courses.filter((c) => c.points !== null && Number.isFinite(c.points));
  if (weighted) {
    const totalCredits = graded.reduce((sum, c) => sum + (c.credits > 0 ? c.credits : 0), 0);
    if (totalCredits <= 0) return { value: Number.NaN, credits: 0, count: graded.length };
    const total = graded.reduce(
      (sum, c) => sum + (c.points as number) * (c.credits > 0 ? c.credits : 0),
      0,
    );
    return { value: total / totalCredits, credits: totalCredits, count: graded.length };
  }
  if (graded.length === 0) return { value: Number.NaN, credits: 0, count: 0 };
  const total = graded.reduce((sum, c) => sum + (c.points as number), 0);
  return { value: total / graded.length, credits: 0, count: graded.length };
}

export interface FinalInput {
  current: number;
  target: number;
  weight: number;
}

export interface FinalResult {
  needed: number;
  maxPossible: number;
  minPossible: number;
  impossible: boolean;
  secured: boolean;
}

/**
 * needed = (target - current x (1 - w)) / w, where w = final weight / 100.
 */
export function neededScore({ current, target, weight }: FinalInput): FinalResult {
  const w = weight / 100;
  const needed = (target - current * (1 - w)) / w;
  const maxPossible = current * (1 - w) + 100 * w;
  const minPossible = current * (1 - w);
  return {
    needed,
    maxPossible,
    minPossible,
    impossible: needed > 100,
    secured: needed <= 0,
  };
}

export function finalGrade(current: number, weight: number, examScore: number): number {
  const w = weight / 100;
  return current * (1 - w) + examScore * w;
}

export function fmt(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return "--";
  return value.toFixed(decimals);
}
