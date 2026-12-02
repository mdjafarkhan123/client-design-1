# 9 — Town page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Town page, the no-`/areas/` line under Menus), the develop skill
**Stage:** Built and checked 2026-12-02; waiting for Jafar's approval at desktop · **Claim:** none
**Code:** `main`, `bc9faa1`, `6741d6b`, `9573d61`
**Done when:** checked against `aRclp` (1440) and `GrOyF` (390) section by section; both builds pass; Jafar
approves at desktop; every town in `areas.js` has its page
**Read next:** `src/pages/areas/[slug].astro`, `src/styles/pages/town/town.scss`, `trades/plumbing/data/town-page.js`

## Steps

- [x] Designed and approved at 1440 and 390, 2026-12-01; no `/areas/` page (Jafar)
- [x] Built `/areas/<town>/` for all 12 towns (`bc9faa1`); `npm run build` passes
- [x] Both builds pass; inline CSS 4.9 KB gzipped (2026-12-02)
- [x] Hero (page hero with the one-row form) matches the design at 1440 and 390 (`6741d6b`)
- [x] Every section checked at 1440 and 390, 2026-12-02 (`9573d61`): town Services head (`Services copy`),
  local chip and card line heights, no serial comma, map labels kept on the map; shared fixes to Offers, Our work,
  Reviews (below). Heights within ~10px except text and fine print
- [ ] Jafar approves at desktop (shown 2026-12-02: http://localhost:4321/areas/chatham/)

## Next

On Jafar's approval, mark 9 done in the roadmap and the 13b note, then delete this note.

## Notes

- Shared changes from the check (`9573d61`), also on home, service and About: Offers 32px coupons→financing and
  fine print at the section gap on phones; Our work 32px slider→strip on phones; Reviews dark sections show the
  Google G before the count (`logoCount` "1,248 reviews"), service and town pages link "Read all reviews";
  `areas__pin--end`/`--end-wide` put a far-right current town's label left of its pin.
- Left as built, told Jafar 2026-12-02: desktop designs omit the Offers fine print (kept: offer terms, +41px);
  phone Our work tiles 200px (home design) vs 224 (town, service designs); Leland Grove's label covers the office
  pin (same height on the map), left for 7b.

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
