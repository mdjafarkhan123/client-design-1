# 13b — Build every designed page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md`, the page's own part note (roadmap row 13b)
**Stage:** Building, from 2026-12-01
**Code:** `main`
**Done when:** every designed page built; both builds pass; 1440 and 390 match the designs; every service and town
in data has its page; Jafar approves each page (desktop first)

## Steps

- [x] About (`e05d3b7`), shared section components (`4ab8d6a`; copy `sections.js`, styles `sections.scss`), service
  page (`6a51254`), review cards with the source mark (`4c44961`; `design.pen` unchanged, Jafar), all 2026-12-01
- [x] `/services/` built and checked at 1440 and 390, 2026-12-01 (`106f64d`); not yet shown to Jafar
- [ ] Reviews page `/reviews/` nearly done ([note](13b-reviews.md))
- [ ] Town pages built (`bc9faa1`), unchecked ([note](9-town-page.md))
- [ ] Then our work, contact, offers, thank-you, blog list
  and post, legal, 404, form states

## Next

**Reviews page:** finish it first, per [its note](13b-reviews.md).

**Town page:** [its note](9-town-page.md).

**`/services/`:** raw values in `pages/services-list/services-list.scss` to tokens, recheck both widths, show
Jafar at desktop.

**Bug:** pages with the Reviews slider (not `/reviews/`) scroll ~400 px sideways at 1440: `.reviews__list` sticks
out. Fix in `sections.scss` once the session editing it has committed.

**Then:** the next free page, from its part note.

## Rules for this part

- Never start a server: screenshot Jafar's port 4321 with Playwright (`/home/jafar/Projects/Ucrm/node_modules/
  playwright`; scroll, wait 2.5 s).
- Ask Jafar before a new component: the blog post's Related guides needs the homepage Tips section as one.
- Show Jafar each built page at desktop; he approves before the next.
- **Every value is a token (Jafar, 2026-12-01):** no raw sizes, gaps or font sizes; add missing tokens to
  `critical.css` and `design.pen`. Only design differences matter, not content.
- **Check every build against its design before showing it (Jafar, 2026-12-01).** Export each top-level section
  of the desktop and phone frames on its own (`Export([id], "png", dir, {scale: 1})`; a whole frame is shrunk to
  fit 8192 px), screenshot the page at 1440 and 390, measure section tops and heights in the browser, and put
  design and build side by side section by section. Read exact sizes, gaps, fills and borders from the design
  (`Get` with `resolveVariables`) wherever they differ; fix, rerun, and only then report. Colour variants of
  shared components count (the white How it works cards were missed once).

## Notes

- Forms: keep the current minimal setup (posts to `leadWebhookUrl`, else `/thank-you/`). How forms work with
  Jafar's CRM (GoHighLevel-like, with a chatbot) is settled after the build. Failure and field-error states:
  `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to show the failure message; add a 10-digit phone pattern.
  Error colour to choose: `--color-error` is #D64545, the design used #B42318 (`color-error`).
- Legal and 404 have desktop designs only (`ycGFS`, `LtKvP`); build their phone layouts from
  [the legal note](13-legal.md).
- About placeholder facts for the client: team names, timeline, $2M insurance, licence number and expiry, BBB
  since 2017; `about.js` `verifyUrl` is a placeholder.
