# Trades and content

Read when you add or change any text, photo, video or link, or add a trade. Listed in [SKILL.md](SKILL.md).

This site is one design shown to many contractor trades. The code in `src/` is the design; each trade is a
folder of content in `trades/<trade>/`. Read `TRADES.md` before you change content, add a trade, or change
how the site builds.

- Put all content in the trade folder: text in `trades/<trade>/data/`, photos in
  `trades/<trade>/images/<foldername>/`, videos in `trades/<trade>/videos/`. Never put text, photos or videos
  in `src/`. Trades share nothing: each trade folder has its own copy of every text and photo.
- In code, import content through `src/trade/`, never through `trades/<name>/`: `../trade/data/site.js`,
  `../trade/images/logo/logo.svg`. Load photos by name with `photo()` from `src/assets/media.ts`.
- When the design needs a new text field or photo, add it to every trade folder, so every trade still builds.
- Write site links from the root (`/contact/`, `/sprite.svg#phone`), never with a trade name in them. Demo
  builds add `/<trade>` to them.
- Keep all editable text in the trade's data files, including headings, descriptions, button labels,
  accessible labels, image alt text, and page metadata. Business facts go in `client.js` (code reads them
  through `src/data/client.js`); site-wide copy (menus, header, footer, forms, labels) in `site.js`; each
  page's copy in its own file (`home.js`, `not-found.js`); shared sections' default copy in `sections.js`
  (create it with the first shared section); entries that make pages or lists in their topic file (for
  example `services.js`, `areas.js`, `reviews.js`, `questions.js`). Follow the existing named exports and
  object/array structures; render content from those exports in templates.
- Preserve existing public files that require a direct URL, such as the favicon and `robots.txt`.

After changing the trade setup, run both builds ([checks.md](checks.md)).
