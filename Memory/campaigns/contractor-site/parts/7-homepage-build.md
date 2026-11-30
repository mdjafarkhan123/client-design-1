# 7 — Homepage build

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `homepage.md`,
`section-content.md`, `design-system.md`, `getting-leads.md`
**Stage:** Building
**Code:** `main`
**Done when:** both builds pass; 1440 and 390 match the design; form works without JavaScript
**Read next:** `design.pen` frames "Home — desktop 1440 · review v3 (open hero)" (`bjGy3`) and "Home — mobile 390 ·
v3" (`mQpub`), the next section's node; read it with `execute` + `Get`, icons are Lucide names.

## Steps

- [x] Header, hero, band, form, sticky bar; Services, Why, How it works; Reviews (`reviews.js` module)
- [x] Our work: `work.js` data and module; placeholder clips made from the posters with ffmpeg
- [x] Offers: `offers.js` data; "Claim offer" fills the form's hidden `offer` field and chip (`offers.js` module,
  `?offer=<id>`). Fixed: the hero headline block covered the form's top on desktop (wrapper `z-index: 2`)
- [x] About, FAQ (`questions.js`, `faq.js`, FAQPage schema), Tips (`posts.js`), final CTA (`#call-us`)
- [x] Service areas with still pins (`pin` per town in `areas.js`; map opens `contactLinks.map`); pins move after 7b
- [x] Footer (`footer.js` closes groups on phones; `otherRatings`, placeholder socials in `client.js`); fitted
  2026-11-30: 1440 is 501 tall vs 500 drawn (logo block 51 vs 46); phone order contact → groups as drawn

## Next

Jafar reviews the homepage at 1440, then 390. Then 7b: pin animation, added to `.areas__pin`. Phone swipe rows:
negative-gutter scroll-snap list (see `.work__photos`); give a card `position: relative` when it holds
`.visually-hidden` text, or it widens the page. Labels use `.eyebrow`; H2 is `title <span class="marked-text">`.

## Proof

Playwright headless at 1440, 900 and 390 (`npx astro preview`); section heights within a few px of the design:
Services 1319/1436, Why 943/1201, How 788/1290, Reviews 871/663 (design 833: the first quote wraps to 5 lines).
Work 1628/1330, Offers 846/822, About 894/1049, FAQ 927/1131, Tips 854/652, CTA 560/670, Areas 840/996, Footer 501/746.
Every control tested; FAQ also without JavaScript. No sideways page scroll at 390.

## Notes

- Menu links point at the inner pages (`/services/…`, `/areas/…`, `/about/`…), which 404 until parts 8–13. The form
  sends to `/thank-you/` (GET) until a client's `leadWebhookUrl` is set; that page comes in part 11.
- Placeholder copy a client must confirm: How it works step 4 says "monthly payments" (edit it if the client
  offers no financing); the Why choose us review (Laura M.) is placeholder text. About's story, stats and licence number are
  placeholders; the story's "twelve" must change with the plumbers stat.
- Reviews show the month and year ("Nov 2026"), not "3 days ago" as drawn: a static build would let a relative
  date go stale. Reviews 5–6 (Carlos M., Linda W.) are placeholders added to reach the plan's six cards.
  "Read them all" goes to `rating.url` in `client.js`, or `/reviews/` (part 10) while it is empty.
- Footer links don't wrap from 1200px, as drawn. At 390 the licence number breaks at its hyphen.
- The dropdown panels and the phone menu are not in `design.pen`; they use the card style of the form.
