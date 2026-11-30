# 10 — About page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`, `site-pages.md`
(§ About, § Reusing homepage sections), `design-system.md`
**Stage:** Design
**Code:** `main`
**Done when:** Jafar approves the About page at 1440 and 390, then it is built and both builds pass
**Read next:** `design.pen` frame "About — desktop 1440 · v1" (`vptPh`), at x 5510 right of the phone homepage

## Steps

- [x] Section list and reuse agreed 2026-11-30 (Jafar deleted the earlier v1 and asked to plan sections first)
- [x] Desktop 1440 redrawn 2026-11-30: header (About in teal); page hero laid out like the homepage hero (Jafar, 2026-11-30: bottom fade only, text low, stats in a green band
  under the photo where home has logos; team photo `about-0`, breadcrumbs, 2
  chips, Call / Get a free quote / Text); Our story (owner `about-1`, letter, signature, 2015–2026
  timeline); Why choose us (copied from home); Meet the team (`about-3/4/5/2`, "ask for them by name" row);
  Licensed & insured (dark, 4 credentials, Verify our license); Reviews (copied from home, light variant); final
  call to action and footer (copied from home)
- [x] Page hero chosen 2026-11-30: S2 centred subpage banner ([inner-pages.md](../../../../docs/plans/contractor-site/inner-pages.md))
- [x] S2 put into the About frame 2026-11-30 (hero 440 + green band with rating and facts)
- [x] DesignPreference.md checks drawn 2026-11-30 in "Page hero — variants": long blog title (2 lines, still 440),
  no photo (solid dark, 360), service page with the form as F1 (text left, homepage form right) or F2 (centred, form
  in one row, hero 540)
- [ ] Jafar picks F1 or F2 and reviews the About desktop page
- [ ] Phone 390 frame
- [ ] Build: components `PageHero`, `WhyUs`, `Reviews` (variant prop), `CallToAction` (approved); `src/pages/about.astro`,
  copy in `trades/plumbing/data/about.js`; inner hero in `pages/inner/critical.css`

## Next

Ask Jafar: F1 or F2 for service pages (phone is the same for both: the form stacks under the hero); then his
comments on "About — desktop 1440 · v1"; apply them, then draw 390.

## Notes

- Sections a trade may lack (timeline, credentials it does not hold) render nothing when their data is empty.
- Generated photos show made-up company names on shirts and signs ("Citywide", "Mike's", "Mark's", "Flores",
  "River City"); placeholders until the client's photos.
- Placeholder facts a client must confirm: timeline, team names and roles, $2M insurance, workers' comp, BBB since
  2017, licence expiry; on the hero checks: 312 water heater reviews, "From $189" repair visit, same-day repairs.
- Review cards in the homepage frame have a fixed 272 px height that clips the first quote; the About copy uses 300.
