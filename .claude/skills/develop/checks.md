# Checks before you finish

Read always, before you say you are done. Listed in [SKILL.md](SKILL.md). Do every check that fits your change.

## Run the checks

- For code changes, run the applicable checks from `package.json`, including the build.
- After changing the trade setup, Layout or the build, run both `npm run build` and `npm run build:demos`.
- After adding or changing a section, run the section check:

  ```sh
  python3 .claude/skills/develop/scripts/check-sections.py
  ```

  For each section it prints an **ERROR** when the section does not have exactly one container directly inside
  it, and a **CHECK** for every other direct child. Fix every ERROR. Look at every CHECK: it must be a
  background or a full-width strip ([SKILL.md](SKILL.md) § Section structure); anything else moves into the
  container. Pass a file or folder to check only that, for example `... check-sections.py src/pages/about.astro`.

## Page checks

- For page changes, check semantic landmarks, one descriptive `h1`, logical heading order, meaningful link text,
  and appropriate image alt text.
- Supply a relevant page title and description, verify the canonical URL, and preserve the Layout's social
  metadata and structured-data integration. Use verified business facts in structured data.
- Keep essential content available without interaction scripts. Preserve image dimensions and appropriate loading
  behavior, particularly for above-the-fold images.

## Look at the pages

- For visual or interaction changes, inspect affected pages at mobile and desktop widths and check keyboard
  operation.
- **Never start a server.** Jafar runs the dev server himself; never run `npm run dev`, `astro dev` or
  `astro preview`. Check pages on his running dev server, `http://localhost:4321/`.
- When the Chrome extension is not connected, screenshot his dev server with Playwright's Chromium, headless
  (Playwright is in `/home/jafar/Projects/Ucrm/node_modules/playwright`). Scroll the page and wait about 2.5 s
  before capturing. Save screenshots in your scratchpad, never in the project.
- **Compare the build with its design before you show it.** In Pencil, export each top-level section of the
  desktop and phone frames on its own (whole frames come out shrunk). Screenshot the page at 1440 and 390 wide.
  Compare section by section, measuring tops and heights in the browser. Where they differ, read the exact
  values from `design.pen`. Fix, check again, then report. Colour variants of shared components count too.
