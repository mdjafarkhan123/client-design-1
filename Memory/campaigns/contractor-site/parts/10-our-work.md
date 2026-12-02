# 10 — Our work page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Our work), `section-content.md` (§ Our work)
**Stage:** Built and checked 2026-12-02 (`518bbfa`); waiting for Jafar's approval at desktop
**Code:** `main`
**Done when:** built and matching the design at 1440 and 390 (done); Jafar approves
**Read next:** `design.pen` frames "Our work — desktop 1440 · v1" (`IrB6S`), "Our work — mobile 390 · v1"
(`j8mth`), desktop viewers (`D90Hnu`, `wElF7`) and phone viewers (`qsOBs`, `OLT7y`)

## Steps

- [x] Sections agreed and the service filter kept (meeting notes 2026-12-01)
- [x] Desktop 1440 approved 2026-12-01: one Projects section after the hero, videos first; photo cards are
  before/after sliders; any card opens one viewer
- [x] Phone 390 and phone viewer approved 2026-12-01 (commit `e9c0be5`)
- [x] Built 2026-12-02 (`518bbfa`): `src/pages/our-work.astro`, `code/modules/projects.js`,
  `styles/pages/our-work/`, `trades/plumbing/data/work-page.js`; checked at 1440 and 390, filters, show more,
  viewer and no-JS tested
- [ ] Jafar approves at desktop

## Next

Show Jafar `/our-work/` at desktop. On approval mark it done in the 13b note and delete this note, moving the
Notes a later part needs.

## Notes

- Jafar's open option: if Featured job feels like a repeat of the grid, drop it (suggested 2026-12-01, not decided).
- Made-up facts the client must confirm: every job's price and time, the featured job's $3,450, 5 hours and
  warranty, and the filter counts (28, 4, 24).
- Built from `work.js`: each job has title, problem, fix, time, price and an optional `before` (cards with one
  sort first); each video has services, towns, text, kind, length. Featured job copy is in `work-page.js`.
- Filter counts come from the data (12 projects now), not the design's 28. Made-up job facts (2026-12-02: six
  jobs got details, repipe and drain jobs added) need the client's confirmation like the others.
- The sliders reuse the homepage `work__compare` classes and `setUpCompare` (exported from `work.js`).
  Suggested to Jafar, not decided: a shared before/after component (homepage, cards, Featured job).
