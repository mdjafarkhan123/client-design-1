# 11 — Thank-you page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `site-pages.md`
(§ Thank you), `getting-leads.md` (§ After sending)
**Stage:** Built 2026-12-02 (`784734d`), checked at 1440, 390 and 360; waits for Jafar's look at desktop
**Code:** `main`
**Done when:** designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "Thank-you — desktop 1440 · v1" (`wmagT`, x 31000) and "Thank-you — mobile 390 ·
v1" (`i8iGFH`, x 32640)

## Steps

- [x] Desktop and phone approved 2026-12-01 (`meeting-notes-2.md`)
- [x] Built in 13b (`784734d`): plain page first; `thankyou.js` adds the name, phone and sent fields from the address
- [ ] Jafar approves at desktop

## Next

Show Jafar at `http://localhost:4321/thank-you/?name=Sarah+Jones&phone=5551234567&service=Water+heater+repair&when=today&zip=07928`
and plain at `/thank-you/`. Decisions to confirm with him: a non-24/7 trade keeps the dark strip with a ringing
phone and office hours; "When" shows the form's labels ("Today"), not the design's "As soon as possible".

Proposed later (`crm-website-forms.md`): read the sent fields from the browser's session storage, saved by the
form on submit, instead of the address, so phone numbers stay out of addresses and analytics.

## Notes

- Made-up facts the client must confirm: text back within 15 minutes, 7am–9pm; a plumber answers day and night;
  "Sarah", the service, ZIP and phone shown are sample form data.
- Footer copied from the Offers frames (wrapping links, platform logos).
