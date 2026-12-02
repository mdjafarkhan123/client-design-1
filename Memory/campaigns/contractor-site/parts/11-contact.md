# 11 — Contact page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Contact), `getting-leads.md` (§ Message form)
**Stage:** Built and checked 2026-12-02 (`0963483`); **Waiting to merge**, then Jafar's approval at desktop
**Code:** branch `contact-page`, folder `.worktrees/contact`
**Done when:** built and matching the design at 1440 and 390 (done); merged into `main`; Jafar approves
**Read next:** `design.pen` frames "Contact — desktop 1440 · v1" (`giiW1`, x 22500) and "Contact — mobile 390 ·
v1" (`QY8Wh`, x 24140)

## Steps

- [x] Sections approved 2026-12-01; the quote form swapped for a message form with photos (Jafar, unasked)
- [x] Desktop and phone approved 2026-12-01 (commit `befcba7`)
- [x] Built 2026-12-02 (`0963483`): `src/pages/contact.astro`, `code/modules/messageform.js`,
  `styles/pages/contact/`, `trades/plumbing/data/contact-page.js`, `contactQuestions` in `questions.js`, PageHero
  `text` prop; checked at 1440 and 390, photo picker and no-JS send tested
- [ ] Merge into `main`: blocked 2026-12-02 by the Offers agent's uncommitted edits in `public/sprite.svg` and
  `src/code/interaction.js`, which this commit also changes
- [ ] Jafar approves at desktop

## Next

When the Offers agent has committed: from the main folder claim `--area main-integration`, update the branch
from main (in the copy: `git merge main`; keep both sides of Memory conflicts; sprites and `interaction.js` may
need both sides), build and check `/contact/` again, merge, remove the copy and branch (copies.md), release both
claims. Then show Jafar `/contact/` at desktop.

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
