# 11 — Contact page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Contact), `getting-leads.md` (§ Message form)
**Stage:** Built and checked 2026-12-02 (`0963483`), merged into `main`; waiting for Jafar's approval at desktop
**Code:** `main`
**Done when:** built and matching the design at 1440 and 390 (done); Jafar approves
**Read next:** `design.pen` frames "Contact — desktop 1440 · v1" (`giiW1`, x 22500) and "Contact — mobile 390 ·
v1" (`QY8Wh`, x 24140)

## Steps

- [x] Sections approved 2026-12-01; the quote form swapped for a message form with photos (Jafar, unasked)
- [x] Desktop and phone approved 2026-12-01 (commit `befcba7`)
- [x] Built 2026-12-02 (`0963483`): `src/pages/contact.astro`, `code/modules/messageform.js`,
  `styles/pages/contact/`, `trades/plumbing/data/contact-page.js`, `contactQuestions` in `questions.js`, PageHero
  `text` prop; checked at 1440 and 390, photo picker and no-JS send tested
- [x] Merged into `main` 2026-12-02
- [ ] Jafar approves at desktop

## Next

Show Jafar `/contact/` at desktop. On approval mark it done in the 13b note and delete this note, moving the
Notes a later part needs.

## Notes

- Built choices (2026-12-02): each way is one link at every width; without 24/7 the emergency row is a plain
  "Call us" row and the form foot says "Prefer to talk?". The form is in the page, not a component. Name, phone
  and message required. Without a webhook it sends GET to `/thank-you/` (no files); with one, multipart POST.
- Told Jafar, not decided: the phone band shows the Google G only from 768 (as other pages), the phone design
  shows it; the phone hero uses the desktop lead (3 lines, the design's is shorter).
- New made-up facts: text replies 7am–9pm and the new contact FAQ answers.

- Made-up facts the client must confirm: reply the same working day; emails within one business day; 5 files and
  20 MB; office visits Mon–Fri 8am–6pm; the emergency line open on weekends. The homepage FAQ card's "texts
  answered in under 5 minutes" sits beside these.
- The hero reuses the Reviews page photo (`design-images/generated-8.png`); a contact photo can replace it.
