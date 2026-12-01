# 10 — Our work page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Our work), `section-content.md` (§ Our work)
**Stage:** Design: desktop approved 2026-12-01, phone next
**Code:** `main`
**Done when:** Our work designed at 1440 and 390 and Jafar approves both; built in 13b
**Read next:** `design.pen` frames "Our work — desktop 1440 · v1" (`IrB6S`, x 18460) and the two viewer frames
below it, "Our work — viewer open · photo / video" (`D90Hnu`, `wElF7`)

## Steps

- [x] Sections agreed and the service filter kept (meeting notes 2026-12-01)
- [x] Desktop 1440 approved 2026-12-01 after Jafar's changes: videos and photos in one Projects section right
  after the hero, videos first; photo cards are full before/after sliders; any card opens one viewer
- [ ] Phone 390, with the viewer on a phone (next session)
- [ ] Then the next page: Offers & financing (part 11)

## Next

Draw "Our work — mobile 390 · v1" at x 20100, y 0 (the desktop + 1640, as on other pages), copying the header,
S2 hero, 2 × 2 band, final call to action and footer from "Reviews — mobile 390 · v1" (`u2Q46F`). No sticky bar.
Phone: the All/Videos/Photos switch full width; the service chips become one "Show: All services" dropdown
(at most two chips in a row); cards one per row; Featured job stacked (slider, then details). Then draw
the viewer at 390: full-screen dark, media full width, swipe between projects, caption and quote button
below. Show Jafar; on approval commit, then start Offers & financing with its section list.

## Notes

- Jafar's open option: if Featured job feels like a repeat of the grid, drop it (suggested 2026-12-01, not decided).
- Made-up facts the client must confirm: every job's price and time, the featured job's $3,450, 5 hours and
  warranty, and the filter counts (28, 4, 24).
- Data the build needs in `work.js`: per job a before (optional) and after photo, service, town, title,
  problem, fix, time, price; per video a service, town, one-line description and kind. Videos sort first.
- The three "before" photos are `design-images/work-0.png` to `work-2.png`. Pencil saves generated images in the
  project root with names like `generated-1.png` that clash with `design-images/`: move and rename them.
- Video cards no longer repeat the length in the footer; it stays on the poster.
