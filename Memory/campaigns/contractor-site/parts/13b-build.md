# 13b — Build every designed page

**Campaign:** contractor-site · **Reads:** the core in `docs/plans/contractor-site/plan.md`, then `inner-pages.md`,
`site-pages.md`, the page's own part note (roadmap row 13b)
**Stage:** Building, from 2026-12-01
**Code:** `main`
**Done when:** every designed page built; both builds pass; 1440 and 390 match the designs; every service and town
in data has its page; Jafar approves each page (desktop first)

## Steps

- [x] About built and approved 2026-12-01 (`e05d3b7`); shared PageHero, WhyUs, Reviews, CallToAction
- [x] Services, HowItWorks, OurWork, Offers, ServiceAreas, Faq made components (Jafar: "Yes, all six"),
  homepage unchanged (`4ab8d6a`); copy in `sections.js`, styles in `sections.scss`
- [x] Service page `/services/<slug>/` built and checked against its design at 1440 and 390, 2026-12-01
  (`ed88a64`, `0e4206f`, `6a51254`); waiting for Jafar's approval
- [ ] `/services/` ([note](8-service-page.md)), then town, reviews, our work, contact, offers, thank-you, blog list
  and post, legal, 404, form states

## Next

1. Ask Jafar to approve the service page, desktop then phone, with the three questions in
   [the service note](8-service-page.md).
2. Then build `/services/` (`Y5Cgt3` 1440, `k1YCL` 390). Ask before making the All services cards or the prices
   section a component.

## Rules for this part

- Never start a dev or preview server: Jafar runs `astro dev` on port 4321; screenshot it with Playwright
  (`/home/jafar/Projects/Ucrm/node_modules/playwright`, script idea: scroll, wait 2.5 s, full page; crop with
  `magick`). Export `design.pen` frames as `html-css` to read exact sizes.
- Ask Jafar before a new component: the blog post's Related guides needs the homepage Tips section as one.
- Show Jafar each built page at desktop; he approves before the next.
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
- `docs/plans/contractor-site/cms-needs.md` is over its 1,000-word limit (not changed here).
