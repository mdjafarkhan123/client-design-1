# Contractor site — the homepage

Part of [the plan](plan.md); read its core first. Everything here is **Proposed** until Jafar approves it.

## What happens

The page tells one story: *we fix it today → people like you trust us → here is why → here is what it costs and
where we work → book now*. Every third section or so ends in a call or quote button. Neighbouring sections never share a background colour:
light and white alternate, with dark bands for reviews, the final call to action and the footer. Sections, in order:

| # | Section | What it must do |
| --- | --- | --- |
| 0 | Announcement bar (optional) | One line for urgency or an offer: "24/7 emergency — a plumber at your door in 60 minutes · Call". Empty in data → not shown. |
| 1 | Header | Logo; menu: Services ▾, Areas ▾, About, Reviews, Blog, Contact; phone with "24/7 · call or text"; Free quote button. Stays at the top on scroll. |
| 2 | Hero (one.webp layout) | Job photo; trust chips (Google rating, licensed & insured, 24/7, upfront prices); headline with one accent word; one-line promise; Call and Text buttons; the quote form card overlapping the photo's lower right and spilling below it. |
| 3 | Proof strip | Sits left of the form where it spills below the photo: a looping carousel of review-platform and award logos with scores (Google, Yelp, Angi, BBB, HomeAdvisor, Nextdoor, Facebook), then the licence and insurance line (Jafar, 2026-11-29). |
| 4 | Services | 6–8 photo cards (plumbing: emergency, drains, water heaters, leaks, sewer, toilets & faucets, repiping, gas lines), each with a "from $" price when the client allows and a link to its page. An "Emergency? Call now" card stands out. |
| 5 | Why choose us | Our own promises only, no comparison with other companies (Jafar, 2026-11-29): 4 guarantees (flat price first, on time or $50 off, 1-year labour warranty, clean-up) beside a job photo with floating licence and owner cards. |
| 6 | How it works | 4 steps: book → we arrive on time and give a fixed price → we fix it and clean up → guaranteed. Button. |
| 7 | Reviews | Overall rating, count and source; 6+ review cards (name, town, service, date); link to all reviews on Google. |
| 8 | Our work | Before/after slider with job facts (town, time on site, price, warranty, customer line), then "Watch us work": 4 short vertical job videos, at least one a customer story (Jafar, 2026-11-29). Link to the work page. |
| 9 | Offers & financing | 2–3 coupons (e.g. "$50 off water heater install"), financing line ("from $X/month"), with a quote button. Hidden when the trade has none. |
| 10 | About & team | Owner photo and short note, years in business, team photo, stats (jobs done, years, rating, response time). |
| 11 | Service areas | Map with the main towns linking to their pages, grouped by county or region; "Not sure we cover you? Call". |
| 12 | FAQ | 6–8 questions (prices, emergency hours, warranty, licence, payment), beside a "still have questions? call or text" card. Marked up for search. |
| 13 | Tips & guides | 3 latest blog posts. |
| 14 | Final call to action | Dark band: "Problem now? We can be there today." Call, text and quote buttons, with the rating. |
| 15 | Footer | Brand, licence, contact, hours; columns: services, areas, company, legal; review badges; social links. |
| — | Phone sticky bar | Call · Text · Free quote, always on screen on phones. |

## Checks

- A visitor on a phone sees the headline, a call button and the start of the form without scrolling.
- Every section has data-only copy; a trade with no emergency service and no offers still shows a complete page.
- From any point in the page, a call or quote button is at most one screen away.
- One `h1` (the hero headline); every section has an `h2` with a unique id.

## Still open

- Prices on service cards: show "from $" when the client allows? Proposed: optional data field, shown in the demo.
- Map in service areas: a static styled map image (fast) or a live Google map (slow)? Proposed: static image linking
  to Google Maps.

## Not doing

- Brand-logo rows, app-store badges and newsletter sign-up as a main action — they do not help a homeowner choose a
  plumber (see [research.md](research.md)).

## Sources

- [research.md](research.md) — reference patterns and conversion findings.
