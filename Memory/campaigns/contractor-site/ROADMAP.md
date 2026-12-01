# Contractor site — roadmap

**Plan:** `docs/plans/contractor-site/plan.md` — proposed; build order below is a proposal for Jafar.
**Workflow (Jafar, 2026-12-01):** one page designed per session; no page is built until parts 8–13 are all designed, then part 13b builds them.

| Part | Reads | Delivers | Waits for | Done when | State |
| --- | --- | --- | --- | --- | --- |
| 1 Kickoff | — | campaign, plan draft, trade folder `plumbing` | — | files committed | Done 2026-11-29 |
| 2 Homework | — | reference and conversion research | 1 | `research.md` saved | Done 2026-11-29 — proof: `docs/plans/contractor-site/research.md` |
| 3 Homepage desktop design | `homepage.md`, `getting-leads.md` | full homepage at 1440 in `design.pen` | 2 | Jafar approves the whole page | Done 2026-11-30 — proof: `design.pen` frame "Home — desktop 1440 · review v3 (open hero)" |
| 4 Plan approval | all topics | approved core, sections, page list, lead rules | 3 | Jafar's yes saved in `NOW.md` | Homepage approved 2026-11-30; core and page list wait |
| 5 Homepage phone design | `homepage.md` | homepage at 390, sticky bar, form on phone | 3 | Jafar approves the phone page | Done 2026-11-30 — proof: `design.pen` frame "Home — mobile 390 · v3" |
| 6 Tokens and fonts | `design-system.md` | `design.pen` variables into `critical.css`, fonts in `public/fonts` | 3 | build passes; tokens match the design | Done 2026-11-30 — colours, `--fs-2xsm`/`--fs-3xsm`, `--color-tertiary-light` in `critical.css`; fluid tokens and fonts already matched |
| 7 Homepage build | `homepage.md`, `section-content.md`, `design-system.md`, `getting-leads.md` | Header, Footer, all sections, data in `trades/plumbing/data/` | 5, 6; Jafar chose to build before 4 (2026-11-30) | both builds pass; 1440 and 390 match the design; form works without JavaScript | Built 2026-11-30; Jafar: "good building" (2026-11-30). Map stays still pins until 7b; [note](parts/7-homepage-build.md) |
| 7b Real map | `homepage.md` § Still open, `meeting-notes.md` 2026-11-30 and 2026-12-01 | markers and their animation redrawn for the real map in `design.pen`; built as the `.areas` section module (`interaction.js`), `pin` x/y in `areas.js` becoming coordinates | 7 | Jafar approves; no first-screen cost; photo shows without JavaScript | Ready: Leaflet + OpenStreetMap tiles (MapTiler or Stadia, free key), one office, each served town a pin (Jafar, 2026-12-01). Still-pin storyboard frame "Service areas — pin animation (7b)" reusable for timing |
| 8 Service page | `site-pages.md`, `inner-pages.md` | design of `/services/` and one service page, 1440 then 390 | 7 | Jafar approves both widths | Designed 2026-12-01 — proof: `design.pen` frames "Service — … (Water heaters)" and "Services list — …" at 1440 and 390; build in 13b; [note](parts/8-service-page.md) |
| 9 Town page | `site-pages.md`, `inner-pages.md` | design of one town page | 7 | Jafar approves both widths | Designed 2026-12-01 — proof: `design.pen` frames "Town — … (Chatham)" at 1440 and 390; no `/areas/` page (Jafar, 2026-12-01); build in 13b; [note](parts/9-town-page.md) |
| 10 About, reviews, our work | `site-pages.md`, `inner-pages.md` | three pages designed, one per session | 7 | Jafar approves each at both widths | Done 2026-12-01 — proof: `design.pen` About, Reviews and Our work frames at 1440 and 390 (`e9c0be5`); notes for 13b: [About](parts/10-about.md), [Our work](parts/10-our-work.md) |
| 11 Offers, contact, thank-you | `site-pages.md`, `getting-leads.md`, `inner-pages.md` | three pages designed | 7 | Jafar approves each | Contact (claimed) and Offers started by another agent 2026-12-01: drafts "Contact — desktop 1440 · v1", "Offers — desktop 1440 · v1" in `design.pen` |
| 12 Blog | `site-pages.md`, `inner-pages.md` | blog list and post template designed | 7 | Jafar approves | Claimed by another agent 2026-12-01 |
| 13 Legal and 404 | `site-pages.md`, `inner-pages.md` | privacy, terms, accessibility, 404 designed | 7 | Jafar approves | Not started |
| 13b Build inner pages | `inner-pages.md`, each page's topic, [About note](parts/10-about.md), [Our work note](parts/10-our-work.md), [service note](parts/8-service-page.md), [town note](parts/9-town-page.md) | every designed page built; start from the About stash | 8–13 | both builds pass; 1440 and 390 match the designs; every service and town in data has its page | Waits for 8–13 |
| 14 Launch checks | plan core | titles, structured data, speed budget, demo build | 13b | `npm run build` and `build:demos` pass with no warnings; inline CSS under 14 KB | Not started |
