# 9 — Town page and areas list

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Town page, § Areas list)
**Stage:** Design — town page done 2026-12-01; `/areas/` next
**Code:** `main`
**Done when:** both pages designed at 1440 and 390, then built in 13b with both builds passing
**Read next:** `design.pen` frames "Town — desktop 1440 · v1 (Chatham)" (`aRclp`), "Town — mobile 390 · v1
(Chatham)" (`GrOyF`); homepage Service areas (`ObHcB`, phone `TX4Cg`)

## Steps

- [x] Town page (Chatham) approved at 1440 and 390, 2026-12-01
- [ ] `/areas/` designed at 1440, then 390 (one page, one session)
- [ ] Build both in 13b

## Next

Design `/areas/`. Follow `inner-pages.md` § 1: write who lands there and why, then show Jafar the section list
before drawing. `site-pages.md` holds only "map and every town as a card, grouped by region". Reuse the town page's
pieces (Service areas map, the F2 or S2 hero) and leave out the phone sticky bar. Draw new frames to the right of
`GrOyF` (x ≈ 16230).

## Notes for the build

- New data per town in `areas.js`: the town's own text, neighbourhoods, ZIP codes, drive time, trip fee line, what
  we fix most, its plumber (name, photo, line), band facts (review count, jobs done), FAQ ids. Reviews and jobs get
  a town tag. Reviews section falls back to all reviews when the town has fewer than 3; Our work hides when none.
- The town's own text is required: pages differing only in the name read to Google as doorway pages.
- Nearby towns: the current town gets the "You're here" tag (primary text, not a link) and a primary map label;
  the phone map shows the office pin plus the current town's pin.
- Services on the town page is the homepage section (white on desktop, light green on phone), not the service
  page's "You're here" variant.
- Ask Jafar before making the local section a component.
- Photos: `design-images/town-0.png` (street hero), `town-1.png` (local plumber).
- Placeholder facts for the client: 41 Chatham reviews; 25 min; 140+ jobs; "2 plumbers near Chatham today"; Dave
  Miller (lives in Chatham, 9 years); no extra trip fee; neighbourhoods Chatham Village, Lake Victoria,
  Breckenridge, Walnut Hills, Elm Haven; ZIP 62629; "new builds south of Route 4"; hard water and 1970s galvanized
  pipes; reviews by Karen T., Mark & Jen D., Tom B.; the Chatham FAQ questions.
