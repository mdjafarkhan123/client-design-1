---
name: develop
description: Building this Astro site in code - section structure, components, trade content, styles, scripts, icons and the checks before finishing. Use for any change in src/, trades/ or public/, turning a Pencil design into code, or changing the build.
---

# Develop

## Critical rules

- **One container per section** (Jafar, 2026-12-02): [Section structure](#section-structure) below.
- **Tokens only** (Jafar, 2026-12-01). Every value in CSS and SCSS is a token from `src/styles/critical.css`. Add a
  missing token there and in `design.pen`, named like its neighbours.
- **Content lives in the trade folder.** Text, photos and videos go in `trades/<trade>/`; code imports them through
  `src/trade/` ([content.md](content.md)).
- **BEM class names:** `block`, `block__element`, `block--modifier`.
- **Mobile-first.** Base rules are for phones; `min-width` queries add the larger screens.
- **Reuse components.** Look in `src/components` before writing markup, and extend an existing component's props
  while keeping its current uses working. A new component is only for markup used in two or more places, and Jafar
  approves it first: tell him what it is for, where it is reused and why no existing component fits. One-off
  sections stay in their page.

## Topic files

| File                               | Read before                                                          |
| ---------------------------------- | -------------------------------------------------------------------- |
| [content.md](content.md)           | adding or changing text, photos, videos or links; adding a trade     |
| [styles.md](styles.md)             | writing any CSS or SCSS                                              |
| [pages.md](pages.md)               | adding a page; changing Layout, a page's SEO data or its stylesheets |
| [interactions.md](interactions.md) | adding or changing JavaScript that runs in the browser               |
| [icons.md](icons.md)               | adding or using an icon                                              |
| [checks.md](checks.md)             | saying any change is done                                            |

## Section structure

A `<section>` holds one `__wrapper container`, and all of its content goes inside it: headings, text, buttons,
cards, forms, sliders and their arrows. The container gives every section the same maximum width and side padding.

Beside the container sit only **full-bleed** layers, the ones that run edge to edge across the whole section:

- a **background**: a photo, video or shade (a shade can be the section's `::before` or `::after`);
- a **full-bleed band**, such as the key-facts band at the foot of a hero.

```astro
<section id="hero" class="hero" aria-labelledby="hero-heading">
    <Image class="hero__image" ... />        <!-- background -->
    <div class="hero__wrapper container">    <!-- all the content -->
        <h1 id="hero-heading" class="hero__title">{hero.title}</h1>
        ...
    </div>
    <div class="hero__band">...</div>        <!-- full-bleed band -->
</section>
```

- Content is built in normal flow; only backgrounds are positioned behind it. A background stacked in the
  section's grid needs end lines (`grid-area: 1 / 1 / 2 / 2`), or it stretches to the section's edge.
- When the design puts content below a full-bleed band, ask Jafar how to arrange it: the section keeps one
  container.
- Section and heading IDs are unique, and `aria-labelledby` names the section's real heading. The page's main
  heading is its only `h1`; the headings below it step down in order.

**Done when** `python3 .claude/skills/develop/scripts/check-sections.py` shows no ERROR, and every CHECK it lists is
a background or a full-bleed band.

## Changing this skill

When Jafar sets a standing rule for building, add it to this skill, in the one file where it belongs, with his name
and the date. A rule kept only in a campaign note is missed by the next agent.
