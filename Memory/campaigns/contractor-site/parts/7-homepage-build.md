# 7 — Homepage build

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `homepage.md`,
`section-content.md`, `design-system.md`, `getting-leads.md`
**Stage:** Building
**Code:** `main`
**Done when:** both builds pass; 1440 and 390 match the design; form works without JavaScript
**Read next:** `design.pen` frames "Home — desktop 1440 · review v3 (open hero)" (`bjGy3`) and "Home — mobile 390 ·
v3" (`mQpub`), the next section's node; read it with `execute` + `Get`, icons are Lucide names.

## Steps

- [x] Announcement bar, sticky header with Services/Areas dropdowns (`Header.astro`)
- [x] Hero, review-sites band, quote form (`QuoteForm.astro`), rating chip (`RatingBadge.astro`)
- [x] Phone sticky bar (`Footer.astro`, `stickybar.js`)
- [ ] Services — it must leave room top-right for the form card, which hangs 166px into it at 1440
- [ ] Why choose us, How it works, Reviews, Our work, Offers, About, Service areas (after 7b), FAQ, Tips, final CTA
- [ ] Footer to the design (starter footer still shows)

## Next

Build the Services section from `QDhuH` (desktop) and `UBpqE` (phone): copy and prices are already in
`trades/plumbing/data/services.js`; add a `photo` per service and the photos from `design-images/`.

## Proof

- Screenshots at 1440 and 390 (Playwright headless, `npx astro preview`): hero, band, form match the design;
  dropdown opens on hover and from its button; sticky bar hides while the hero call button or form shows.

## Notes

- Menu links point at the inner pages (`/services/…`, `/areas/…`, `/about/`…), which 404 until parts 8–13. The form
  sends to `/thank-you/` (GET) until a client's `leadWebhookUrl` is set; that page comes in part 11.
- The dropdown panels and the phone menu are not in `design.pen`; they use the card style of the form.
