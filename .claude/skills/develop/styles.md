# Styles

Read when you write or change any CSS or SCSS. Listed in [SKILL.md](SKILL.md).

## Naming and values

- Use BEM naming: `block`, `block__element`, and `block--modifier`.
- **Always use a variable (token), never a raw value.** If the variable you need is missing, add it to
  `src/styles/critical.css` and to `design.pen`.
- Preserve existing token names and their organization in `src/styles/critical.css`. Values may change; add
  missing tokens using the existing naming pattern. Do not delete existing tokens.

## Where styles go

- Keep authored styles in `src/styles`. Use SCSS except for the critical CSS files below; avoid adding
  component-local style blocks or other standalone CSS files.
- Use these locations:
    - `src/styles/globals`: shared base styles.
    - `src/styles/pages/<foldername>`: page, Header, and Footer styles.
    - `src/styles/utils`: shared SCSS utilities and responsive mixins.
    - `src/styles/critical.css`: shared first-screen CSS only, inlined on every page: fonts, design tokens,
      reset, buttons, small shared pieces, announcement bar, header, sticky bar.
    - `src/styles/pages/<foldername>/critical.css`: that page's own first-screen CSS, passed to Layout's
      `critical` prop as a `?raw` import. The inner-page hero and breadcrumbs are in `pages/inner/critical.css`
      (Layout adds it on pages with breadcrumbs). A block several pages share has one file in
      `pages/sections/critical/`: the page that shows it on its first screen inlines it (`critical`); pages that
      show it lower load it deferred (`criticalLater`, a `?url` import). Never copy a rule into two critical
      files.
    - Critical CSS holds only what the first screen (1440 and 390) needs; everything else stays in the deferred
      SCSS. Budget: a page's inline CSS stays under 14 KB gzipped (the first network round trip); check it after
      adding to any critical file.
- Fill existing empty rules in `critical.css` where appropriate instead of duplicating selectors elsewhere.
- Store fonts in `public/fonts`.

## Screen sizes

- Design the desktop composition first, then implement mobile-first: base rules for small screens, with
  `min-width` queries for larger screens.
- In SCSS, use the `respond-to` mixin from `src/styles/utils/_mixins.scss`, following existing imports.
- In critical CSS files, write plain CSS media queries using the breakpoint values in `_mixins.scss`. They are
  loaded as raw CSS and cannot import SCSS mixins.
