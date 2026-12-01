# Contractor site — pages beyond the homepage

Part of [the plan](plan.md); read its core first. Everything here is **Proposed** until Jafar approves it.

## What happens

Each page is one design used by every trade. Pages listed from a data file (services, towns, posts) are made from
that file, so a trade adds a service or a town by adding an entry.

| Page | Address | What it holds |
| --- | --- | --- |
| Services list | `/services/` | Approved 2026-12-01, frames "Services list — desktop 1440 · v1" and "… mobile 390 · v1" (phone: stacked form after the band). Desktop: F2 hero (service left empty) and green band; All services (new, white: wide dark Emergency card, then groups "Repairs" and "Installs & replacements", 3 rich cards each with photo, text, 3 common jobs, starting price, See details and Get a quote); Not sure? Text us a photo (new, light green); Why choose us (white); Reviews (dark); FAQ (white); final call to action. |
| Service page (one per service) | `/services/<service>/` | Approved 2026-12-01, frames "Service — desktop 1440 · v1" and "Service — mobile 390 · v1" (Water heaters). Phone: stacked form after the green band; prices stacked, "Most chosen" first. In Services, the page's own card is marked "You're here" with a primary outline and is not a link. Desktop sections: F2 hero with the one-row form and green band; Signs (homepage Why choose us, light green); Repair or replace + prices (new: three options with "from" price, what's included, a button each; white); How it works (light green); Reviews for this service (dark); Our work for this service (white, videos row hidden when none); Offers & financing (light green); FAQ for this service (white); Services (light green); final call to action. |
| Town page (one per town) | `/areas/<town>/` | Approved 2026-12-01 (frames "Town — desktop 1440 · v1 (Chatham)" and "Town — mobile 390 · v1 (Chatham)"; phone: stacked form after the band, Services light green, local section white with the photo between the text and a list of facts, a Chatham pin on the phone map; local section photo left, no small map): F2 hero "Plumber in <town>" with the one-row form and green band (rating, drive time, jobs in the town, flat price); Services (white); Your local plumbers in <town> (new, light green: the town's own text, neighbourhoods and ZIP codes, drive time and trip fee, the plumber who covers it, small map); Reviews from the town (dark; all reviews when the town has fewer than 3); Why choose us (light green); Our work in the town (white, hidden when none); Offers & financing (light green); FAQ for the town (white); Nearby towns (Service areas, the town marked "You're here", light green); final call to action. Each town needs its own text (else Google sees doorway pages). Breadcrumbs: Home › Plumber in <town>. |
| About | `/about/` | Redrawn 2026-11-30 (v1 deleted by Jafar), waits for review: page hero (shared by inner pages) with breadcrumbs, chips, Call / quote / Text and a stats strip; Our story (owner letter, signature, timeline); Why choose us (homepage section); Meet the team (4 people, "ask for them by name" row); Licensed & insured you can check (dark); Reviews (homepage section, light variant); final call to action (homepage section). |
| Reviews | `/reviews/` | Approved 2026-12-01 ("Reviews — desktop 1440 · v1", "Reviews — mobile 390 · v1"): S2 hero and band; Rating summary (new, white: Google card, other platforms, "Had us out?" row); All reviews (new, light green: Google widget or `reviews.js` cards, no filters); Why choose us (white); final call to action. |
| Our work | `/our-work/` | Desktop approved 2026-12-01 ("Our work — desktop 1440 · v1", viewer frames "Our work — viewer open · photo/video"): S2 hero and band; Projects (new, light green: videos and before/after photo jobs in one grid, videos first; All/Videos/Photos switch and service chips; photo cards are full before/after sliders; any card opens one viewer that plays videos or shows the slider, with prev/next and thumbnails across all projects); Featured job (white: slider beside problem, fix, time, price, warranty, customer line); final call to action. |
| Offers & financing | `/offers/` | Current coupons with terms and expiry, financing explained, quote form. |
| Blog | `/blog/` and `/blog/<post>/` | Post cards with category; a post page with author, date, table of contents, a call to action box in the text and related posts. |
| Contact | `/contact/` | Full quote form, phone, text, email, hours, address, map, emergency line. |
| Thank you | `/thank-you/` | Shown after a form: what happens next and when, call now for emergencies. Kept out of Google. |
| Legal | `/privacy/`, `/terms/`, `/accessibility/` | Plain text pages from data. |
| Not found | any wrong address | Reads as a 404 at a glance; links home, to services, and to call. |

Menus: the header lists Services ▾ (each service), Areas ▾ (each town), About, Reviews, Blog, Contact; Our work
and Offers sit under About or in the footer. The footer lists services, towns, company pages and legal pages.

No `/areas/` page (Jafar, 2026-12-01): the Areas item and "All areas" link go to the homepage's
`#service-areas`; Areas stays current on town pages. Revisit past about 15 towns.

## Reusing homepage sections

An inner page reuses a homepage section instead of drawing a new one; a colour variant (for example Reviews on
white instead of dark) keeps neighbouring sections apart (Jafar, 2026-11-30). Reused sections become components:
`PageHero`, `WhyUs`, `Reviews` (default dark, light), `CallToAction`, approved 2026-11-30.

How to design an inner page, and the page hero every inner page uses: [inner-pages.md](inner-pages.md).

## Checks

- Every service and town in the data files has its page, its menu entry and its footer link without code changes.
- Each page has its own title, description and one `h1`; service and town pages add their own structured data.

## Still open

- Careers page (contractors often hire through their site)? Proposed: later version.
- A separate FAQ page, or FAQ only on the homepage, service and town pages? Proposed: no separate page.

## Not doing

- Online shop or price calculator — trades sell visits, not products.

## Sources

- [research.md](research.md) — separate service and town pages rank and convert better (consensus).
