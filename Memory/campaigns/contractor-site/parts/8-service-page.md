# 8 — Service page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md` (§ Service page), `DesignPreference.md` and `DesignPreference/subpages.md`
**Stage:** Design
**Code:** `main`
**Done when:** single service page and `/services/` designed at 1440 and 390, each approved by Jafar
**Read next:** `design.pen` frames "Service — desktop 1440 · v1 (Water heaters)" (`ABzVa`, x 9540) and
"Service — mobile 390 · v1 (Water heaters)" (`LVP5I`, x 11180)

## Steps

- [x] Sections agreed and desktop 1440 approved 2026-12-01 (order and colours in `site-pages.md`)
- [x] Phone 390 drawn 2026-12-01 (`LVP5I`); waits for Jafar's review
- [ ] Jafar approves the phone page; apply his comments
- [ ] `/services/` (all services) page, desktop then phone, in its own session

## Next

**First:** if `design.pen` on disk has no frame "Service — mobile 390 · v1" (Pencil had not saved it at session
end, 2026-12-01 09:45), ask Jafar to save in Pencil; if the frame is lost, redraw it as below. Then commit
`design.pen` alone.

Show Jafar the phone page and get his answers, word for word:
1. "In the Services section on a service page, shall the card for the page's own service stay as it is, or be
   marked as the current page?"
2. "Prices: are you happy with the cards stacked and 'Most chosen' first, or would you rather have a swipe row?"
3. "On the approved desktop page, the New tank card says '1-year labour warranty', but the rest of the site says
   'labor'. Shall I fix the desktop card to match?"

Phone page: desktop order, with the stacked form (white, bordered card) after the green band; prices stacked, New
tank first; Our work tiles 224 wide. Headings "Honest options, / and prices" and "No hot water /
to hot showers," are hand-balanced: build with `text-wrap: balance`, same data text.

`/services/` sections proposed to Jafar (not yet approved): F2 hero with an empty service choice; every service
grouped (Emergency dark card, Repairs, Installs & replacements); "Not sure what you need? Text us a photo";
Reviews; FAQ; final call to action. Check each against homepage sections first (reuse, colour only).

## Notes

- Build (13b) needs new data: per-service signs, options (name, price, note, best for, included, button), FAQ ids;
  reviews and jobs tagged by service. Ask Jafar before turning the prices section into a component.
- Our work's "Watch us work" row is hidden on this page (only one water heater video) per `section-content.md`.
- Photo `design-images/service-0.png` (rusty tank) is new; used in Signs and Our work.
- Placeholder facts for the client: New tank from $1,290; Repair from $149 (band changed from $189 to match
  `services.js`); 6-year tank / 1-year labour warranty; no extra charge nights or weekends; 312 water heater
  reviews; the four water heater reviews and names; Our work labels; "3 plumbers available today".
