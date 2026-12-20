# testivy

Free grade and exam tools that show their formula and their source. Static, no accounts, no tracking, zero hosting cost.

## Pages

- `/gpa-calculator/` — weighted and unweighted GPA, credit hours, 4.0 / 4.3 / 5.0 / 100-point scales, saved terms in the browser
- `/final-grade-calculator/` — the score needed on the final, plus what each outcome would give
- `/grade-converter/` — estimates between 4.0, 4.3, 5.0 and 100-point systems
- `/school-grading-scale/` — a school's own grading scale converted to the scale colleges read
- `/deadlines/` — early and regular application deadlines for the eight Ivy League schools, each with its source, saved in the browser
- `/schools/` and `/schools/<school>/` — acceptance rate, GPA and test scores from each school's own Common Data Set
- `/compare/` — your GPA next to all eight

## Stack

Astro 5 (static output) + Tailwind CSS 4. JavaScript per page is under 10 KB gzipped. Fonts (Space Grotesk, Inter) are self-hosted; both are SIL Open Font License. Hosted on Cloudflare Workers static assets.

Grade tables and conversion maths live in `src/lib/grades.ts`. Common Data Set figures live in `src/lib/schools-cds.ts`; deadlines in `src/lib/deadlines.ts`. Page copy and calculators read the same data, so they cannot drift apart.

## Rules every page follows

- A "how this is calculated" or "where these numbers come from" block on the page itself.
- No invented numbers. Where a school publishes no figure, the page says "not published" instead of estimating.
- Every external figure carries its source link and its year.
- Conversions are labelled estimates.
- No admission chances or odds anywhere. No affiliation claims with any university.

## Roadmap (approved by the user, December 2026)

**Week 1 — done.** Three calculators, saved terms, the school grading scale page, the deadlines calendar.

**Week 2 — now.** The eight Common Data Set school pages, the "your GPA next to all eight" tool, and the easy long-tail calculator pages: weighted GPA, cumulative GPA, "college GPA calculator with current GPA", "what do I need on my final".

**Weeks 3-4.** Twenty more long-tail pages, every one internally linked from the hub pages.

**Months 2-3.** Start competing for the head term "college gpa calculator", submit the sitemap in Search Console, and build the internal link structure that supports it.

**Month 4.** The keep-or-close decision on organic traffic.

Every page needs its title, H1 and copy written for the query it targets, its source block, and no invented numbers.

## Develop

```
npm install
npm run dev      # local
npm run build    # static output in dist/
```
