# 11 — Offers & financing page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Offers & financing), `section-content.md` (§ Offers & financing), `getting-leads.md`
**Stage:** Design done 2026-12-01 (1440 and 390); build waits for part 13b
**Code:** `main`
**Done when:** designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "Offers — desktop 1440 · v1" (`DdrV7`, x 26000) and "Offers — mobile 390 · v1"
(`WVm6f`, x 30000)

## Steps

- [x] Sections and the ticket layout agreed (`meeting-notes-2.md`, 2026-12-01)
- [x] Desktop 1440 approved 2026-12-01
- [x] Phone 390 approved 2026-12-01
- [x] Contact and Blog frames: same footer fix and platform logos (done 2026-12-01)
- [ ] Build in 13b

## Next

Nothing until 13b. Contact and Blog frames now match (footer copied from Offers, G logo in the band and the
final call to action). A new frame copied from an older page must take the Offers footer and logos the same way.

## Notes

- Data the build needs in every trade's `offers.js`: per coupon a `terms` list; under `financing` the three steps,
  the example jobs (name, price, per month), the lender's name and its footnote. `reviews.js`: a platform per review.
- The QuoteForm on this page gets a "Your offer" field (a dropdown of current coupons, chosen by "Claim offer"), the
  title "Claim your offer in 60 seconds" and the button "Claim my offer". On phones the chosen offer shows on two
  lines, so the visible box is drawn over a hidden native dropdown.
- Made-up facts the client must confirm: the coupon terms (old heater hauled free, 65 and over, up to $100, sewer
  line replacement excluded), the soft credit check, the example prices ($1,068, $3,600, $4,800), "same day and
  same flat price" when financed, and the band's "$0 trip fee".
