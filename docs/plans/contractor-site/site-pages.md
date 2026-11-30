# Contractor site — pages beyond the homepage

Part of [the plan](plan.md); read its core first. Everything here is **Proposed** until Jafar approves it.

## What happens

Each page is one design used by every trade. Pages listed from a data file (services, towns, posts) are made from
that file, so a trade adds a service or a town by adding an entry.

| Page | Address | What it holds |
| --- | --- | --- |
| Services list | `/services/` | Every service as a card, grouped (repairs, installs, emergency), with the quote form. |
| Service page (one per service) | `/services/<service>/` | Hero with the same overlapping form; signs you need it; what's included; price or "from $"; how it works; reviews about this service; before/after; FAQ for this service; related services; towns served; final call to action. |
| Areas list | `/areas/` | Map and every town as a card, grouped by region. |
| Town page (one per town) | `/areas/<town>/` | Hero "Plumber in <town>" with the form; services offered there; reviews from that town; local notes (neighbourhoods, response time); FAQ; nearby towns. |
| About | `/about/` | Redrawn 2026-11-30 (v1 deleted by Jafar), waits for review: page hero (shared by inner pages) with breadcrumbs, chips, Call / quote / Text and a stats strip; Our story (owner letter, signature, timeline); Why choose us (homepage section); Meet the team (4 people, "ask for them by name" row); Licensed & insured you can check (dark); Reviews (homepage section, light variant); final call to action (homepage section). |
| Reviews | `/reviews/` | Rating summary per platform, all review cards with filters by service, "leave a review" link. |
| Our work | `/our-work/` | Before/after jobs with town, problem, fix and photos; filter by service. |
| Offers & financing | `/offers/` | Current coupons with terms and expiry, financing explained, quote form. |
| Blog | `/blog/` and `/blog/<post>/` | Post cards with category; a post page with author, date, table of contents, a call to action box in the text and related posts. |
| Contact | `/contact/` | Full quote form, phone, text, email, hours, address, map, emergency line. |
| Thank you | `/thank-you/` | Shown after a form: what happens next and when, call now for emergencies. Kept out of Google. |
| Legal | `/privacy/`, `/terms/`, `/accessibility/` | Plain text pages from data. |
| Not found | any wrong address | Reads as a 404 at a glance; links home, to services, and to call. |

Menus: the header lists Services ▾ (each service), Areas ▾ (each town), About, Reviews, Blog, Contact; Our work
and Offers sit under About or in the footer. The footer lists services, towns, company pages and legal pages.

## Reusing homepage sections

An inner page reuses a homepage section instead of drawing a new one; a colour variant (for example Reviews on
white instead of dark) keeps neighbouring sections apart (Jafar, 2026-11-30). Reused sections become components:
`PageHero`, `WhyUs`, `Reviews` (default dark, light), `CallToAction`, approved 2026-11-30.

The page hero shows at most two chips, the same as the homepage: the rating and Licensed & insured; three are too
many and wrap badly on phones (Jafar, 2026-11-30).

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
