# 13b — Reviews page

**Campaign:** contractor-site · **Reads:** the core, `site-pages.md` § Reviews, the develop skill
**Stage:** Built and checked 2026-12-02; waiting for Jafar's approval at desktop · **Claim:** none
**Code:** `main`: `799e2dc`, `ec05925`, `27b2631`, `c2cce31`, `4a273cf`, `48d09f2`, `1d03b73`
**Design:** `design.pen` `SLMus` (1440), `u2Q46F` (390); sections `C6OZYM`/`F6tvee` (rating summary),
`FDoSY`/`qDcCi` (All reviews), `GPT3U`/`o9Mih` (Why choose us), band `fz7Ye`/`qYDz0`
**Done when:** matches both frames section by section; every value a token; both builds pass; Jafar approves

## Steps

- [x] Page, copy (`reviews-page.js`), Show more reviews (`wall.js`), staggered newest-first columns
- [x] Rating summary and review cards matched at 1440 and 390; tokens for every raw value (`619d16d`)
- [x] Google G in the band (`google: true`, `c2cce31`); slider arrows inside the one container (`c2cce31`)
- [x] Side-by-side check of every section at 1440 and 390, 2026-12-02: heights within the design's except where text
  differs (All reviews card text; phone lead three lines). Why choose us fixed in `4a273cf`
- [x] No review dates on any card, site and design (`48d09f2`, `1d03b73`)
- [ ] Jafar approves at desktop (shown 2026-12-02: http://localhost:4321/reviews/)

## Next

On Jafar's approval, mark the Reviews page done in the 13b roadmap row and delete this note.
