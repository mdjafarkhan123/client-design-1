# 10 — About page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`, `site-pages.md`
(§ About, § Reusing homepage sections), `design-system.md`
**Stage:** Design done; build waits for part 13b
**Code:** `main`; started build in `git stash` "About page build, paused 2026-12-01"
**Done when:** About designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "About — desktop 1440 · v1" (`vptPh`, x 5510) and "About — mobile 390 · v1" (`lBUCB`, x 8950)

## Steps

- [x] Sections agreed 2026-11-30: hero (S2), Our story, Why choose us, Meet the team, Licensed & insured, Reviews
  (light), final call to action
- [x] Desktop 1440 approved 2026-12-01
- [x] Phone 390 approved 2026-12-01: Our story as head, owner photo, letter, signature, vertical timeline; team 2 × 2
  without the per-card "Background-checked" line; credentials as one list; Reviews light; buttons full width
- [ ] Reviews page design (next, from 2026-12-01), then Our work page (one per session, part 10)
- [ ] Build in 13b, starting from the stash

## Next

Nothing on About until 13b. In 13b: `git stash list`, then `git stash apply` the About stash, and finish it. Its
state:

- Done: `PageHero`, `WhyUs`, `Reviews` (`variant="light"`), `CallToAction` in `src/components` (Jafar's "continue",
  2026-11-30, approved all four); homepage switched to the last three; their SCSS moved from `home.scss` to
  `pages/sections/sections.scss` (adds `.reviews--light`); hero CSS in `pages/inner/critical.css`; copy moved
  from `home.js` to new `sections.js`; `about.js`; photos in `trades/plumbing/images/about/`; icons file-badge,
  hard-hat, award, external-link, user-round-check in `public/sprite.svg`; `src/pages/about.astro` markup.
- Missing: `src/styles/pages/about/critical.css` (Our story's first rows: it shows on the first screen at 1440
  and 390) and `about.scss` (story, team, licensed); then both builds, the 14 KB check, screenshots at 1440 and 390.
- The stash was never built: expect fixes.

## Notes

- `about.js` `verifyUrl` is a placeholder address; the client's state licence lookup replaces it.
- The light Reviews link uses `--color-primary`, not the design's tertiary, for 4.5:1 contrast.
- `.eyebrow` lives in deferred `base.scss`; the Our story pill on the phone's first screen may shift slightly.
- Sections a trade may lack (timeline, credentials) render nothing when their data is empty.
- Placeholder facts a client must confirm: timeline, team names and roles, $2M insurance, workers' comp, BBB since
  2017, licence expiry; on the hero checks: 312 water heater reviews, "From $189" repair visit, same-day repairs.
- Generated photos show made-up company names on shirts and signs; placeholders until the client's photos.
