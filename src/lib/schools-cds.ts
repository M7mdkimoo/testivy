/**
 * Common Data Set figures for the eight Ivy League schools.
 *
 * Rules for this file:
 * - One source per school: the school's own Common Data Set for the year named in
 *   `cdsYear`, which reports the Fall 2025 entering class.
 * - `null` means "the school does not publish this figure". It is never filled
 *   with an estimate, another year, or another school's number.
 * - Acceptance rate is not stored: it is computed from `admitted / applied`,
 *   the two counts the CDS reports in item C1, so the page can say so.
 */

export interface Range {
  low: number;
  high: number;
}

export interface SchoolCds {
  name: string;
  slug: string;
  /** CDS edition. */
  cdsYear: string;
  sourceUrl: string;
  sourceLabel: string;
  /** CDS item C1: first-time, first-year applicants and admits, Fall 2025. */
  applied: number;
  admitted: number;
  /** Average high school GPA of enrolled first-years (CDS C12). */
  gpaAverage: number | null;
  /** Percent of enrolled first-years who had a 4.0 high school GPA (CDS C11). */
  gpaFourZero: number | null;
  /** SAT total middle 50% (CDS C11), where the school publishes a composite. */
  satComposite: Range | null;
  /** SAT section middle 50%, for schools that publish sections instead. */
  satEbrw: Range | null;
  satMath: Range | null;
  act: Range | null;
  /** Percent of enrolled first-years in the top tenth of their high school class. */
  topTenth: number | null;
  note?: string;
}

