# 13b — Reviews page

**Campaign:** contractor-site · **Reads:** the core, `site-pages.md` § Reviews, [13b note](13b-build.md) rules
**Stage:** Building, from 2026-12-01 · **Claim:** `59a190e8176a` (reviews-page)
**Code:** `main`: `799e2dc`, `ec05925`, work in progress `27b2631`
**Design:** `design.pen` `SLMus` (1440), `u2Q46F` (390); sections `C6OZYM`/`F6tvee` (rating summary),
`FDoSY`/`qDcCi` (All reviews), `GPT3U`/`o9Mih` (Why choose us), band `fz7Ye`/`qYDz0`
**Done when:** matches both frames section by section; every value a token; both builds pass; Jafar approves

## Steps

- [x] Page, copy (`reviews-page.js`), Show more reviews (`wall.js`: 9 cards from 768px, 5 on phones),
  staggered newest-first columns
- [x] Rating summary and review cards matched to the design at 1440 and 390 (within about 4px)
- [ ] Tokens for every raw value
- [ ] Google "G" tile in the band
- [ ] Last side-by-side checks, then show Jafar

## Next

1. Replace every raw value in `src/styles/pages/reviews/reviews.scss` and `pages/reviews/critical.css` with tokens.
   Score: `--fs-fluid-lg` on phones, `--fs-fluid-xl` from 992px. Add missing tokens (1px and 2px gaps, line
   heights, tile, avatar and button sizes, widths 148/420/460) to `src/styles/critical.css` and the same names to
   the `design.pen` variables.
2. Add optional `icon` to `HeroFact` in `PageHero.astro` (22px white tile before the value; styles in
   `pages/inner/critical.css`; the service-page session agreed); use it on the first band fact.
3. Compare All reviews' bottom (button, link), Why choose us and the band side by side; fix and rerun.
4. Both builds, inline CSS budget, commit, release the claim, show Jafar at desktop.

## Notes

- Dates show as "Nov 24, 2026", not the design's "3 days ago" (a build cannot keep it current); offer a script.
- `client.js`: other sites' scores, `mark` letters, placeholder review-site and leave-a-review links (`EXAMPLE`).
  The homepage "Read them all" now follows `rating.url` to Google, no longer to `/reviews/`.
- `reviews.js` gained Robert H. (with `reply`), Karen T., Mark & Jen D.; the homepage slider shows all 12.
