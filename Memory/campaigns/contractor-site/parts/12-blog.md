# 12 — Blog

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` § Blog, `design-system.md`
**Stage:** Design — list done, post page next
**Code:** `main`
**Done when:** blog list and post page approved at 1440 and 390 (build in 13b)
**Read next:** `design.pen` frames "Blog — desktop 1440 · v1" (`KWwgL`, x 27640) and "Blog — mobile 390 · v1"
(`h3AuAJ`, x 29280); homepage "Tips & guides" (`AA6tt`) for the post card

## Steps

- [x] Blog list desktop 1440 approved 2026-12-01 (no banner inside the list)
- [x] Blog list phone 390 approved 2026-12-01 (latest guide boxed)
- [ ] Post page `/blog/<post>/`: show Jafar the section list, then 1440, then 390 (new session)
- [ ] Build in 13b

## Next

Show Jafar this proposed post-page list (2026-12-01, not yet approved), then draw it at x 30920 or further right:

1. S2 hero, long-title variant (two lines); band: author, updated date, read time, "Checked by a licensed plumber".
2. Article (new, white): table of contents that stays in view, text with photos and tip boxes, a call to action box
   in the text ("Water heater acting up? We can check it today"), author box at the end.
3. Related guides (homepage Tips & guides, light green).
4. Final call to action, footer.

Use the featured post "Tank or tankless: which water heater fits your home?" (photo `generated-3.png`).

## Notes

- Open question for Jafar: box the desktop latest guide too, so it matches the phone? Unasked answer: desktop stays
  as approved.
- Category chips are links to category lists (`/blog/category/…`), so filtering works without JavaScript; the
  build needs those list pages. On phones the chip row scrolls to the screen edge.
- The list's section heading is not drawn; the build needs a visually hidden `h2` ("All guides").
- Invented facts for the client: author "Mike Reyes, master plumber, 18 years", 38 guides, post titles and dates.
