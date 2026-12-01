# 8 — Service page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Service page), `DesignPreference.md` and `DesignPreference/subpages.md`
**Stage:** Design
**Code:** `main`
**Done when:** single service page and `/services/` designed at 1440 and 390, each approved by Jafar
**Read next:** `design.pen` frames "Service — desktop 1440 · v1 (Water heaters)" (`ABzVa`, x 9540) and
"Service — mobile 390 · v1 (Water heaters)" (`LVP5I`, x 11180)

## Steps

- [x] Single service page approved at 1440 and 390, 2026-12-01 (sections, colours and Jafar's answers in
  `site-pages.md` and `meeting-notes.md`)
- [ ] `/services/` (all services) page, desktop then phone

## Next

**First:** check `design.pen` on disk contains "You're here" (the current-page tag added 2026-12-01). If not, ask
Jafar to save in Pencil; then commit `design.pen` alone.

`/services/` sections proposed to Jafar (not yet approved): F2 hero with an empty service choice; every service
grouped (Emergency dark card, Repairs, Installs & replacements); "Not sure what you need? Text us a photo";
Reviews; FAQ; final call to action. Check each against homepage sections first (reuse, colour only). Agree the
sections with Jafar, then draw desktop 1440.

## Notes

- Build (13b) needs new data: per-service signs, options (name, price, note, best for, included, button), FAQ ids;
  reviews and jobs tagged by service; the Services section needs a current-page state (tag, outline, not a link).
  Ask Jafar before turning the prices section into a component.
- Our work's "Watch us work" row is hidden on this page (only one water heater video) per `section-content.md`.
- Photo `design-images/service-0.png` (rusty tank) is new; used in Signs and Our work.
- Phone headings "Honest options, / and prices" and "No hot water / to hot showers," are hand-balanced: build with
  `text-wrap: balance`, same data text.
- Placeholder facts for the client: New tank from $1,290; Repair from $149; 6-year tank / 1-year labor warranty;
  no extra charge nights or weekends; 312 water heater reviews; the four water heater reviews and names; Our work
  labels; "3 plumbers available today".
