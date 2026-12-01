# 10 — Our work page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Our work), `section-content.md` (§ Our work)
**Stage:** Design done 2026-12-01 (1440 and 390); build waits for part 13b
**Code:** `main`
**Done when:** designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "Our work — desktop 1440 · v1" (`IrB6S`), "Our work — mobile 390 · v1"
(`j8mth`), desktop viewers (`D90Hnu`, `wElF7`) and phone viewers (`qsOBs`, `OLT7y`)

## Steps

- [x] Sections agreed and the service filter kept (meeting notes 2026-12-01)
- [x] Desktop 1440 approved 2026-12-01: one Projects section after the hero, videos first; photo cards are
  before/after sliders; any card opens one viewer
- [x] Phone 390 and phone viewer approved 2026-12-01 (commit `e9c0be5`)
- [ ] Build in 13b

## Next

Nothing here until 13b. Then build from the frames above. Phone differences: All/Videos/Photos switch full width;
service chips become one "Show: All services" dropdown; cards one per row, first 6 in grid order, then "Show
more"; Featured job stacked as heading, slider, details, buttons full width; phone viewer is full-screen dark,
media full width, "Swipe for the next project", no thumbnails, quote button at the bottom, video controls without
the full-screen button.

## Notes

- Jafar's open option: if Featured job feels like a repeat of the grid, drop it (suggested 2026-12-01, not decided).
- Made-up facts the client must confirm: every job's price and time, the featured job's $3,450, 5 hours and
  warranty, and the filter counts (28, 4, 24).
- Data the build needs in `work.js`: per job a before (optional) and after photo, service, town, title,
  problem, fix, time, price; per video a service, town, one-line description and kind. Videos sort first.
- The three "before" photos are `design-images/work-0.png` to `work-2.png`. Pencil saves generated images in the
  project root with names like `generated-1.png` that clash with `design-images/`: move and rename them.
- Video cards no longer repeat the length in the footer; it stays on the poster.
