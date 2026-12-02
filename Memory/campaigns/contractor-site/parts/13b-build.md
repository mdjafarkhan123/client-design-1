# 13b — Build every designed page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md`, the page's own part note (roadmap row 13b); build rules and checks: the develop skill
**Stage:** Building, from 2026-12-01
**Code:** `main`
**Done when:** every designed page built; both builds pass; 1440 and 390 match the designs; every service and town
in data has its page; Jafar approves each page (desktop first)

## Steps

- [x] About, shared sections (`sections.js`, `sections.scss`), service page, review cards, `/services/` (checked,
  not shown to Jafar), 2026-12-01
- [x] 2026-12-02: style values are tokens (`619d16d`; raw on purpose: relative sizes, fade masks, 404 starter,
  line heights, letter spacing, icon sizes); both heroes follow the section structure (develop skill), checked
- [ ] Reviews page nearly done ([note](13b-reviews.md)); town pages: hero checked, rest unchecked
  ([note](9-town-page.md))
- [ ] Then our work, contact, offers, thank-you, blog list and post, legal, 404, form states

## Next

Reviews page, then town page, per their notes; show Jafar `/services/`.

**Ask Jafar (2026-12-02):**

- "iPhones zoom in when someone taps a field with text under 16 px. I followed the design's 15 px. Do you want
  16 px on phones anyway?" (At 16 px the phone placeholder no longer fits.)
- "`src/styles/pages/inner/critical.css:305` uses `@media (min-width: 1440px)`, a width `_mixins.scss` does not
  have. Switch it to 1366 (`wide`), or add a breakpoint?"
- "The 16 fluid tokens and the homepage hero height still grow from 390 to 1440; the rule is now 390 to 1200.
  Recalculate them? It changes this site's sizes between about 400 and 1440 px." (The 404 number grows 400 to
  1200, `--space-fluid-3xl` about 716 to 1433.)
- "89 font sizes and spacing values are a phone value plus a breakpoint value. Convert them to fluid tokens
  (`fluid-token.py`)? Sizes at 390 and 1440 stay; tablet widths change slightly."

**`design.pen`:** new variables and phone About years unsaved in Pencil; commit it once Jafar saves.

## Notes

- Ask Jafar before building the blog post's Related guides: it needs the homepage Tips section as a component.
- Forms stay minimal (post to `leadWebhookUrl`, else `/thank-you/`); the CRM link is settled after the build. Failure and field-error states:
  `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to show the failure message; add a 10-digit phone pattern.
  Error colour to choose: `--color-error` #D64545 vs the design's #B42318.
- Legal and 404: desktop designs only (`ycGFS`, `LtKvP`); phone layouts per [the legal note](13-legal.md).
- About placeholders: team, timeline, $2M insurance, licence, BBB since 2017, `about.js` `verifyUrl`.
