# 12 — Blog

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` § Blog, `design-system.md`
**Stage:** Designed — kept as the build note for 13b
**Code:** `main`
**Done when:** blog list and post page approved at 1440 and 390 (build in 13b)
**Read next (13b):** `design.pen` frames "Blog — desktop 1440 · v1" (`KWwgL`), "Blog — mobile 390 · v1" (`h3AuAJ`),
"Blog post — desktop 1440 · v1 (Tank or tankless)" (`sppaO`, x 34000), "Blog post — mobile 390 · v1" (`hlNDe`, x 35640)

## Steps

- [x] Blog list desktop and phone approved 2026-12-01
- [x] Post page desktop and phone approved 2026-12-01 (`d3636ce`)
- [ ] Build in 13b

## Notes for the build

- List: category chips are links to category lists (`/blog/category/…`), so filtering works without JavaScript; on
  phones the chip row scrolls to the screen edge and the latest guide sits in a light green box. Its section heading is not drawn: add a visually hidden `h2`
  ("All guides").
- Post page, filled in by code, not by the writer: contents list from the post's H2s, read time, the call box after
  the second H2 (copy shared by all posts, in `sections.js`), author box from an authors list, related guides
  (same category first, three).
- Desktop contents column stays in view while reading (sticky), current heading highlighted; the "Not sure which
  fits?" call box under it is desktop only. Phone: contents folded into an "On this page" bar that opens the list.
- Post body blocks: short answer box, photo pair with captions, comparison table (phone: row name above its two
  values), two checklists, tip box. Each post's text needs a format the UCRM CMS can edit:
  `docs/plans/contractor-site/cms-needs.md`; decide the format in 13b with an ADR.
- Invented facts for the client: author "Mike Reyes, master plumber, 18 years", "more than 2,000 water heaters",
  38 guides, post titles and dates, the price ranges, lifespans and "about 20% lower" running cost in the table,
  "Same-day visits, 7 days a week".
