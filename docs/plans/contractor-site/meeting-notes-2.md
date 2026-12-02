# Contractor site — meeting notes, part 2

Continues [meeting-notes.md](meeting-notes.md). History of what Jafar said, so the plan can be checked against it.
The plan is the agreement; agents that design or build read the plan, not these notes. At most 3,000 words.

## Answers

- 2026-12-01 · Which page next, with Contact and Blog taken by another agent? · Jafar: "Offers & financing" ·
  Decided: Offers designed this session, from the paused desktop draft.
- 2026-12-01 · `/offers/` sections: S2 hero → band → Current offers → Claim your offer (form) → Financing explained
  → FAQ → final call to action? · Jafar: "Approve as listed" · Decided: as listed.
- 2026-12-01 · Coupons on the offers page: the homepage cards, or a new ticket layout with full terms? · Jafar:
  "New ticket layout" · Decided: wide tickets with terms, end date, Claim offer and Call to claim; the homepage
  cards are unchanged.
- 2026-12-01 · (unasked, after a footer link was reported cut off) · Jafar: "fix bug" · Decided: the desktop
  footer's Contact column is 250 px and footer links wrap instead of being cut off.
- 2026-12-01 · (unasked) · Jafar: contractors show reviews through a Google widget or add Google reviews by hand,
  "so platform logo is very important, so we need to align that" · Decided: every rating and review shows its
  platform's logo in place of the word, as on the Reviews page.
- 2026-12-01 · (unasked) · Jafar: on the dark variant the Google logo "is hard to see ... create a circle, white
  circle" · Decided: on dark backgrounds the logo sits in a small white circle.
- 2026-12-01 · Offers desktop 1440 · Jafar: "offer page looks fantastic" · Decided: approved.
- 2026-12-01 · On phones the offer box cuts the offer off with "…": keep it, or show the whole offer? · Jafar:
  "fix" · Decided: on phones the chosen offer shows on two lines (amount, then title).
- 2026-12-01 · Offers phone 390 · Jafar: "approved" · Decided: approved.
- 2026-12-01 · Thank-you sections: subpage hero, What happens next (How it works), Reviews, final call to action? ·
  Jafar: "Yes, draw it" · Decided: drawn at 1440.
- 2026-12-01 · (unasked) · Jafar: "delete what not needed" · Decided: Reviews and the final call to action removed.
- 2026-12-01 · (unasked) · Jafar: "thank you page shouldn't look any other typical page. It should looks like a real
  thank you page"; "people does not get confused" · Decided: its own confirmation layout, one button (Call).
- 2026-12-01 · Thank-you desktop 1440 · Jafar: "looks good" · Decided: approved.
- 2026-12-01 · Thank-you phone 390 · Jafar: "approved" · Decided: approved; Contact and Blog frames given the
  footer fix and platform logos ("if you still see issue fix").
