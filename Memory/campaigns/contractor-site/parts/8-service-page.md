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
- [ ] Build both in 13b

## Next

Build both pages now (13b) from the four frames above; sections, colours and Jafar's answers are in
`site-pages.md` and `meeting-notes.md` (2026-12-01).

## Notes for the build

- New data per service in `services.js`: group ("Repairs", "Installs & replacements"), 3 common jobs, signs,
  options (name, price, note, best for, included, button), FAQ ids; reviews and jobs tagged by service. Groups
  come from data; one group shows no group heading.
- Services section on a service page: the page's own card gets a current-page state ("You're here" tag, primary
  outline, not a link).
- Ask Jafar before turning the prices section or the All services cards into components.
- Phone quote-form section ends with the section padding (72 px), on every page that has it.
- Phone band on `/services/` reads "Flat price upfront" (desktop: "agreed before we start").
- Hand-balanced phone headings ("Honest options, / and prices", "No hot water / to hot showers,"): build with
  `text-wrap: balance`, same data text.
- Our work's "Watch us work" row is hidden on the water heater page (one video) per `section-content.md`.
- Photos: `design-images/service-0.png` (rusty tank, new) and `about-6.png` (services list hero).
- Placeholder facts for the client: New tank from $1,290; Repair from $149; 6-year tank / 1-year labor warranty;
  312 water heater reviews and the four reviews; Our work labels; "3 plumbers available today"; every common job
  and the four emergencies; the sample text thread ("Mike", "Maria", "4 pm today").
