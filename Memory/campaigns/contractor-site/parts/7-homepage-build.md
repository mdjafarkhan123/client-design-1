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
- [x] Services (2026-11-30): emergency call card + photo cards; phone rows; `.eyebrow` label in `base.scss`
- [x] Why choose us (2026-11-30): guarantees, photo with review and owner cards (owner card from 768px)
- [x] How it works (2026-11-30): four step cards; call button from 768px (the sticky bar has it on phones)
- [x] Reviews (2026-11-30): rating summary, cards from `reviews.js` in a scroll-snap row; `reviews.js` module adds
  arrows (768px+) and dots (phones); `.eyebrow--dark` in `base.scss`
- [ ] Our work, Offers, About, Service areas (after 7b), FAQ, Tips, final CTA
- [ ] Footer to the design (starter footer still shows)

## Next

Build "Our work" from `I1A5m` (desktop) and `ZwXVv` (phone); read `section-content.md` for its fallbacks and the
frame `s7fz2` (the job-details variant). Reuse the Reviews swipe-row pattern (scroll-snap list, a module for
controls) for the phone rows. Section labels use the shared `.eyebrow` class; the H2 pattern is `title <span class="marked-text">accent</span>` (see Services in `index.astro`); add `marked-text--line` when the accent starts its own line.

## Proof

Playwright headless at 1440, 900 and 390 (`npx astro preview`); section heights within a few px of the design:
Services 1319/1436, Why 943/1201, How 788/1290, Reviews 871/663 (design 833: the first quote wraps to 5 lines).
Hero, form, dropdown and sticky bar behave as designed; Reviews arrows, dots and no-JS keyboard scroll work.

## Notes

- Menu links point at the inner pages (`/services/…`, `/areas/…`, `/about/`…), which 404 until parts 8–13. The form
  sends to `/thank-you/` (GET) until a client's `leadWebhookUrl` is set; that page comes in part 11.
- Service photos are `images/services/<slug>.jpg` with `photoAlt` in `services.js`. A trade without
  `emergency` shows the photo cards only, three to a row.
- Placeholder copy a client must confirm: How it works step 4 says "monthly payments" (edit it if the client
  offers no financing); the Why choose us review (Laura M.) is placeholder text until real reviews arrive.
- Reviews show the month and year ("Nov 2026"), not "3 days ago" as drawn: a static build would let a relative
  date go stale. Reviews 5–6 (Carlos M., Linda W.) are placeholders added to reach the plan's six cards.
  "Read them all" goes to `rating.url` in `client.js`, or `/reviews/` (part 10) while it is empty.
- The dropdown panels and the phone menu are not in `design.pen`; they use the card style of the form.
