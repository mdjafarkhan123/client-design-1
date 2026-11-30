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
- [ ] Reviews, Our work, Offers, About, Service areas (after 7b), FAQ, Tips, final CTA
- [ ] Footer to the design (starter footer still shows)

## Next

Build "Reviews" from `oFTQD` (desktop) and `M2XqO` (phone); phones get a swipe row. Section labels use the shared `.eyebrow`
class; the H2 pattern is `title <span class="marked-text">accent</span>` (see Services in `index.astro`); add `marked-text--line` when the accent starts its own line.

## Proof

- Screenshots at 1440 and 390 (Playwright headless, `npx astro preview`): hero, band, form match the design;
  dropdown opens on hover and from its button; sticky bar hides while the hero call button or form shows.
- Services: section height 1319 at 1440 and 1436 at 390, as in the design; checked at 900 too.
- Why choose us: 943 at 1440 (design 934), 1201 at 390 (design 1198); checked at 900.
- How it works: 788 at 1440 (design 785), 1290 at 390 (design 1292); checked at 900.

## Notes

- Menu links point at the inner pages (`/services/…`, `/areas/…`, `/about/`…), which 404 until parts 8–13. The form
  sends to `/thank-you/` (GET) until a client's `leadWebhookUrl` is set; that page comes in part 11.
- Service photos are `images/services/<slug>.jpg` with `photoAlt` in `services.js`. A trade without
  `emergency` shows the photo cards only, three to a row.
- Placeholder copy a client must confirm: How it works step 4 says "monthly payments" (edit it if the client
  offers no financing); the Why choose us review (Laura M.) is placeholder text until real reviews arrive.
- The dropdown panels and the phone menu are not in `design.pen`; they use the card style of the form.
