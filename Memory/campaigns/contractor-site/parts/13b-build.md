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
- [x] 2026-12-02: the four questions answered and done: 16px phone fields, 1366 band rule, fluid tokens 390 to 1200,
  201 stepped sizes now fluid (`f192e83`, `4dda26f`); 10-digit phone check (`5f3eea5`)
- [x] Reviews, town pages, Our work (`518bbfa`), Offers (`7d7223c`) and Contact (`0963483`) built, checked and
  approved by Jafar 2026-12-02; their made-up facts are in [the launch note](14-launch.md)
- [x] Thank-you built and checked against its frames at 1440, 390 and 360 (`784734d`); not yet shown to Jafar
  ([note](11-thank-you.md))
- [ ] Blog list and post committed by another session (`5e6942e`); its check and approval are that session's
- [ ] Then legal, 404 (rebuild the starter to `LtKvP`), form states

## Next

Show Jafar `/services/` and the thank-you page at desktop. Then legal and 404.

**`design.pen`:** saved by Jafar and committed (`9775c6c`), with `space-fluid-32-36`, `space-fluid-56-112` and
`color-accent-light` added for the thank-you page.

## Notes

- Suggested to Jafar, not decided: drop Our work's Featured job if it repeats the grid; one shared before/after
  component (homepage, Our work cards, Featured job; sliders now reuse `work__compare` and `setUpCompare`); a
  `quoteHref` prop on PageHero so the Offers hero's quote button goes to its own form; the Google G in the phone
  hero band (phone designs show it; built from 768).
- Left as built, told Jafar: Leland Grove's map label covers the office pin (for 7b); phone Our work tiles 200px
  (home) vs 224 (town, service designs).

- Global `button` styles in `globals/base.scss` set `width: 100%` and `12px 20px` padding: a button without `.btn`
  needs `width: auto` and its own padding (found on Our work, 2026-12-02).

- The dev server returns 500 "MissingSharp" for every `/_image` (2026-12-02); `npm run build` is fine. Jafar to
  restart `npm run dev`.

- Forms stay minimal (post to `leadWebhookUrl`, else `/thank-you/`); the CRM link is settled after the build.
  Proposed CRM link and website form conventions: `docs/plans/contractor-site/crm-website-forms.md` (2026-12-02),
  a brief Jafar is reviewing before handing it to the UCRM agent. Failure and field-error states:
  `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to show the failure message.
  Error colour to choose: `--color-error` #D64545 vs the design's #B42318..
- Legal and 404: desktop designs only (`ycGFS`, `LtKvP`); phone layouts per [the legal note](13-legal.md).
- About placeholders: team, timeline, $2M insurance, licence, BBB since 2017, `about.js` `verifyUrl`.
