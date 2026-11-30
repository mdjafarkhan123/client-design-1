# 7 — Homepage build

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `homepage.md`,
`section-content.md`, `design-system.md`, `getting-leads.md`
**Stage:** Building
**Code:** `main`
**Done when:** both builds pass; 1440 and 390 match the design; form works without JavaScript
**Read next:** `design.pen` frames "Home — desktop 1440 · review v3 (open hero)" (`bjGy3`) and "Home — mobile 390 ·
v3" (`mQpub`), the next section's node; read it with `execute` + `Get`, icons are Lucide names.

## Steps

- [x] Header, hero, band, quote form, rating chip, sticky bar; Services, Why choose us, How it works (`.eyebrow`)
- [x] Reviews: `reviews.js` data, scroll-snap row, `reviews.js` module (arrows 768px+, dots on phones)
- [x] Our work: `work.js` data; slider + photos or a featured job's facts; video dialog (`work.js` module);
  placeholder clips made from the posters with ffmpeg
- [x] Offers: `offers.js` data; "Claim offer" fills the form's hidden `offer` field and chip (`offers.js` module,
  `?offer=<id>`). Fixed: the hero headline block covered the form's top on desktop (wrapper `z-index: 2`)
- [x] About & team: `aboutSection` in `home.js` (years from `foundingYear`), `licenseNumber` in `client.js`,
  `images/home/team.jpg`; stats one row from 768px
- [ ] Service areas (after 7b), FAQ, Tips, final CTA
- [ ] Footer to the design (starter footer still shows)

## Next

Build FAQ (`I2Jj0e`/`iksfC`), Tips (`AA6tt`/`DirDZ`),
final CTA (`tcxjK`/`JP14k`), Footer (`v9mmC`/`FRCP9`); Service areas (`ObHcB`/`TX4Cg`) waits for 7b. Phone swipe rows:
negative-gutter scroll-snap list (see `.work__photos`); give a card `position: relative` when it holds
`.visually-hidden` text, or it widens the page. Labels use `.eyebrow`; H2 is `title <span class="marked-text">`.

## Proof

Playwright headless at 1440, 900 and 390 (`npx astro preview`); section heights within a few px of the design:
Services 1319/1436, Why 943/1201, How 788/1290, Reviews 871/663 (design 833: the first quote wraps to 5 lines).
Work 1628/1330 (design 1625/1350), Offers 846/822 (+ fine print), About 894/899 and 1049/1047. Hero, form, dropdown, sticky bar, Reviews
arrows, slider, video dialog and claim offer all tested; no sideways page scroll at 390.

## Notes

- Menu links point at the inner pages (`/services/…`, `/areas/…`, `/about/`…), which 404 until parts 8–13. The form
  sends to `/thank-you/` (GET) until a client's `leadWebhookUrl` is set; that page comes in part 11.
- Placeholder copy a client must confirm: How it works step 4 says "monthly payments" (edit it if the client
  offers no financing); the Why choose us review (Laura M.) is placeholder text until real reviews arrive. About's story, stats and licence number are placeholders; the
  story's "twelve" must change with the plumbers stat.
- Reviews show the month and year ("Nov 2026"), not "3 days ago" as drawn: a static build would let a relative
  date go stale. Reviews 5–6 (Carlos M., Linda W.) are placeholders added to reach the plan's six cards.
  "Read them all" goes to `rating.url` in `client.js`, or `/reviews/` (part 10) while it is empty.
- The dropdown panels and the phone menu are not in `design.pen`; they use the card style of the form.
