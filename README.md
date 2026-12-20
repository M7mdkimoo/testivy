# testivy

Free grade and exam calculators that show their formula.

- `/gpa-calculator/` — weighted and unweighted GPA, credit hours, 4.0 / 4.3 / 5.0 / 100-point scales
- `/final-grade-calculator/` — the score needed on the final, plus what each outcome would give
- `/grade-converter/` — estimates between 4.0, 4.3, 5.0 and 100-point systems

## Stack

Astro 5 (static output) + Tailwind CSS 4 + Motion mini. No React runtime, no server, no accounts.
JavaScript per page is under 10 KB gzipped. Fonts (Space Grotesk, Inter) are self-hosted; both are SIL Open Font License.

Grade tables and conversion maths live in `src/lib/grades.ts`, so the page copy and the calculator cannot drift apart.

## Develop

```
npm install
npm run dev      # local
npm run build    # static output in dist/
```

Deployed as static files on Cloudflare.
