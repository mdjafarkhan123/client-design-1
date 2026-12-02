# 13b — Build every designed page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md`, the page's own part note (roadmap row 13b); build rules and checks: the develop skill
**Stage:** Building, from 2026-12-01
**Code:** `main`
**Done when:** every designed page built; both builds pass; 1440 and 390 match the designs; every service and town
in data has its page; Jafar approves each page (desktop first)

## Steps

- [x] About, shared sections, service page, `/services/` (2026-12-01); tokens (`619d16d`; raw on purpose:
  relative sizes, fade masks, line heights, letter spacing, icon sizes)
- [x] Reviews, town pages, Our work (`518bbfa`), Offers (`7d7223c`) and Contact (`0963483`) built, checked and
  approved by Jafar 2026-12-02; their made-up facts are in [the launch note](14-launch.md)
- [x] Thank-you built and checked at 1440, 390 and 360 (`784734d`); not shown ([note](11-thank-you.md))
- [x] Blog checked at 1440 and 390, fixed (`05ffe8b`; hero band gap fixed on every inner page); not shown
- [x] Legal and 404 built (`395c867`, `7597593`), checked at 1440 and 360; not shown
- [ ] Form states

## Next

Show Jafar `/services/`, thank-you, a legal page, the 404, `/blog/` and a post at desktop. Then form states.
Blog post bug: its Article section is named by the hero H1; give it an `aria-label` from `blog.js`, as legal pages
do, once that file's unclaimed uncommitted edit (phone band: photo and name only; matches the design) is committed:
asked Jafar 2026-12-02 whether to commit it, no answer yet.

**`design.pen`:** unsaved: variables `space-fluid-32-64`, `-40-72`, `-40-96`, `-56-104`, `fs-fluid-120-200`
added for legal and 404; Jafar to save in Pencil, then commit `design.pen` alone.

## Notes

- Suggested to Jafar, not decided: drop Our work's Featured job; one shared before/after component (sliders reuse
  `work__compare`, `setUpCompare`); a PageHero `quoteHref` for the Offers form; Google G in the phone hero band.
- Left as built, told Jafar: Leland Grove's map label covers the office pin (for 7b); phone Our work tiles 200px
  (home) vs 224 (town, service designs).

- Global `button` styles in `globals/base.scss` set `width: 100%` and `12px 20px` padding: a button without `.btn`
  needs `width: auto` and its own padding.

- Forms stay minimal (post to `leadWebhookUrl`, else `/thank-you/`); the CRM link is settled after the build.
  Proposed CRM link and website form conventions: `docs/plans/contractor-site/crm-website-forms.md` (2026-12-02),
  which Jafar is reviewing. Failure and field-error states: `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to
  show the failure message. Error colour, asked Jafar: `--color-error` #D64545 or the design's #B42318 (agent: #B42318).
- Blog, told Jafar, left as is (text): phone list intro one line longer (design: shorter phone sentence); phone
  author role wraps ("18 years on the job"); read times from placeholder text.
- Legal, told Jafar: US dates; email and phone are links; Contents number gap 8px; Terms and Accessibility text
  written by the agent.
- About placeholders: team, timeline, $2M insurance, licence, BBB since 2017, `about.js` `verifyUrl`.
