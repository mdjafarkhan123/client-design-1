# Styles

All styles live in `src/styles`, written in SCSS, except the critical CSS files below. Components have no `<style>`
blocks.

## Tokens

Tokens live in `src/styles/critical.css`. Keep the existing names and their grouping; values may change. Every
existing token stays, even when unused.

## Critical CSS

Critical CSS is what the first screen needs at 1440 and 390, inlined in the page. Everything else goes in the
deferred SCSS.

- `src/styles/critical.css`: first-screen CSS every page shares: fonts, tokens, reset, buttons, small shared
  pieces, announcement bar, header, sticky bar.
- `src/styles/pages/<folder>/critical.css`: one page's own first-screen CSS, passed to Layout's `critical` prop as
  a `?raw` import. The inner-page hero and breadcrumbs are in `pages/inner/critical.css`, which Layout adds on
  pages with breadcrumbs.
- `src/styles/pages/sections/critical/<block>.css`: a block several pages share, in one file. A page that shows it
  on its first screen inlines it (`critical`); a page that shows it lower loads it deferred (`criticalLater`, a
  `?url` import).
- Each rule lives in one critical file only. When `critical.css` already has an empty rule for a selector, fill
  that rule in.
- **Budget:** each page's inline CSS stays under 14 KB gzipped, the first network round trip. After adding to any
  critical file, run `npm run build`, then `python3 .claude/skills/develop/scripts/inline-css-size.py`.

## Breakpoints

- In SCSS, use the `respond-to` mixin from `src/styles/utils/_mixins.scss`.
- Critical CSS files load as raw CSS and cannot import mixins: write plain `min-width` media queries there, with
  the breakpoint values from `_mixins.scss`.
