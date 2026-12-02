# 13b — Build every designed page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md`, the page's own part note (roadmap row 13b); build rules and checks: the develop skill
**Stage:** Building, from 2026-12-01
**Code:** `main`
**Done when:** every designed page built; both builds pass; 1440 and 390 match the designs; every service and town
in data has its page; Jafar approves each page (desktop first)

## Steps

- [x] About, shared sections, service page, `/services/` (2026-12-01); tokens (`619d16d`; raw on purpose:
  relative sizes, fade masks, line heights, letter spacing, icon sizes); 16px phone fields, 1366 band rule, fluid
  sizes (`f192e83`, `4dda26f`); 10-digit phone check (`5f3eea5`)
- [x] Reviews, town pages, Our work (`518bbfa`), Offers (`7d7223c`) and Contact (`0963483`) built, checked and
  approved by Jafar 2026-12-02; their made-up facts are in [the launch note](14-launch.md)
- [x] Thank-you built and checked against its frames at 1440, 390 and 360 (`784734d`); not yet shown to Jafar
  ([note](11-thank-you.md))
- [ ] Blog (`5e6942e`): check and approval are its own session's
- [x] Legal (`src/pages/[legal].astro`) and 404 built (`395c867`, `7597593`), checked at 1440 and 360; not shown
- [ ] Form states

## Next

Show Jafar `/services/`, the thank-you page, a legal page and the 404 at desktop. Then form states (`q0ys7`,
`W17IOO`). Blog post bug: its Article section is named by the hero H1; give it its own `aria-label` from `blog.js`, as
legal pages do, once that file's uncommitted change is committed.

**`design.pen`:** unsaved: variables `space-fluid-32-64`, `-40-72`, `-40-96`, `-56-104`, `fs-fluid-120-200`
added for legal and 404; Jafar to save in Pencil, then commit `design.pen` alone.

## Notes

- Suggested to Jafar, not decided: drop Our work's Featured job if it repeats the grid; one shared before/after
  component (homepage, Our work cards, Featured job; sliders now reuse `work__compare` and `setUpCompare`); a
  `quoteHref` prop on PageHero so the Offers hero's quote button goes to its own form; the Google G in the phone
  hero band (phone designs show it; built from 768).
- Left as built, told Jafar: Leland Grove's map label covers the office pin (for 7b); phone Our work tiles 200px
  (home) vs 224 (town, service designs).

- Global `button` styles in `globals/base.scss` set `width: 100%` and `12px 20px` padding: a button without `.btn`
  needs `width: auto` and its own padding.

- Forms stay minimal (post to `leadWebhookUrl`, else `/thank-you/`); the CRM link is settled after the build.
  Proposed CRM link and website form conventions: `docs/plans/contractor-site/crm-website-forms.md` (2026-12-02),
  a brief Jafar is reviewing before handing it to the UCRM agent. Failure and field-error states:
  `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to show the failure message.
  Error colour to choose: `--color-error` #D64545 vs the design's #B42318..
- Legal, told Jafar: US dates (design: "1 November 2026"); contact email and phone are links; Contents number
  gap 8px (12 wrapped a label); Terms and Accessibility text written by the agent.
- About placeholders: team, timeline, $2M insurance, licence, BBB since 2017, `about.js` `verifyUrl`.
