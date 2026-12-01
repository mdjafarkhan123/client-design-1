# 8 — Service page and services list

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Service page, § Services list)
**Stage:** Design done 2026-12-01; build is next in 13b ([note](13b-build.md))
**Code:** `main`
**Done when:** both pages designed at 1440 and 390 (done), then built in 13b with both builds passing
**Read next:** `design.pen` frames "Service — desktop 1440 · v1 (Water heaters)" (`ABzVa`), "Service — mobile 390 ·
v1 (Water heaters)" (`LVP5I`), "Services list — desktop 1440 · v1" (`Y5Cgt3`), "Services list — mobile 390 · v1"
(`k1YCL`)

## Steps

- [x] Service page approved at 1440 and 390, 2026-12-01
- [x] `/services/` approved at 1440 and 390, 2026-12-01
- [x] Service page built and checked 2026-12-01; waits for Jafar's approval
- [x] `/services/` built 2026-12-01 (`106f64d`); what remains is in [13b](13b-build.md)

## Next

Both built; see [13b](13b-build.md) Next. `/services/`: copy in `services-list.js`, common jobs in each
service's `jobs` (`services.js`), page-only sections, styles in `pages/services-list/services-list.scss`.
PageHero facts take `google: true` (Google's G from 768px).

## Notes for the build

- Groups ("Repairs", "Installs & replacements") come from `services.js`; one group shows no group heading.
- Ask Jafar before turning the prices section or the All services cards into components.
- Phone quote-form section ends with the section padding (72 px), on every page that has it.
- Phone band on `/services/` reads "Flat price upfront" (desktop: "agreed before we start").
- Hand-balanced phone headings ("Honest options, / and prices", "No hot water / to hot showers,"): build with
  `text-wrap: balance`, same data text.
- Photos: `design-images/service-0.png` (rusty tank, new) and `about-6.png` (services list hero).
- Placeholder facts for the client: New tank from $1,290; Repair from $149; 6-year tank / 1-year labor warranty;
  312 water heater reviews and the four reviews; Our work labels; "3 plumbers available today"; every common job
  and the four emergencies; the sample text thread ("Mike", "Maria", "4 pm today").

## Built service page (2026-12-01)

- Service page: copy per service is `page` in `services.js` (signs.items/button/photo, options.items[].priceNote,
  reviews, work.allLink/hideVideos, faq, questions); shared copy in `service-page.js`. Shared components gained
  options: WhyUs `copy`/`ctaHref`, HowItWorks and Services `variant="tint"`, Services `current`, Reviews
  `service`/`copy`, OurWork `service`/`allLink`/`hideVideos`, Faq `copy`, PageHero `form` slot, QuoteForm
  `layout="row"`/`service` (`quoteform.js` sends the dropdown or the segments). Only Water heaters matches a
  design; the other six services' copy (by another session) is unchecked. Homepage Reviews now shows 9 cards.

