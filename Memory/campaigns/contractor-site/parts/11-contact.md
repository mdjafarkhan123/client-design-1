# 11 — Contact page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Contact), `getting-leads.md` (§ Message form)
**Stage:** Design done 2026-12-01 (1440 and 390); build waits for part 13b
**Code:** `main`
**Done when:** designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "Contact — desktop 1440 · v1" (`giiW1`, x 22500) and "Contact — mobile 390 ·
v1" (`QY8Wh`, x 24140)

## Steps

- [x] Sections approved 2026-12-01; the quote form swapped for a message form with photos (Jafar, unasked)
- [x] Desktop and phone approved 2026-12-01 (commit `befcba7`)
- [ ] Build in 13b

## Next

Nothing here until 13b. Then build from the frames above:

- The message form is a new form, not a `QuoteForm` variant; ask Jafar before making it a component (one page
  uses it).
- It posts as `multipart/form-data` and works without JavaScript; the client's lead endpoint must accept files,
  or a form service stores them (`getting-leads.md`).
- Phone differences: ways to reach us come before the form, each row one link with a round button (filled phone
  on the emergency row, arrows on the rest); topic choices 2 × 2; name, phone and email stacked; the attach area
  reads "Take or add photos"; band label "Same day replies".
- Header marks Contact as current. Service areas and FAQ reuse the homepage sections; the FAQ takes contact
  questions from `questions.js`.

## Notes

- Made-up facts the client must confirm: reply the same working day; emails within one business day; 5 files and
  20 MB; office visits Mon–Fri 8am–6pm; the emergency line open on weekends. The homepage FAQ card's "texts
  answered in under 5 minutes" sits beside these.
- The hero reuses the Reviews page photo (`design-images/generated-8.png`); a contact photo can replace it.
