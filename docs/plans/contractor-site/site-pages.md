# Contractor site — pages beyond the homepage

Part of [the plan](plan.md); read its core first. All **Proposed** until Jafar approves.

## What happens

Each page is one design for every trade; pages listed in a data file (services, towns, posts) are made from it.

| Page | Address | What it holds |
| --- | --- | --- |
| Services list | `/services/` | Approved 2026-12-01 at 1440 and 390; phone: stacked form after the band. Desktop: F2 hero (service left empty) and green band; All services (new, white: wide dark Emergency card, then groups "Repairs" and "Installs & replacements", 3 rich cards each with photo, text, 3 common jobs, starting price, See details and Get a quote); Not sure? Text us a photo (new, light green); Why choose us (white); Reviews (dark); FAQ (white); final call to action. |
| Service page (one per service) | `/services/<service>/` | Approved 2026-12-01 at 1440 and 390 (Water heaters). Phone: stacked form after the green band; prices stacked, "Most chosen" first. In Services, the page's own card is marked "You're here" and is not a link. Desktop sections: F2 hero with the one-row form and green band; Signs (homepage Why choose us, light green); Repair or replace + prices (new: three options with "from" price, what's included, a button each; white); How it works (light green); Reviews for this service (dark); Our work for this service (white); Offers & financing (light green); FAQ for this service (white); Services (light green); final call to action. |
| Town page (one per town) | `/areas/<town>/` | Approved 2026-12-01 (Chatham; phone: stacked form after the band, local section white; desktop: local photo left, no small map): F2 hero "Plumber in <town>" with the one-row form and green band (rating, drive time, jobs in the town, flat price); Services (white); Your local plumbers in <town> (new, light green: the town's own text, neighbourhoods and ZIP codes, drive time and trip fee, the plumber who covers it); Reviews from the town (dark; all reviews when the town has fewer than 3); Why choose us (light green); Our work in the town (white); Offers & financing (light green); FAQ for the town (white); Nearby towns (Service areas, the town marked "You're here", light green); final call to action. Each town needs its own text. Breadcrumbs: Home › Plumber in <town>. |
| About | `/about/` | Approved 2026-12-01: page hero and band; Our story (owner letter, signature, timeline); Why choose us (homepage section); Meet the team (4 people, "ask for them by name" row); Licensed & insured you can check (dark); Reviews (homepage section, light variant); final call to action (homepage section). |
| Reviews | `/reviews/` | Approved 2026-12-01: S2 hero, band; Rating summary (new, white: Google card, other platforms, "Had us out?"); All reviews (new, light green: Google widget or `reviews.js` cards; no filters or dates); Why choose us (white); final call to action. |
| Our work | `/our-work/` | Approved 2026-12-01, with viewers: S2 hero and band; Projects (new, light green: videos first, then photo jobs as before/after sliders; All/Videos/Photos switch and service chips, a dropdown on phones; any card opens one viewer across all projects); Featured job (white); final call to action. |
| Offers & financing | `/offers/` | Approved 2026-12-01: S2 hero and band; Current offers (new, white: a ticket per coupon with amount, end date, terms, Claim offer, Call to claim; stacked on phones); Claim your offer (light green: quote form with the offer chosen, three steps; phone: form first, offer on two lines); Financing explained (new, white: steps, Check my rate, monthly examples); FAQ; final call to action. |
| Blog | `/blog/` and `/blog/<post>/` | Approved 2026-12-01 at 1440 and 390. List: S2 hero, band; Guides (white: category chips as links, latest guide large, 6 cards, page numbers); final call to action; no banner. Post: S2 hero, band; Article (contents, short answer, call box, author box); Related guides; final call to action. |
| Contact | `/contact/` | Approved 2026-12-01: S2 hero and band; Contact (new, white): message form beside the ways to reach us (emergency line, text, email, office and hours); Service areas; FAQ; final call to action. Phone: ways first, then the form. |
| Thank you | `/thank-you/` | Approved 2026-12-01 at 1440 and 390; kept out of Google. Its own layout, not the inner-page frame: see [inner-pages.md](inner-pages.md) § 2. |
| Legal | `/privacy/`, `/terms/`, `/accessibility/` | Approved 2026-12-01, desktop only: a document (tabs, Contents, text); no hero, band or call to action. |
| Not found | any wrong address | Reads as a 404 at a glance; links home, to services, and to call. Desktop only. |

Menus: the header lists Services ▾ (each service), Areas ▾ (each town), About, Reviews, Blog, Contact; Our work
and Offers sit under About or in the footer. The footer lists services, towns, company pages and legal pages.

No `/areas/` page (Jafar, 2026-12-01): the Areas item and "All areas" link go to the homepage's
`#service-areas`; Areas stays current on town pages. Revisit past 15 towns.

## Reusing homepage sections

An inner page reuses a homepage section instead of drawing a new one; a colour variant keeps neighbouring
sections apart (Jafar, 2026-11-30). Reused sections become components:
`PageHero`, `WhyUs`, `Reviews` (default dark, light), `CallToAction`, approved 2026-11-30.

How to design an inner page and its hero: [inner-pages.md](inner-pages.md).

## Checks

- Every service and town in the data files has its page, its menu entry and its footer link without code changes.
- Each page has its own title, description and one `h1`; service and town pages add their own structured data.

## Still open

- Careers page? Proposed: later version.
- A separate FAQ page? Proposed: no; FAQ stays on the pages.
- UCRM's CMS will edit this content (Jafar, 2026-12-01): see [cms-needs.md](cms-needs.md).

## Not doing

- Online shop or price calculator.

## Sources

- [research.md](research.md) — separate service and town pages rank and convert better.
