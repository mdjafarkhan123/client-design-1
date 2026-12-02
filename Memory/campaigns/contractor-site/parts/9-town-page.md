# 9 — Town page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Town page, the no-`/areas/` line under Menus), [13b note](13b-build.md) § Rules
**Stage:** Building in 13b, from 2026-12-01: built; hero checked 2026-12-02, other sections not yet
**Code:** `main`, `bc9faa1`
**Done when:** checked against `aRclp` (1440) and `GrOyF` (390) section by section; both builds pass; Jafar
approves at desktop; every town in `areas.js` has its page
**Read next:** `src/pages/areas/[slug].astro`, `src/styles/pages/town/town.scss`, `trades/plumbing/data/town-page.js`

## Steps

- [x] Designed and approved at 1440 and 390, 2026-12-01; no `/areas/` page (Jafar)
- [x] Built `/areas/<town>/` for all 12 towns (`bc9faa1`); `npm run build` passes
- [x] Both builds pass; inline CSS 4.9 KB gzipped (2026-12-02)
- [x] Hero (page hero with the one-row form) matches the design at 1440 and 390 (`6741d6b`)
- [ ] Check against the design at 1440 and 390, section by section, and fix differences
- [ ] Show Jafar at desktop; on approval mark 9 done (claim released 2026-12-02; claim the part again first)

## Next

Screenshot Jafar's port 4321 `/areas/chatham/` at 1440 and 390 (13b Rules) beside the exported design sections
(`Export` each child of `aRclp` and `GrOyF`). Look hardest at: the new local section (`Ao5qX`, phone
`kQLho`: photo 560×640, plumber card from the photo's middle to 40px past its edge, 38px above its foot; phone card
overlaps the photo by 64px), Services white on desktop and light green on phones (`tint-phone`), the "You're here"
tag and map label in Nearby towns (`HJHdy`, `oHC8d`). The hero is done.

## Notes

- How it is built: each town's facts and own text are its `page` in `areas.js` (`driveMinutes`, `jobs`,
  `reviewCount`, `nearby`, `text`, `neighbourhoods`, `zips`, `tripFee`/`tripFeeTitle`, `fixMost`, `plumber`,
  optional `questions`, `photo`); words built from them are in `town-page.js`. Reviews match by `town` name
  (all reviews when fewer than 3); jobs by `towns` slugs in `work.js`; Our work is hidden when the town has none.
- Shared changes: `Reviews town`, `OurWork town`, `ServiceAreas current` + `copy`, `QuoteForm availability`,
  `Services variant="tint-phone"` (light green below 992px). Menu Areas goes to `/#service-areas` with
  `section: "/areas/"` so Header still marks it current.
- New tokens `--shadow-lg`, `--shadow-md` in `critical.css` (code only: `design.pen` variables cannot hold
  shadows). New sprite icon `receipt`.
- Decisions to confirm with Jafar: Dave Miller's line reads "9 years with us" (design: "with Acme"), so the
  text survives a rename; other towns' plumbers are the About team with their photos; the map label reads
  "Chatham · You're here".
- Placeholder facts for the client: every town's text, drive time, jobs, review count, ZIPs, neighbourhoods,
  plumber; Petersburg's $35 trip fee; Chatham's 7 questions.
