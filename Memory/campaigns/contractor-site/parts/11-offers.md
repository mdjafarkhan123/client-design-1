# 11 — Offers & financing page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Offers & financing), `section-content.md` (§ Offers & financing), `getting-leads.md`
**Stage:** Built and checked 2026-12-02 (`7d7223c`); waiting for Jafar's approval at desktop
**Code:** `main`
**Done when:** built and matching the design at 1440 and 390 (done); Jafar approves
**Read next:** `design.pen` frames "Offers — desktop 1440 · v1" (`DdrV7`) and "Offers — mobile 390 · v1" (`WVm6f`)

## Steps

- [x] Sections, desktop and phone approved 2026-12-01
- [x] Built 2026-12-02 (`7d7223c`): `src/pages/offers.astro`, `styles/pages/offers/`, `trades/plumbing/data/
  offers-page.js`, coupon `terms`/`service` and financing details in `offers.js`; QuoteForm `offers`, `title`,
  `submit` props ("Your offer" dropdown, styles in `quote-form.css`); `offers.js` module; checked at 1440, 800 and
  390, claim click and `?offer=` link tested
- [ ] Jafar approves at desktop

## Next

Show Jafar `/offers/` at desktop, with the decisions below. On approval mark it done in the 13b note and delete
this note, moving the Notes a later part needs.

## Notes

- Decisions to show Jafar (2026-12-02): "Your offer" starts on "No offer, just a quote" (design shows one
  chosen); with no lender `url` the "Check my rate" button goes to `#quote` and the note "Opens our lending
  partner's secure page" is hidden; FAQ answers written by the agent; hero photo is a copy of the Reviews photo.
- Suggestion not done: the hero's "Get a free quote" goes to `/#quote`; a `quoteHref` prop on PageHero would send
  it to this page's form. PageHero was being changed by the Contact work, so left alone.
- FAQ is light green only after Financing (`.financing + .faq`), so it never shares Claim's background.
- Made-up facts the client must confirm: coupon terms (old heater hauled free, 65 and over, up to $100, sewer line
  replacement excluded), soft credit check, example prices ($1,068, $3,600, $4,800), "same day and same flat
  price" when financed, the band's "$0 trip fee", "within 15 minutes, 7am–9pm", the FAQ answers.
