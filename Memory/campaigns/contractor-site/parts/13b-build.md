# 13b — Build every designed page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md`, the page's own part note (roadmap row 13b)
**Stage:** Building, from 2026-12-01
**Code:** `main`
**Done when:** every designed page built; both builds pass; 1440 and 390 match the designs; every service and town
in data has its page; Jafar approves each page (desktop first)

## Steps

- [x] About, shared sections (`sections.js`, `sections.scss`), service page, review cards, `/services/` (checked,
  not shown to Jafar), 2026-12-01
- [x] 2026-12-02: style values are tokens (`619d16d`; raw on purpose: relative sizes, fade masks, 404 starter,
  line heights, letter spacing, icon sizes); both heroes follow the section structure below, checked
- [ ] Reviews page nearly done ([note](13b-reviews.md)); town pages: hero checked, rest unchecked
  ([note](9-town-page.md))
- [ ] Then our work, contact, offers, thank-you, blog list and post, legal, 404, form states

## Next

Reviews page, then town page, per their notes; show Jafar `/services/`.

**Ask Jafar (2026-12-02):** "iPhones zoom in when someone taps a field with text under 16 px. I followed the
design's 15 px. Do you want 16 px on phones anyway?" (At 16 px the phone placeholder no longer fits.)

**`design.pen`:** new variables and phone About years unsaved in Pencil; commit it once Jafar saves.

## Rules for this part

- Never start a server: screenshot Jafar's port 4321 with Playwright (`/home/jafar/Projects/Ucrm/node_modules/
  playwright`; scroll, wait 2.5 s; write screenshots to the scratchpad, never the project).
- Ask Jafar before a new component: the blog post's Related guides needs the homepage Tips section as one.
- Show Jafar each built page at desktop; he approves before the next.
- **Section structure (Jafar, 2026-12-02):** a section's only direct children are its background (photo, video,
  shade) and one `__wrapper container` with all content; a strip is a direct child only when full width. Build in
  plain flow, not absolute placement or overlaid cells; positioned grid layers need end lines (`1 / 1 / 2 / 2`).
- **Every value is a token (Jafar, 2026-12-01):** no raw sizes, gaps or font sizes; add missing tokens to
  `critical.css` and `design.pen`. Only design differences matter, not content.
- **Check every build against its design before showing it (Jafar, 2026-12-01).** Export each top-level section
  of both frames alone (`Export([id], "png", dir, {scale: 1})`; whole frames shrink), screenshot 1440 and 390,
  measure tops and heights in the browser, compare section by section; read exact values with `Get`
  (`resolveVariables`) where they differ; fix, rerun, then report. Colour variants of shared components count.

## Notes

- Forms stay minimal (post to `leadWebhookUrl`, else `/thank-you/`); the CRM link is settled after the build. Failure and field-error states:
  `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to show the failure message; add a 10-digit phone pattern.
  Error colour to choose: `--color-error` #D64545 vs the design's #B42318.
- Legal and 404: desktop designs only (`ycGFS`, `LtKvP`); phone layouts per [the legal note](13-legal.md).
- About placeholders: team, timeline, $2M insurance, licence, BBB since 2017, `about.js` `verifyUrl`.
