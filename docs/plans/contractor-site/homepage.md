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
| 2 | Hero (one.webp layout) | Job photo; two trust chips: a rating badge (Google icon, five stars, score, review count, as on upliftcontractor.com) and "Licensed & insured"; they wrap onto two lines on phones (Jafar, 2026-11-30); headline with one accent word; one-line promise; Call and Text buttons; the quote form card overlapping the photo's lower right and spilling below it. |
| 3 | Logo carousel | Sits left of the form where it spills below the photo: a full-width brand-colour band under the photo, ending where the form starts: a looping carousel of review-platform and award logos only (Google, Yelp, Angi, BBB, HomeAdvisor, Nextdoor, Facebook). No title, scores or licence line: the hero chips already carry the rating (Jafar, 2026-11-29). |
| 4 | Services | 6–8 photo cards (plumbing: emergency, drains, water heaters, leaks, sewer, toilets & faucets, repiping, gas lines), each with a "from $" price when the client allows and a link to its page. An "Emergency? Call now" card stands out. |
| 5 | Why choose us | Our own promises only, no comparison with other companies (Jafar, 2026-11-29): 4 guarantees (flat price first, on time or $50 off, 1-year labour warranty, clean-up) beside a job photo with a floating customer review card and the owner's card (approved design, 2026-11-30). |
| 6 | How it works | 4 step cards with a large faint step number in each corner; step 1 filled in the brand colour; no separate progress track (Jafar, 2026-11-30). Book and call buttons in the head. |
| 7 | Reviews | Overall rating, count and source; 6+ review cards (name, town, service, date); link to all reviews on Google. |
| 8 | Our work | Bento grid of job photos with a before/after slider as the large tile; or, when the client sends job facts, the slider beside those facts (service · town, title, time on site, price, warranty, customer line, quote button). Then "Watch us work": 4 short job videos, at least one a customer story (Jafar, 2026-11-29). Link to the work page. Content-driven fallbacks, see [section-content.md](section-content.md) (Jafar, 2026-11-30). |
| 9 | Offers & financing | Centred heading (Jafar, 2026-11-30). 0–3 coupon cards plus an optional financing card, one short fine-print line under them. Deals, not a price list: plumbing gets no separate pricing section. See [section-content.md](section-content.md). |
| 10 | About & team | Owner photo and short note, years in business, team photo, stats (jobs done, years, rating, response time). |
| 11 | Service areas | Map with the main towns linking to their pages, grouped by county or region; "Not sure we cover you? Call". |
| 12 | FAQ | 6–8 questions (prices, emergency hours, warranty, licence, payment), beside a "still have questions? call or text" card. Marked up for search. |
| 13 | Tips & guides | 3 latest blog posts. |
| 14 | Final call to action | Dark band: "Problem now? We can be there today." Call, text and quote buttons, with the rating. |
| 15 | Footer | Brand, licence, contact, hours; columns: services, areas, company, legal; review badges; social links. |
| — | Phone sticky bar | Call · Text · Free quote, always on screen on phones. |

## Content rules and design system

- [section-content.md](section-content.md) — what each section shows when a trade has less content.
- [design-system.md](design-system.md) — tokens, spacing and type rules both pages use.
- Phones get their own layout of every section, not a shrunk desktop (Jafar, 2026-11-30): frame "Home — mobile 390
  · v3" in `design.pen`. Swipe rows for reviews, job photos, videos, offers and posts; the service list as rows; FAQ
  shows 5 questions and "Show all"; footer link groups open and close; the sticky bar shows after the hero's Call
  button scrolls away.

## Checks

- A visitor on a phone sees the headline, a call button and the start of the form without scrolling.
- Every section has data-only copy; a trade with no emergency service and no offers still shows a complete page.
- From any point in the page, a call or quote button is at most one screen away.
- One `h1` (the hero headline); every section has an `h2` with a unique id.

## Still open

- Prices on service cards: optional "from $" data field, shown in the demo; each client decides.
- Map in service areas: a real map (Jafar, 2026-11-30), loaded by the section's script as the visitor nears it;
  the built map photo stays as placeholder and no-script view. Decided 2026-12-01: Leaflet with OpenStreetMap
  tiles (MapTiler or Stadia, free key, no billing); one office, each served town a pin. Markers wait for 7b.

## Not doing

- Brand-logo rows, app-store badges and newsletter sign-up as a main action — they do not help a homeowner choose a
  plumber (see [research.md](research.md)).

## Sources

- [research.md](research.md) — reference patterns and conversion findings.