- 2026-12-01 · Blog post sections: S2 hero (long title) and band → Article (contents, text with photos and tip boxes, call box, author box) → Related guides → final call to action? · Jafar: "Approve as listed" · Decided: as listed; a small "Not sure which fits?" call box under the desktop contents was shown and kept.
- 2026-12-01 · (unasked, footer link and Contact address reported cut off) · Jafar: "you can fix the bug" · Decided: footer Contact column 250 px on Blog, Blog post and Contact; the Contact page address on two lines.
- 2026-12-01 · (unasked) · Jafar: can a CMS update this content? His UCRM CMS is being built for contractors · Decided: gaps listed in cms-needs.md for his CMS agent; the CMS keeps no fixed fields: field types only, each site brings its field list, a check that no text is missed, click-to-edit on the preview. Jafar sends the message himself.
- 2026-12-01 · Blog post desktop 1440 · Jafar: "all the design you made approved" · Decided: approved.
- 2026-12-01 · Blog post phone 390 · Jafar: "approved" · Decided: approved; part 12 done.
- 2026-12-01 · Legal sections: no-photo hero and band, legal text with "In short" box, final call to action? · Jafar: "Draw it as listed" · Decided: drawn as v1 at 1440.
- 2026-12-01 · (unasked) · Jafar: the legal page "looks like a regular page"; "every page has its convention of looking" · Decided: each kind of page gets its own design, only the brand stays the same (`DesignPreference.md` § General rules, `inner-pages.md` § 2); Legal redrawn as a document (v2), waiting for approval.
- 2026-12-01 · Legal desktop v2 approved? · Jafar: "Approved" · Decided: approved; v1 deleted.
- 2026-12-01 · (unasked) · Jafar: "no need to draw mobile version for any policy and 404 page..only desktop design is enough" · Decided: Legal and 404 are designed at 1440 only; the build makes their phone layout.
- 2026-12-01 · 404 desktop 1440 approved? · Jafar: "really love the design" · Decided: approved; every page on the list is designed.
- 2026-12-01 · Careers page, form send failure? · Jafar: "We do not need carrier page right now, but we can design the form and failure" · Decided: no Careers page for now; form states drawn at 1440 only ("we do not need any mobile version to design").
- 2026-12-01 · How a failed send shows without JavaScript? · Jafar: the site becomes part of his CRM (like GoHighLevel, with a chatbot that pulls the form data); "keep a setup ... which is minimal. No need 100% accuracy right now" · Decided: build the site now with a minimal form setup; how forms work with the CRM is settled after the build.
- 2026-12-01 · About page built: approved? · Jafar: "about page approved" · Decided: About built and approved; agents never start a dev or preview server (Jafar runs his own; `CLAUDE.md`).
- 2026-12-01 · Make Services, How it works, Our work, Offers & financing, FAQ and Service areas components for the inner pages? · Jafar: "Yes, all six" · Decided: six new components; only colour variant and the list shown change per page.
- 2026-12-01 · (unasked) · Jafar: in "Service — desktop 1440 · v1 (Water heaters)" the How it works step cards are white, "another variant of same component" · Decided: How it works on light green shows steps 2–4 as white cards (`6a51254`).
- 2026-12-01 · (unasked) · Jafar: "from now each build needs to be checked" · Decided: every built page is compared with its approved design, section by section, at 1440 and 390, before it is shown to Jafar (method in `Memory/campaigns/contractor-site/parts/13b-build.md`).
- 2026-12-02 · (unasked) · Jafar: "we can create two skill. One is for development, and one is for designing"; "I don't use codex, and I don't need agents.md" · Decided: `design` skill (Pencil) and `develop` skill (code) in `.claude/skills/`; CLAUDE.md keeps only what every session needs; the old DesignPreference files are in `archive/`; AGENTS.md and the Codex files removed.
- 2026-12-02 · (unasked) · Jafar: "the section tag will have only one direct children, which is wrapper container"; full-width strips and background images or videos are the exceptions · Decided: develop skill § Section structure, checked by `check-sections.py`.
- 2026-12-02 · (unasked) · Jafar: media queries follow `_mixins.scss`, "no custom value" · Decided: only the `_mixins.scss` breakpoints, in SCSS, critical CSS and JavaScript; a missing width goes to Jafar.
- 2026-12-02 · (unasked) · Jafar: "360 pixel is the safest thing" for phones; the 390 frames already drawn stay: "that's not a matter" · Decided: new phone designs at 360 (CLAUDE.md); fluid sizes keep their phone value up to 390.
- 2026-12-02 · (unasked) · Jafar: "We should use fluid value rather than having multiple value written in per responsive declaration"; the fluid range ends near 1200, generalized for every new site · Decided: sizes that grow with the screen use one fluid token, from 390 to the `desktop` breakpoint (1200), made with `fluid-token.py`. This site's tokens still run to 1440: asked in the 13b note.
- 2026-12-02 · Phone form fields at 16 px so iPhones do not zoom; switch the 1440 px band rule to 1366; recalculate the fluid tokens to 390–1200; convert stepped sizes to fluid tokens? · Jafar: "Go with the best decision", "Follow rule", "Follow our current rule", "follow rule" · Decided: all four done (`f192e83`, `4dda26f`); the phone placeholder reads "Best number" to fit at 16 px.
- 2026-12-02 · Google G in the service pages' band rating? · Jafar: decide by which looks better · Decided: no G there, as the service design has it; the G marks the overall Google rating only.
- 2026-12-02 · Review dates ("3 days ago")? · Jafar: "we do not have to show any timeline, show any date" · Decided: review cards show no date, on the site and in `design.pen`; dates stay in `reviews.js` for the newest-first order.
