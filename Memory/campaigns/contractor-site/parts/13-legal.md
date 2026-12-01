# 13 — Legal pages, then 404

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `site-pages.md`
(§ Legal, Not found), `inner-pages.md` § 2, `DesignPreference.md` § General rules
**Stage:** Design — Legal approved 2026-12-01 (desktop only); 404 next
**Code:** `main`
**Done when:** Legal (one template for privacy, terms, accessibility) and 404 approved at 1440. No phone designs
for these two (Jafar, 2026-12-01); the build makes their phone layout.
**Read next:** `design.pen` frame "Legal — desktop 1440 · v2 (document style · Privacy policy)" (`ycGFS`, x 39640)

## Steps

- [x] Legal v2 drawn as a real legal document and approved; v1 deleted
- [ ] 404 at 1440, right of the legal frame (about x 41280): must look like a real "page not found"; links home,
  to services, and to call

## Next

Design the 404 desktop: show Jafar its section list, draw it, ask for approval. Then part 13 is done and 13b
(build every page) starts.

## Notes

- Legal v2: header; light title area (breadcrumbs, plain H1 with no accent word, effective and updated dates,
  tabs Privacy · Terms · Accessibility); white document (numbered Contents that stays in view, 260 px; one 760 px
  text column, 16 px text, numbered H2s, bullet lists; 10. Contact us as an address block); footer. No hero,
  band, buttons or final call to action.
- Legal on phones (build): the three tabs fit in one row at 14 px; Contents becomes one closed dropdown above the
  text (as in the blog post phone frame `cHbkO`); dates on two lines.
- Made-up facts for the client to confirm: records kept up to 7 years, unbooked requests deleted after 2 years,
  reply within 30 days, texts about the job only with "Reply STOP", cookie use, under-13 line. Each client needs
  a real policy checked for their state.
- Build (13b): text in `trades/<trade>/data/legal/<page>.js` per trade; Contents links to H2 ids.
