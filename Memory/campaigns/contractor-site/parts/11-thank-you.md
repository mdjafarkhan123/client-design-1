# 11 — Thank-you page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `site-pages.md`
(§ Thank you), `getting-leads.md` (§ After sending)
**Stage:** Design done 2026-12-01 (1440 and 390); build waits for part 13b
**Code:** `main`
**Done when:** designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "Thank-you — desktop 1440 · v1" (`wmagT`, x 31000) and "Thank-you — mobile 390 ·
v1" (`i8iGFH`, x 32640)

## Steps

- [x] Desktop and phone approved 2026-12-01 (`meeting-notes-2.md`)
- [ ] Build in 13b

## Next

Nothing here until 13b. Then build from the frames above:

- Not the inner-page frame: no `PageHero`, band or `CallToAction`. One section, then the footer. Header marks no
  menu item as current. `noindex`.
- Every form (hero quote form, service and town forms, contact message form) sends to `/thank-you/` with GET until
  a client's `leadWebhookUrl` is set. The page reads the first name and the sent fields from the URL when it loads: with no fields, the heading is "Thank you!" and the "What you sent us" card hides. Plan how the page
  shows them without JavaScript (server or edge rendering, or a small script with the plain version as the
  fallback); ask Jafar if it needs a choice.
- The contact message form has no service, when or ZIP fields; the card shows only the fields that came.
- Phone order: confirmation, What happens next, emergency strip, What you sent us, back link. The emergency strip
  shows only for trades with 24/7 service (`getting-leads.md` § Emergency trades); without it, a plain Call row.
- All copy goes in `trades/<trade>/data/thank-you.js` (create it in every trade).

## Notes

- Made-up facts the client must confirm: text back within 15 minutes, 7am–9pm; a plumber answers day and night;
  "Sarah", the service, ZIP and phone shown are sample form data.
- Footer copied from the Offers frames (wrapping links, platform logos).
