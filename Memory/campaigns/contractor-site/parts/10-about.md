# 10 — About page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `site-pages.md`,
`design-system.md`
**Stage:** Design
**Code:** `main`
**Done when:** Jafar approves the About page at 1440 and 390, then it is built and both builds pass
**Read next:** `design.pen` frame "About — desktop 1440 · v1" (`tunIG`), at x 5510 right of the phone homepage

## Steps

- [x] Desktop 1440 drawn 2026-11-30: header (About in teal), photo hero with breadcrumbs and a stats strip, Our
  story (owner photo, letter, signature, 2015–2026 timeline), Six promises (background), Meet the team (4 people),
  Licensed & insured (dark, 4 credentials, "Verify our license"), Reviews naming the plumber, In the community,
  final call to action and footer copied from the homepage
- [ ] Jafar reviews the desktop page
- [ ] Phone 390 frame
- [ ] Build: `src/pages/about.astro`, copy in `trades/plumbing/data/about.js`; the inner hero and breadcrumbs go in
  `pages/inner/critical.css` (shared with later inner pages)

## Next

Ask Jafar to review "About — desktop 1440 · v1" as a whole page; apply his comments to that frame, then draw 390.

## Notes

- Sections that a trade may lack (community, timeline, credentials it does not hold) must render nothing when their
  data is empty, as the core requires; check this when building.
- Generated photos show made-up company names on shirts and signs ("Citywide", "Flores", "A-1"); placeholders only,
  replaced by the client's photos. Regenerate if Jafar finds them distracting.
- Placeholder facts a client must confirm: timeline years and events, team names and roles, $2M insurance, BBB
  since 2017, community work, Yelp/Angi scores, the three reviews.
- The homepage footer's Services column clips a link in `design.pen` (copied here too); the built footer is fine.
