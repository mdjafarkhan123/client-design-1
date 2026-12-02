# Contractor site — designing an inner page

Part of [the plan](plan.md); read its core first. Agreed with Jafar on 2026-11-30 while designing About. Read this
before drawing any page other than the homepage; [site-pages.md](site-pages.md) says what each page holds.

## 1. Think before drawing

Write down, for the page: who lands on it (search, an ad, the menu), what they need to know to choose us, and what
they should do next (call, text, quote). Then pick the sections that answer that, in that order, and show Jafar the
list before drawing. References guide the look only, never the sections (`.claude/skills/design/`). Drop sections that
are only nice to have.

## 2. Most inner pages share one frame

Pages that sell (services, towns, about, reviews, offers…): header → page hero → the page's own sections → final
call to action → footer. No two neighbouring sections share a background colour.

A page whose kind has its own look follows that look instead, without the hero, band or final call to action; only
the brand stays the same (Jafar, 2026-12-01, `.claude/skills/design/SKILL.md` § General rules). Ask what that kind of page
looks like on good websites before drawing.

**Example, the thank-you page** (Jafar, 2026-12-01: "should looks like a real thank you page", "people does not
get confused"): no page hero, band or final call to action. Header; one light green section: a big check, "Thank
you, <first name>!", the text-back promise with their number; What happens next (3-step timeline) beside What you
sent us (the form's fields read back, "Something wrong? Call"); a dark emergency strip with the page's only button
(Call); a back-home link; footer. Phone: the emergency strip comes before the summary.

## 3. The page hero: one design for every page that uses it

Chosen 2026-11-30: **S2, centred**, frame "Page hero — variants (inner pages)" in `design.pen`. It is a subpage
banner, not the homepage hero. Do not copy the homepage's tall open photo with the text low.

- 440 px tall on desktop; an even dark shade over the whole photo, so any photo reads as a backdrop.
- Centred, top to bottom: breadcrumbs in a small pill; a short H1 (one line on desktop, one accent word in the
  italic accent font); a lead of at most two lines; Call and Free quote buttons.
- The green band under the photo: up to 4 facts or ratings for that page (rating first on About). No chips in the
  hero; never more than two anywhere.
- Phone: breadcrumbs, H1 on two lines, lead, a full-width Call button, the band as 2 × 2, and the start of the next
  section, all on the first screen.
- Per page, not a new design: no photo (legal) gives a solid dark banner; service and town pages add the
  quote form; a long title (blog post) wraps to two lines. All three drawn 2026-11-30 under "S2 — does it hold on
  every page?". Service and town pages use **F2** (Jafar, 2026-11-30): the centred hero
  grows to 540 and holds the quote form as one row (service pre-filled, when as a dropdown, name, phone, ZIP code,
  submit; the call number in the form's head) in place of the two buttons; the green band follows. Phone: the hero,
  then the full stacked form. The one-row layout is a variant of `QuoteForm`, not a new component.

## 4. Reuse before drawing

Copy a homepage section when it does the job; only its colour variant may change (for example Reviews on white
between two dark bands). Reused sections become components: `PageHero`, `WhyUs`, `Reviews`, `CallToAction`. Draw a
new section only for what that page alone needs. Ask Jafar before creating any new component.

## 5. Keep the phone in mind from the first sketch

Two pills or chips in a row at most; 4-column grids become 2 × 2 or a swipe row; buttons go full width; check what
the first phone screen shows.

Phone frames leave out the phone sticky bar (Call · Free quote): it hides the design under it, and every built
page has it anyway (Jafar, 2026-12-01).

## 6. Hand it over

Draw the whole page at 1440, show Jafar the page, apply his comments, then draw 390. List every invented fact
(names, years, licence, insurance) in the part note for the client to confirm.

One page per session: once Jafar approves its phone version, the session ends. No page is built until every page
is designed (Jafar, 2026-12-01); then the pages are built together.
