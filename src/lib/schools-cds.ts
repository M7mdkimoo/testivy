/**
 * Common Data Set figures for the eight Ivy League schools.
 *
 * Rules for this file:
 * - One entry per school, one source per entry: the school's own Common Data Set
 *   for the year named in `cdsYear`. No aggregator, no ranking site, no estimate.
 * - `null` means "not published in a form this site will quote". Never fill a gap
 *   with a number from memory, from another year, or from another school.
 * - A school is only listed here once every figure on its page has a source.
 */

export interface Range {
  p25: number | null;
  p75: number | null;
}

export interface SchoolCds {
  name: string;
  slug: string;
  /** The CDS edition these figures come from, e.g. "2024-25". */
  cdsYear: string;
  /** Link to the school's own CDS file (PDF or page). */
  cdsUrl: string;
  /** Percent of applicants admitted, as the CDS reports it (0-100). */
  acceptanceRate: number | null;
  /** Average high school GPA of enrolled first-years, as the CDS reports it. */
  gpaAverage: number | null;
  /** Middle 50% of reported high school GPAs, when the CDS publishes it. */
  gpaRange: Range;
  /** SAT total (Evidence-Based Reading and Writing + Math), middle 50%. */
  sat: Range;
  /** ACT composite, middle 50%. */
  act: Range;
  /** Anything a reader must know to read the numbers correctly. */
  note?: string;
}

export const SCHOOLS_CDS: SchoolCds[] = [];

export const CDS_SOURCE_NOTE =
  "Every figure on these pages comes from the school's own Common Data Set, the annual statistical report each college publishes about its admitted and enrolled students. The year of the edition is printed on the page and linked, so you can check the number against the file it came from.";

export function hasCds(school: SchoolCds): boolean {
  return school.acceptanceRate !== null || school.gpaAverage !== null;
}
