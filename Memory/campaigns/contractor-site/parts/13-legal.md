# 13 — Legal pages (then 404)

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `site-pages.md`
(§ Legal, Not found), `inner-pages.md` § 2, `DesignPreference.md` § General rules
**Stage:** Design — Legal desktop v2 drawn 2026-12-01, waiting for Jafar's approval
**Code:** `main`
**Done when:** Legal (one template for privacy, terms, accessibility) and 404 approved at 1440 and 390
**Read next:** `design.pen` frame "Legal — desktop 1440 · v2 (document style · Privacy policy)" (`ycGFS`, x 39640)

## Steps

- [x] Legal sections agreed; v1 drawn (`X2ql6F`, x 38000): inner-page frame. Jafar: it "looks like a regular page"
- [x] v2 drawn as a real legal document (rule now in `DesignPreference.md` § General rules)
- [ ] Jafar approves v2 desktop, then delete v1 (`X2ql6F`)
- [ ] Draw Legal at 390 (right of v2, about x 41280)
- [ ] 404: one page per session; must look like a real "page not found"; show its section list first

## Next

Ask Jafar: "Is the legal page v2 (document style) approved for desktop?" On yes, delete v1 and draw 390: title
area, the three legal tabs (two fit in a row at most: use a dropdown or swipe row), Contents as one collapsed
dropdown above the text, then the text and the address block, footer.

## Notes

- v2 layout: header; light title area (breadcrumbs, plain H1 with no accent word, effective and updated dates,
  tabs Privacy · Terms · Accessibility); white document (numbered Contents that stays in view, 260 px; one 760 px
  text column, 16 px text, numbered H2s, bullet lists; 10. Contact us as an address block); footer. No hero,
  band, buttons or final call to action.
- Made-up facts for the client to confirm: records kept up to 7 years, unbooked requests deleted after 2 years,
  reply within 30 days, texts about the job only with "Reply STOP", cookie use, under-13 line. Each client needs
  a real policy checked for their state.
- Build (13b): text in `trades/<trade>/data/legal/<page>.js` per trade; Contents links to H2 ids.
