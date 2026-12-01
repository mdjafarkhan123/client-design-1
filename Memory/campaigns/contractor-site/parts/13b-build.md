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
- [ ] Service page and `/services/` ([note](8-service-page.md)), then town, reviews, our work, contact, offers,
  thank-you, blog list and post, legal, 404, form states

## Next

Build the service page (`/services/<slug>/`, one per service in `services.js`) and `/services/`. First give the new
components the per-page options they lack: a colour variant (light green or white), Services marking the page's
own service "You're here" (not a link), Reviews, OurWork and Faq filtered by service. Add the F2 one-row variant of
`QuoteForm`. Each page gets its own `src/styles/pages/<page>/critical.css` (first screen only, 14 KB gzipped
budget) and `<page>.scss`.

## Rules for this part

- Never start a dev or preview server: Jafar runs `astro dev` on port 4321; screenshot it with Playwright
  (`/home/jafar/Projects/Ucrm/node_modules/playwright`, script idea: scroll, wait 2.5 s, full page; crop with
  `magick`). Export `design.pen` frames as `html-css` to read exact sizes.
- Ask Jafar before a new component: the blog post's Related guides needs the homepage Tips section as one.
- Show Jafar each built page at desktop; he approves before the next.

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
