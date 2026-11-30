# Contractor site — roadmap

**Plan:** `docs/plans/contractor-site/plan.md` — proposed; build order below is a proposal for Jafar.

| Part | Reads | Delivers | Waits for | Done when | State |
| --- | --- | --- | --- | --- | --- |
| 1 Kickoff | — | campaign, plan draft, trade folder `plumbing` | — | files committed | Done 2026-11-29 |
| 2 Homework | — | reference and conversion research | 1 | `research.md` saved | Done 2026-11-29 — proof: `docs/plans/contractor-site/research.md` |
| 3 Homepage desktop design | `homepage.md`, `getting-leads.md` | full homepage at 1440 in `design.pen` | 2 | Jafar approves the whole page | Done 2026-11-30 — proof: `design.pen` frame "Home — desktop 1440 · review v3 (open hero)" |
| 4 Plan approval | all topics | approved core, sections, page list, lead rules | 3 | Jafar's yes saved in `NOW.md` | Homepage approved 2026-11-30; core and page list wait |
| 5 Homepage phone design | `homepage.md` | homepage at 390, sticky bar, form on phone | 3 | Jafar approves the phone page | Done 2026-11-30 — proof: `design.pen` frame "Home — mobile 390 · v3" |
| 6 Tokens and fonts | `design-system.md` | `design.pen` variables into `critical.css`, fonts in `public/fonts` | 3 | build passes; tokens match the design | Done 2026-11-30 — colours, `--fs-2xsm`/`--fs-3xsm`, `--color-tertiary-light` in `critical.css`; fluid tokens and fonts already matched |
| 7 Homepage build | `homepage.md`, `section-content.md`, `design-system.md`, `getting-leads.md` | Header, Footer, all sections, data in `trades/plumbing/data/` | 5, 6; Jafar chose to build before 4 (2026-11-30) | both builds pass; 1440 and 390 match the design; form works without JavaScript | Building — top of page, Services, Why choose us, How it works, Reviews, Our work, Offers, About, FAQ, Service areas (still pins), Tips, final CTA, Footer done 2026-11-30; waits for Jafar's page review; [note](parts/7-homepage-build.md) |
| 7b Real map | `homepage.md` § Still open, `meeting-notes.md` 2026-11-30 | provider chosen with Jafar; markers and their animation redrawn for the real map in `design.pen`; built as the `.areas` section module (`interaction.js`), `pin` x/y in `areas.js` becoming coordinates | 7 | Jafar approves; no first-screen cost; photo shows without JavaScript | Redirected 2026-11-30 to a real map; waits for the questions in `NOW.md`. Still-pin storyboard frame "Service areas — pin animation (7b)" reusable for timing |
| 8 Service page | `site-pages.md` | design, then build, of `/services/` and one page per service | 7 | Jafar approves; every service in data has its page | Not started |
| 9 Town page | `site-pages.md` | design, then build, of `/areas/` and one page per town | 7 | Jafar approves; every town in data has its page | Not started |
| 10 About, reviews, our work | `site-pages.md` | three pages, designed then built | 7 | Jafar approves each | Not started |
| 11 Offers, contact, thank-you | `site-pages.md`, `getting-leads.md` | three pages, designed then built | 7 | form lands on thank-you; Jafar approves | Not started |
| 12 Blog | `site-pages.md` | blog list and post template with 3 posts | 7 | Jafar approves | Not started |
| 13 Legal and 404 | `site-pages.md` | privacy, terms, accessibility, 404 | 7 | pages build and read well | Not started |
| 14 Launch checks | plan core | titles, structured data, speed budget, demo build | 8–13 | `npm run build` and `build:demos` pass with no warnings; inline CSS under 14 KB | Not started |
