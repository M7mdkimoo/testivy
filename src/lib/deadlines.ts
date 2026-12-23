/**
 * First-year application deadlines for the eight Ivy League schools.
 *
 * Every date here was read from the school's own admissions page on READ_ON.
 * `printed` is the wording the page uses. `year` is filled only where the
 * school's own page prints a calendar year; otherwise it stays undefined and
 * the page says so instead of guessing.
 */

export const READ_ON = "2026-12-21";
export const CYCLE = "Fall 2027 entry";

export type PlanKind = "early" | "regular";

export interface PlanRow {
  kind: PlanKind;
  /** The school's own name for the plan. */
  label: string;
  /** Short badge. */
  short: string;
  /** The deadline as the school's page prints it. */
  printed: string;
  month: number;
  day: number;
  /** Only when the school's own page prints the calendar year. */
  year?: number;
  note?: string;
}

export interface School {
  name: string;
  slug: string;
  sourceUrl: string;
  sourceTitle: string;
  plans: PlanRow[];
}

export const SCHOOLS: School[] = [
  {
    name: "Harvard",
    slug: "harvard",
    sourceUrl: "https://college.harvard.edu/admissions/apply/first-year-applicants",
    sourceTitle: "Harvard College — First-Year Applicants",
    plans: [
      {
        kind: "early",
        label: "Restrictive Early Action",
        short: "REA",
        printed: "November 1",
        month: 11,
        day: 1,
        note: "Applicant materials due by 11:59pm local time.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 1",
        month: 1,
        day: 1,
        note: "Applicant materials due by 11:59pm local time.",
      },
    ],
  },
  {
    name: "Yale",
    slug: "yale",
    sourceUrl: "https://admissions.yale.edu/first-year-application-process",
    sourceTitle: "Yale — Apply to Yale as a First-Year Student",
    plans: [
      {
        kind: "early",
        label: "Single-Choice Early Action",
        short: "SCEA",
        printed: "November 1",
        month: 11,
        day: 1,
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 2",
        month: 1,
        day: 2,
      },
    ],
  },
  {
    name: "Princeton",
    slug: "princeton",
    sourceUrl: "https://admission.princeton.edu/apply/application-dates-deadlines",
    sourceTitle: "Princeton — Application Dates & Deadlines",
    plans: [
      {
        kind: "early",
        label: "Single-Choice Early Action",
        short: "SCEA",
        printed: "Nov. 1",
        month: 11,
        day: 1,
        note: "Non-binding; you may not apply early to another private US college at the same time.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "Jan. 1",
        month: 1,
        day: 1,
      },
    ],
  },
  {
    name: "Columbia",
    slug: "columbia",
    sourceUrl: "https://undergrad.admissions.columbia.edu/apply/firstyear",
    sourceTitle: "Columbia Undergraduate Admissions — First-Year Applicants",
    plans: [
      {
        kind: "early",
        label: "Early Decision",
        short: "ED",
        printed: "November 1",
        month: 11,
        day: 1,
        note: "Binding. The same page lists November 15 for the Early Decision financial aid application.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 1",
        month: 1,
        day: 1,
      },
    ],
  },
  {
    name: "Penn",
    slug: "penn",
    sourceUrl: "https://admissions.upenn.edu/how-to-apply/first-year-applicants",
    sourceTitle: "Penn Admissions — First-Year Applicants",
    plans: [
      {
        kind: "early",
        label: "Early Decision",
        short: "ED",
        printed: "November 1, 2026",
        month: 11,
        day: 1,
        year: 2026,
        note: "Binding. The year is printed on Penn's own page.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 5, 2027",
        month: 1,
        day: 5,
        year: 2027,
        note: "The year is printed on Penn's own page.",
      },
    ],
  },
  {
    name: "Brown",
    slug: "brown",
    sourceUrl: "https://admission.brown.edu/first-year/application-checklist",
    sourceTitle: "Brown — Application Checklist for First-Year Applicants",
    plans: [
      {
        kind: "early",
        label: "Early Decision",
        short: "ED",
        printed: "November 1",
        month: 11,
        day: 1,
        note: "11:59 p.m. applicant's local time.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 5",
        month: 1,
        day: 5,
        note: "11:59 p.m. applicant's local time.",
      },
    ],
  },
  {
    name: "Dartmouth",
    slug: "dartmouth",
    sourceUrl: "https://admissions.dartmouth.edu/apply-dartmouth",
    sourceTitle: "Dartmouth Admissions — Apply to Dartmouth",
    plans: [
      {
        kind: "early",
        label: "Early Decision",
        short: "ED",
        printed: "November 1",
        month: 11,
        day: 1,
        note: "Binding.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 1",
        month: 1,
        day: 1,
        year: 2027,
        note: "The year comes from Dartmouth's own news release of 17 December 2026, which gives Jan. 1, 2027 for the Class of 2031.",
      },
    ],
  },
  {
    name: "Cornell",
    slug: "cornell",
    sourceUrl: "https://admissions.cornell.edu/how-to-apply/first-year-applicants",
    sourceTitle: "Cornell — First-Year Applicants",
    plans: [
      {
        kind: "early",
        label: "Early Decision",
        short: "ED",
        printed: "November 1",
        month: 11,
        day: 1,
        note: "Binding. Supporting materials are due November 13.",
      },
      {
        kind: "regular",
        label: "Regular Decision",
        short: "RD",
        printed: "January 2",
        month: 1,
        day: 2,
        note: "Supporting materials are due January 19.",
      },
    ],
  },
];

export interface FlatDeadline extends PlanRow {
  id: string;
  school: string;
  slug: string;
  sourceUrl: string;
  sourceTitle: string;
}

export const DEADLINES: FlatDeadline[] = SCHOOLS.flatMap((school) =>
  school.plans.map((plan) => ({
    ...plan,
    id: `${school.slug}-${plan.short.toLowerCase()}`,
    school: school.name,
    slug: school.slug,
    sourceUrl: school.sourceUrl,
    sourceTitle: school.sourceTitle,
  })),
);

/** Days from `today` (a UTC midnight Date) to a printed calendar date. */
export function daysUntil(year: number, month: number, day: number, today = new Date()): number {
  const target = Date.UTC(year, month - 1, day);
  const start = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  return Math.round((target - start) / 86_400_000);
}
