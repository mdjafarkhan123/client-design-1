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
- [ ] Reviews, town pages and Our work (`518bbfa`) built and checked 2026-12-02, waiting for Jafar
  ([Reviews note](13b-reviews.md), [town note](9-town-page.md), [Our work note](10-our-work.md))
- [ ] Offers (`7d7223c`) built and checked 2026-12-02, waiting for Jafar ([note](11-offers.md))
- [ ] Contact: another agent, in `.worktrees/contact` (branch `contact-page`), not merged
- [ ] Then thank-you, blog list and post, legal, 404 (rebuild the starter to `LtKvP`), form states

## Next

Thank-you ([note](11-thank-you.md)), unless the Contact copy is still unclaimed. Show Jafar `/services/`, Reviews,
town pages, Our work and Offers at desktop.

**`design.pen`:** unsaved in Pencil: 40 new fluid-token variables, review dates hidden, the All reviews intro
without "dates". Ask Jafar to save, then commit it.

## Notes

- Global `button` styles in `globals/base.scss` set `width: 100%` and `12px 20px` padding: a button without `.btn`
  needs `width: auto` and its own padding (found on Our work, 2026-12-02).

- The dev server returns 500 "MissingSharp" for every `/_image` (2026-12-02); `npm run build` is fine. Jafar to
  restart `npm run dev`.
- `public/sprite.svg`: the Contact copy adds `message-square-text` at the file's end, where Offers added three
  icons; keep both sides when merging.

- Ask Jafar before building the blog post's Related guides: it needs the homepage Tips section as a component.
- Forms stay minimal (post to `leadWebhookUrl`, else `/thank-you/`); the CRM link is settled after the build. Failure and field-error states:
  `design.pen` `q0ys7`, `W17IOO`; send by JavaScript to show the failure message.
  Error colour to choose: `--color-error` #D64545 vs the design's #B42318..
- Legal and 404: desktop designs only (`ycGFS`, `LtKvP`); phone layouts per [the legal note](13-legal.md).
- About placeholders: team, timeline, $2M insurance, licence, BBB since 2017, `about.js` `verifyUrl`.