export const SCHOOLS_CDS: SchoolCds[] = [
  {
    name: "Harvard",
    slug: "harvard",
    cdsYear: "2025-26",
    sourceUrl: "https://oira.harvard.edu/files/2026/07/CDS_2025-2026.pdf",
    sourceLabel: "Harvard University Common Data Set 2025-2026 (PDF)",
    applied: 47893,
    admitted: 2003,
    gpaAverage: 4.22,
    gpaFourZero: 74.7,
    satComposite: null,
    satEbrw: { low: 720, high: 770 },
    satMath: { low: 730, high: 790 },
    act: { low: 33, high: 35 },
    topTenth: 95,
  },
  {
    name: "Yale",
    slug: "yale",
    cdsYear: "2025-26",
    sourceUrl: "https://oir.yale.edu/sites/default/files/yale_cds_2025-26_md_20260616.pdf",
    sourceLabel: "Yale University Common Data Set 2025-26 (PDF)",
    applied: 50264,
    admitted: 2387,
    gpaAverage: null,
    gpaFourZero: null,
    satComposite: { low: 1480, high: 1560 },
    satEbrw: null,
    satMath: null,
    act: { low: 33, high: 35 },
    topTenth: 97,
    note: "Yale leaves the high school GPA items (C11 and C12) blank in this edition, so no GPA figure appears here.",
  },
  {
    name: "Princeton",
    slug: "princeton",
    cdsYear: "2025-26",
    sourceUrl: "https://ir.princeton.edu/sites/g/files/toruqf2041/files/documents/CDS_2526_Princeton_v2.pdf",
    sourceLabel: "Princeton University Common Data Set 2025-26 (PDF)",
    applied: 42303,
    admitted: 1868,
    gpaAverage: 3.96,
    gpaFourZero: 72,
    satComposite: { low: 1490, high: 1560 },
    satEbrw: null,
    satMath: null,
    act: { low: 34, high: 35 },
    topTenth: null,
    note: "Princeton does not report high school class rank in this edition.",
  },
  {
    name: "Columbia",
    slug: "columbia",
    cdsYear: "2025-26",
    sourceUrl:
      "https://opir.columbia.edu/sites/opir.columbia.edu/files/content/Common%20Data%20Set/2025-26_Columbia_College_and_Columbia_Enginnering_CDS.pdf",
    sourceLabel: "Columbia College and Columbia Engineering Common Data Set 2025-26 (PDF)",
    applied: 59611,
    admitted: 2946,
    gpaAverage: 4.25,
    gpaFourZero: 74.9,
    satComposite: { low: 1510, high: 1560 },
    satEbrw: null,
    satMath: null,
    act: { low: 34, high: 35 },
    topTenth: 94,
    note: "Columbia's figures cover Columbia College and Columbia Engineering only, not the university's other undergraduate schools.",
  },
  {
    name: "Penn",
    slug: "penn",
    cdsYear: "2025-26",
    sourceUrl: "https://upenn.box.com/s/woo7d85yxpol6j9e2o121aucjc6dc1k5",
    sourceLabel: "University of Pennsylvania Common Data Set 2025-2026 (PDF, linked from ira.upenn.edu)",
    applied: 72544,
    admitted: 3570,
    gpaAverage: 3.9,
    gpaFourZero: 59,
    satComposite: null,
    satEbrw: { low: 740, high: 770 },
    satMath: { low: 770, high: 800 },
    act: { low: 34, high: 35 },
    topTenth: 92,
  },
  {
    name: "Brown",
    slug: "brown",
    cdsYear: "2025-26",
    sourceUrl: "https://oir.brown.edu/institutional-data/common-data-set",
    sourceLabel: "Brown University Common Data Set, published through Brown's Tableau dashboard",
    applied: 42774,
    admitted: 2710,
    gpaAverage: null,
    gpaFourZero: null,
    satComposite: { low: 1470, high: 1550 },
    satEbrw: null,
    satMath: null,
    act: { low: 33, high: 35 },
    topTenth: 93,
    note: "Brown leaves the high school GPA items blank in this edition, so no GPA figure appears here. Brown's own PDF link no longer resolves; the figures are read from the same Common Data Set on Brown's Tableau dashboard, and the archived PDF was checked.",
  },
  {
    name: "Dartmouth",
    slug: "dartmouth",
    cdsYear: "2025-26",
    sourceUrl: "https://www.dartmouth.edu/oir/pdfs/cds_2025-26.pdf",
    sourceLabel: "Dartmouth College Common Data Set 2025-26 (PDF)",
    applied: 28230,
    admitted: 1699,
    gpaAverage: null,
    gpaFourZero: null,
    satComposite: { low: 1440, high: 1550 },
    satEbrw: null,
    satMath: null,
    act: { low: 32, high: 35 },
    topTenth: 96,
    note: "Dartmouth leaves the high school GPA items (C11 and C12) blank in this edition, so no GPA figure appears here.",
  },
  {
    name: "Cornell",
    slug: "cornell",
    cdsYear: "2025-26",
    sourceUrl: "https://irp.cornell.edu/wp-content/uploads/2026/09/Cornell-Common-Data-Set-2025-26.pdf",
    sourceLabel: "Cornell University Common Data Set 2025-26 (PDF)",
    applied: 72523,
    admitted: 6077,
    gpaAverage: null,
    gpaFourZero: null,
    satComposite: { low: 1490, high: 1550 },
    satEbrw: null,
    satMath: null,
    act: { low: 33, high: 35 },
    topTenth: 84,
    note: "Cornell leaves the high school GPA items blank in this edition, so no GPA figure appears here.",
  },
];

export const CDS_YEAR = "2025-26";

export const METHOD_ACCEPTANCE =
  "Acceptance rate is admitted students divided by applicants, both taken from item C1 of the school's Common Data Set, which covers first-time, first-year students entering in Fall 2025.";

export const CDS_SOURCE_NOTE =
  "The Common Data Set is the annual statistical report each college publishes about its own applicants, admits and entering class. Every figure on these pages comes from the school's own file for the edition named, and the file is linked.";

export function acceptanceRate(school: SchoolCds): number {
  return (school.admitted / school.applied) * 100;
}

export function rangeText(range: Range | null): string {
  return range ? `${range.low}–${range.high}` : "not published";
}
